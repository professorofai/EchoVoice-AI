from fastapi import APIRouter, UploadFile, File, Form
import shutil
import os

from app.parsers.pdf_parser import extract_text_from_pdf
from app.parsers.docx_parser import extract_text_from_docx
from app.parsers.txt_parser import extract_text_from_txt
from app.services.ai_service import enhance_text

from app.utils.cleaner import clean_text

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/process")
async def process_input(
    text: str = Form(None),
    file: UploadFile = File(None)
):

    extracted_text = ""

    # CASE 1 — Typed Text
    if text:
        extracted_text = text

    # CASE 2 — Uploaded File
    elif file:

        file_path = f"{UPLOAD_DIR}/{file.filename}"

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # PDF
        if file.filename.endswith(".pdf"):
            extracted_text = extract_text_from_pdf(file_path)

        # DOCX
        elif file.filename.endswith(".docx"):
            extracted_text = extract_text_from_docx(file_path)

        # TXT
        elif file.filename.endswith(".txt"):
            extracted_text = extract_text_from_txt(file_path)

        else:
            return {
                "error": "Unsupported file type"
            }

    else:
        return {
            "error": "No input provided"
        }

    cleaned_text = clean_text(extracted_text)
    enhanced_text = enhance_text(cleaned_text)
    return {
        "original_length": len(extracted_text),
        "cleaned_length": len(cleaned_text),
        "enhanced_length": len(enhanced_text),
        "text": enhanced_text
    }