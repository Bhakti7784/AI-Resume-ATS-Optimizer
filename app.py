from flask import Flask, render_template, request, jsonify, send_file
import os

from utils.pdf_reader import extract_pdf_text
from utils.docx_reader import extract_docx_text
from utils.prompt import build_prompt
from utils.ai import analyze_resume
from utils.pdf_generator import generate_pdf


app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# ===========================
# HOME PAGE
# ===========================

@app.route("/")
def home():
    return render_template("index.html")


# ===========================
# ANALYZE RESUME
# ===========================

@app.route("/analyze", methods=["POST"])
def analyze():

    try:

        # Check resume file
        if "resume" not in request.files:
            return jsonify({
                "error": "No resume file uploaded."
            }), 400

        resume = request.files["resume"]

        # Check job description
        job_description = request.form.get("job_description", "").strip()

        if not job_description:
            return jsonify({
                "error": "Job description is required."
            }), 400

        # Check filename
        if resume.filename == "":
            return jsonify({
                "error": "No resume selected."
            }), 400

        # Save uploaded resume
        filepath = os.path.join(
            app.config["UPLOAD_FOLDER"],
            resume.filename
        )

        resume.save(filepath)

        filename = resume.filename.lower()

        # ===========================
        # Extract Resume Text
        # ===========================

        if filename.endswith(".pdf"):

            resume_text = extract_pdf_text(filepath)

        elif filename.endswith(".docx"):

            resume_text = extract_docx_text(filepath)

        else:

            return jsonify({
                "error": "Unsupported file format. Please upload PDF or DOCX."
            }), 400

        print("\n===== RESUME TEXT =====")
        print(resume_text)
        print("=======================\n")

        # ===========================
        # Build AI Prompt
        # ===========================

        prompt = build_prompt(
            resume_text,
            job_description
        )

        # ===========================
        # Gemini AI Analysis
        # ===========================

        analysis = analyze_resume(prompt)

        print("\n===== AI RESPONSE =====")
        print(analysis)
        print("=======================\n")

        return jsonify(analysis)


    except Exception as e:

        print("\n===== ERROR =====")
        print(str(e))
        print("=================\n")

        return jsonify({
            "ats_score": 0,
            "summary": "AI analysis failed. Please try again.",
            "matching_skills": [],
            "missing_skills": [],
            "strengths": [],
            "weaknesses": [],
            "suggestions": [],
            "improved_resume": [],
            "error": str(e)
        }), 500


# ===========================
# DOWNLOAD PDF REPORT
# ===========================

@app.route("/download-report", methods=["POST"])
def download_report():

    try:

        data = request.json

        filepath = "ATS_Report.pdf"

        generate_pdf(
            data,
            filepath
        )

        return send_file(
            filepath,
            as_attachment=True
        )

    except Exception as e:

        print("\n===== PDF ERROR =====")
        print(str(e))
        print("=====================\n")

        return jsonify({
            "error": str(e)
        }), 500


# ===========================
# RUN APP
# ===========================

if __name__ == "__main__":
    app.run(debug=True)