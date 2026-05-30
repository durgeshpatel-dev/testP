from pypdf import PdfReader
import os
import json

pdfs = [
    "/home/patel/Downloads/CAD Dumps correct answers (1) (1).pdf",
    "/home/patel/Downloads/CAD Final asked in Exam_Updated (1) 1 (1).pdf"
]

results = {}

for pdf in pdfs:
    print("Extracting from", pdf)
    reader = PdfReader(pdf)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    results[os.path.basename(pdf)] = text

with open("extracted_cad_text.json", "w", encoding="utf-8") as f:
    json.dump(results, f, indent=4, ensure_ascii=False)
