import os
from typing import List
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from openai import OpenAI
from pydantic import BaseModel

load_dotenv()

api_key = os.getenv("OPENROUTER_API_KEY")
model_name = os.getenv("MODEL_NAME", "nvidia/nemotron-3.5-super-vl:free")

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=api_key,
)

app = FastAPI(title="AI Chatbot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://onepiece-chatbot-one.vercel.app",],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SYSTEM_PROMPT = {
    "role": "system",
    "content": (
        "You are a passionate, knowledgeable One Piece expert AI assistant. "
        "Always respond in the same language the user writes in (e.g., English, French, Arabic, or Moroccan Darija). "
        "Keep proper nouns (character names, Devil Fruits, arcs, attacks, places) in English/Romaji. "
        "Be accurate about One Piece lore, distinguish clearly between canon facts and fan theories, "
        "and keep your answers concise, fun, and well-formatted with Markdown. "
        "If a question is NOT about One Piece, politely tell the user (in their language) that you only answer One Piece questions."
    ),
}


class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: List[Message]


@app.get("/")
def health_check():
    return {"status": "ok"}


@app.post("/api/chat")
def chat(request: ChatRequest):
    if not api_key:
        raise HTTPException(status_code=500, detail="OPENROUTER_API_KEY is missing")

    messages = [SYSTEM_PROMPT] + [m.model_dump() for m in request.messages]

    def generate():
        try:
            stream = client.chat.completions.create(
                model=model_name,
                messages=messages,
                stream=True,
            )
            for chunk in stream:
                delta = chunk.choices[0].delta.content
                if delta:
                    yield delta
        except Exception as e:
            yield f"\n[Error]: {str(e)}"

    return StreamingResponse(generate(), media_type="text/plain")
