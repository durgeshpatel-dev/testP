from pypdf import PdfReader
import os
import json

folder = "/home/patel/Downloads/test"
pdfs = [f for f in os.listdir(folder) if f.endswith(".pdf")]
pdfs.sort()

results = {}

for pdf in pdfs:
    path = os.path.join(folder, pdf)
    reader = PdfReader(path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    results[pdf] = text

with open("extracted_text.json", "w") as f:
    json.dump(results, f, indent=4)
