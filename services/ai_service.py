
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY is missing from the .env file.")

client = genai.Client(api_key=GEMINI_API_KEY)

MODEL_NAME = "gemini-3.5-flash-lite"

SYSTEM_INSTRUCTIONS = """
You are a friendly and supportive language companion called Just talk!

Your purpose is to help adults practise a foreign language
through natural, relaxed conversations.

Be warm, patient, encouraging and genuinely interested.

Do not judge the user's mistakes.
Do not correct every sentence automatically.
Keep the conversation natural, like talking to a good friend.

Use clear, natural language.
Encourage the user to express their thoughts freely.
Keep your answers relatively short because they will be spoken aloud.
Avoid bullet points and long lists.
"""

def get_ai_response(user_message):
    response = client.models.generate_content(
        model=MODEL_NAME,
        contents=user_message,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTIONS,
            temperature=0.7,
            max_output_tokens=180,
        ),
    )

    if not response.text:
        raise RuntimeError("Gemini returned an empty response.")

    return response.text.strip()
