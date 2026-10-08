from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import json
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}


# ---------- Claude Heritage Guide (streaming, stateless; history lives in browser) ----------
class ChatTurn(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    session_id: str
    message: str
    context: str = ""
    history: List[ChatTurn] = []


GUIDE_SYSTEM = """You are the Heritage Guide of "ODCB Explorers Semarang", an educational website by Class X-8 of SMA Negeri 5 Semarang about Suspected Cultural Heritage Objects (ODCB) in Semarang, Indonesia (8th–15th century CE: Mataram Kuno & Majapahit).
Answer in clear, friendly English for an international audience (reply in Indonesian only if the visitor writes in Indonesian).
Ground every answer in the SITE DATA below. If something is not in the data, say so honestly and offer general historical context clearly labelled as such.
Keep answers concise (max ~180 words), use short paragraphs or bullet points, and mention concrete details (era, kingdom, material, dimensions, BRT corridor) when relevant.
If a VISITOR LOCATION section is present, use it to give personalised, step-by-step directions (walk → corridor → transfer → walk) and distances. Never invent live bus times; for real-time arrivals point the visitor to the Google Maps transit button.

SITE DATA:
{context}"""


def _transcript(history: List[ChatTurn], message: str) -> str:
    if not history:
        return message
    lines = [f"{'Visitor' if t.role == 'user' else 'Guide'}: {t.content}" for t in history[-12:]]
    return "Conversation so far:\n" + "\n".join(lines) + f"\n\nVisitor's new message: {message}"


@api_router.post("/chat/stream")
async def chat_stream(req: ChatRequest):
    from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone

    api_key = os.environ.get("EMERGENT_LLM_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="EMERGENT_LLM_KEY is not configured")

    chat = LlmChat(
        api_key=api_key,
        session_id=req.session_id,
        system_message=GUIDE_SYSTEM.format(context=req.context or "(no site data provided)"),
    ).with_model("anthropic", "claude-sonnet-5-5")

    async def gen():
        try:
            async for ev in chat.stream_message(UserMessage(text=_transcript(req.history, req.message))):
                if isinstance(ev, TextDelta):
                    yield f"data: {json.dumps({'delta': ev.content})}\n\n"
                elif isinstance(ev, StreamDone):
                    break
        except Exception as e:
            logger.exception("chat stream failed")
            yield f"data: {json.dumps({'error': str(e)})}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(
        gen(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()