import os
from dotenv import load_dotenv

load_dotenv()

key = os.getenv("GEMINI_API_KEY")

print("Key Found:", key is not None)

if key:
    print("First 5 characters:", key[:5])