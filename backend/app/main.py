from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from gtts import gTTS
from app.services.insights import generate_insights
app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# REQUEST MODEL
class TextRequest(BaseModel):
    text: str


# -----------------------------------
# PROCESS ENDPOINT
# -----------------------------------
@app.post("/api/process")
async def process_text(data: TextRequest):

    user_text = data.text

    enhanced_text = user_text

    insights = generate_insights(enhanced_text)

    return {
        "enhanced_text": enhanced_text,
        "insights": insights
    }


# -----------------------------------
# STREAMING TTS ENDPOINT
# -----------------------------------
@app.post("/api/tts")
async def text_to_speech(data: TextRequest):
   try:

    text = data.text.strip()
    if not text:
        raise ValueError("Text cannot be empty")

    tts = gTTS(text=text, lang="en")

    audio_path = "output.mp3"

    tts.save(audio_path)

    def iterfile():
        with open(audio_path, "rb") as audio:
            yield from audio

    return StreamingResponse(
        iterfile(),
        media_type="audio/mpeg"
    )
   except Exception as e:
    print(f"Error in TTS: {e}")
    return {"error": str(e)}