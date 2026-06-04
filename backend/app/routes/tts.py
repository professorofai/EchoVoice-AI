from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from fastapi.responses import FileResponse
import os

from app.services.tts_service import generate_tts

router = APIRouter()


class TTSRequest(BaseModel):
    text: str


@router.post("/tts")
async def text_to_speech(data: TTSRequest):

    if not data.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Text cannot be empty"
        )

    filename = generate_tts(data.text)
    filepath = os.path.join("app", "audio", filename)

    if not os.path.exists(filepath):
        raise HTTPException(status_code=500, detail="Failed to generate audio")

    # Return the MP3 file directly with correct MIME type so frontend can
    # fetch it as a blob and play it in an <audio> element.
    return FileResponse(filepath, media_type="audio/mpeg", filename=filename)