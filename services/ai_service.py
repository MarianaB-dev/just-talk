from openai import OpenAI
from config import OPENAI_API_KEY


# Initialize the OpenAI client
client = OpenAI(api_key=OPENAI_API_KEY)


# Instructions for Just talk! AI companion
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
"""


def get_ai_response(user_message):
    """
    Send a user's message to the AI model
    and return the generated response.
    """

    response = client.responses.create(
        model="gpt-6.2-sol",
        instructions=SYSTEM_INSTRUCTIONS,
        input=user_message
    )

    return response.output_text