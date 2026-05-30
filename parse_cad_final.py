import fitz
import json
import re

doc = fitz.open("/home/patel/Downloads/CAD Final asked in Exam_Updated (1) 1 (1).pdf")

# We will build a list of questions: {"id":..., "question":..., "options": [], "correctAnswer": []}
questions = []

current_q_text = ""
current_options = [] # list of (text, is_correct)
current_opt_text = ""
current_opt_is_correct = False
parsing_mode = "none" # "question" or "option"

def save_current_option():
    global current_opt_text, current_opt_is_correct
    if current_opt_text.strip():
        current_options.append((current_opt_text.strip(), current_opt_is_correct))
    current_opt_text = ""
    current_opt_is_correct = False

def save_current_question():
    global current_q_text, current_options, questions
    save_current_option()
    if current_q_text.strip() and current_options:
        opts = [o[0] for o in current_options]
        # remove a. b. from start of opts if present
        cleaned_opts = []
        for o in opts:
            m = re.match(r'^[a-e]\.\s*(.*)', o, flags=re.IGNORECASE)
            if m:
                cleaned_opts.append(m.group(1))
            else:
                cleaned_opts.append(o)
                
        corrects = []
        for i, o in enumerate(current_options):
            if o[1]:
                corrects.append(cleaned_opts[i])
        
        if len(corrects) == 0 and len(cleaned_opts) > 0:
            corrects = [cleaned_opts[0]] # fallback
            
        questions.append({
            "id": len(questions) + 1,
            "question": current_q_text.strip(),
            "options": cleaned_opts,
            "correctAnswer": corrects[0] if len(corrects) == 1 else corrects,
            "explanation": "Extracted from CAD Final asked in Exam_Updated"
        })
    current_q_text = ""
    current_options = []

for page in doc:
    blocks = page.get_text("dict")["blocks"]
    for b in blocks:
        if b['type'] == 0:
            for l in b["lines"]:
                line_text = ""
                line_color_is_red = False
                
                # evaluate the line
                for s in l["spans"]:
                    text = s["text"].strip()
                    if not text:
                        continue
                    line_text += text + " "
                    if s['color'] == 16711680:
                        line_color_is_red = True
                
                line_text = line_text.strip()
                if not line_text:
                    continue
                
                # detect question number
                if re.match(r'^\d+\.', line_text):
                    save_current_question()
                    parsing_mode = "question"
                    current_q_text = line_text + " "
                elif re.match(r'^[a-e]\.', line_text, flags=re.IGNORECASE):
                    save_current_option()
                    parsing_mode = "option"
                    current_opt_text = line_text + " "
                    current_opt_is_correct = line_color_is_red
                else:
                    if parsing_mode == "question":
                        current_q_text += line_text + " "
                    elif parsing_mode == "option":
                        current_opt_text += line_text + " "
                        if line_color_is_red:
                            current_opt_is_correct = True

save_current_question()

for q in questions:
    if isinstance(q['correctAnswer'], list):
        q['correctAnswer'] = q['correctAnswer'][0] if q['correctAnswer'] else q['options'][0]

with open("cad_final_parsed.json", "w", encoding="utf-8") as f:
    json.dump(questions, f, indent=2, ensure_ascii=False)
