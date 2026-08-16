from utils.ai import analyze_resume

prompt = """
Return ONLY JSON.

{
    "message":"Hello Bhakti"
}
"""

result = analyze_resume(prompt)

print(result)