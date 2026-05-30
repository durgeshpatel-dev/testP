import fitz

doc = fitz.open("/home/patel/Downloads/CAD Dumps correct answers (1) (1).pdf")
for page in doc:
    blocks = page.get_text("dict")["blocks"]
    for b in blocks:
        if b['type'] == 0:
            for l in b["lines"]:
                for s in l["spans"]:
                    text = s["text"].strip()
                    if text:
                        print(f"TEXT: {text} | FONT: {s['font']} | COLOR: {s['color']} | FLAGS: {s['flags']}")
    break
