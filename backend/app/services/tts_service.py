from gtts import gTTS
import uuid
import os

AUDIO_DIR = "static/audio"

# ensure folder exists
os.makedirs(AUDIO_DIR, exist_ok=True)


def text_to_speech(text: str) -> str:
    """
    Converts text → MP3 audio file
    returns file path
    """

    file_name = f"{uuid.uuid4()}.mp3"
    file_path = os.path.join(AUDIO_DIR, file_name)

    tts = gTTS(text=text, lang="en")
    tts.save(file_path)

    return file_path