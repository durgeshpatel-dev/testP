import fitz

doc = fitz.open("/home/patel/Downloads/test/CAD Final asked in Exam_Updated (1) 1 (1) (1).pdf")
for page in doc:
    blocks = page.get_text("dict")["blocks"]
    for b in blocks:
        if b['type'] == 0:
            for l in b["lines"]:
                for s in l["spans"]:
                    # print span text and font attributes
                    text = s["text"].strip()
                    if text:
                        print(f"TEXT: {text} | FONT: {s['font']} | COLOR: {s['color']} | FLAGS: {s['flags']}")
    break
