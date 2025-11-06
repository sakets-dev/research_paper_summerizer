from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import PyPDF2
import os
from dotenv import load_dotenv

app = Flask(__name__)
CORS(app)

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

@app.route("/summarize", methods=["POST"])
def summarize():
    file = request.files["file"]
    pdf_reader = PyPDF2.PdfReader(file)
    text = ""
    for page in pdf_reader.pages:
        text += page.extract_text()

    model = genai.GenerativeModel("gemini-1.5-flash")
    prompt = f"Summarize this research paper clearly and concisely:\n{text[:15000]}"
    response = model.generate_content(prompt)
    
    return jsonify({"summary": response.text})

if __name__ == "__main__":
    app.run(debug=True)