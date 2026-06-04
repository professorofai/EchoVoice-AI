from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url="https://openrouter.ai/api/v1"
)

def enhance_text(text: str):

    prompt = f"""
    You are an expert editor.

    Improve grammar, clarity, readability,
    and professionalism of the text below.

    Preserve the original meaning.

    TEXT:
    {text}
    """

    response = client.chat.completions.create(
        model="openai/gpt-4o-mini",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.5
    )

    enhanced_text = response.choices[0].message.content

    return enhanced_text