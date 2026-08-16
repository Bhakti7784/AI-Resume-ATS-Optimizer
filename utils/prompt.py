def build_prompt(resume_text, job_description):
    """
    Creates a structured prompt for Gemini AI.
    """

    prompt = f"""
You are an expert ATS (Applicant Tracking System) Resume Analyzer.

Compare the following resume with the given job description.

Return ONLY valid JSON.

The response MUST follow exactly this format:

{{
    "ats_score": 0,
    "matching_skills": [],
    "missing_skills": [],
    "strengths": [],
    "weaknesses": [],
    "suggestions": [],
    "summary": "",
    "improved_resume": []
}}

Rules:

1. ats_score should be between 0 and 100.

2. matching_skills should contain all skills found in both resume and job description.

3. missing_skills should contain important missing skills.

4. strengths should contain 3-5 strengths.

5. weaknesses should contain 3-5 weaknesses.

6. suggestions should contain actionable improvements.

7. summary should be a short paragraph.

8. improved_resume should contain 5-8 professional resume bullet points rewritten specifically for the job description using strong action verbs and ATS-friendly keywords.

Return ONLY JSON.
Resume:

{resume_text}

Job Description:

{job_description}
"""

    return prompt