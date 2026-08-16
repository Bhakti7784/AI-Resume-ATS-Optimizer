import os
import json

from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

# Create Gemini client
client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def analyze_resume(prompt):
    """
    Sends the prompt to Gemini AI and returns
    the ATS analysis as a Python dictionary.
    """

    response = client.models.generate_content(
        model="gemini-flash-latest",
        contents=prompt
    )

    text = response.text.strip()

    # Remove markdown fences if Gemini returns them
    text = text.replace("```json", "")
    text = text.replace("```", "")
    text = text.strip()

    try:
        # Convert JSON string to Python dictionary
        return json.loads(text)

    except json.JSONDecodeError:
        # If Gemini doesn't return valid JSON,
        # return a fallback response instead of crashing.
        return {
            "ats_score": 0,
            "matching_skills": [],
            "missing_skills": [],
            "strengths": [],
            "weaknesses": [],
            "suggestions": [],
            "summary": text,
            "improved_resume":[]
        }