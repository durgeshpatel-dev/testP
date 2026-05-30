import fitz
import json
import re

doc = fitz.open("/home/patel/Downloads/test/CAD Final asked in Exam_Updated (1) 1 (1) (1).pdf")

questions = []
current_q = None
current_opt = None
q_text_buffer = []
opt_text_buffer = []

for page in doc:
    blocks = page.get_text("dict")["blocks"]
    for b in blocks:
        if b.get('type') == 0:
            for l in b["lines"]:
                for s in l["spans"]:
                    text = s["text"].strip()
                    if not text:
                        continue
                    
                    color = s["color"]
                    
                    # Detect start of a new question: e.g. "1. " or "10. " or "109) "
                    match = re.match(r'^(\d+)[\.\)]\s*(.*)', text)
                    if match:
                        if current_q:
                            if current_opt:
                                current_q['options'].append({
                                    'text': " ".join(opt_text_buffer),
                                    'isCorrect': current_opt['isCorrect']
                                })
                            current_q['text'] = " ".join(q_text_buffer)
                            questions.append(current_q)
                        
                        current_q = {
                            'id': f"q{match.group(1)}",
                            'text': "",
                            'options': [],
                        }
                        current_opt = None
                        q_text_buffer = [match.group(2)] if match.group(2) else []
                        opt_text_buffer = []
                        continue
                    
                    # Detect start of an option: e.g. "a. ", "a) ", "b. "
                    opt_match = re.match(r'^([a-eA-E])[\.\)]\s*(.*)', text)
                    if opt_match and current_q:
                        if current_opt:
                            current_q['options'].append({
                                'text': " ".join(opt_text_buffer),
                                'isCorrect': current_opt['isCorrect']
                            })
                        
                        is_correct = (color == 16711680)
                        current_opt = {
                            'isCorrect': is_correct
                        }
                        opt_text_buffer = [opt_match.group(2)] if opt_match.group(2) else []
                        continue
                        
                    # If it's not a new question or new option, append to the active buffer
                    if current_opt:
                        opt_text_buffer.append(text)
                        if color == 16711680:
                            current_opt['isCorrect'] = True
                    elif current_q:
                        # Append to question text
                        # Wait, sometimes there are lines like "Ans. Watermark"
                        if text.startswith("Ans") or text.startswith("ANS"):
                            # This is an inline answer for questions without options
                            if not current_q['options']:
                                current_q['inline_answer'] = text
                        else:
                            q_text_buffer.append(text)

if current_q:
    if current_opt:
        current_q['options'].append({
            'text': " ".join(opt_text_buffer),
            'isCorrect': current_opt['isCorrect']
        })
    current_q['text'] = " ".join(q_text_buffer)
    questions.append(current_q)

# Clean up options
final_tests = []
for q in questions:
    opts = []
    correct_indices = []
    
    for i, o in enumerate(q['options']):
        opts.append(o['text'].strip())
        if o['isCorrect']:
            correct_indices.append(i)
            
    q_type = 'msq' if len(correct_indices) > 1 else 'mcq'
    
    # If there are no options but there is an inline answer, we just skip for now or add it as a single option
    if not opts and q.get('inline_answer'):
        opts.append(q['inline_answer'])
        correct_indices.append(0)
        
    final_tests.append({
        'id': q['id'],
        'type': q_type,
        'text': q['text'].strip(),
        'options': opts,
        'correctAnswers': correct_indices
    })

with open("cad_updated_parsed.json", "w") as f:
    json.dump(final_tests, f, indent=2)

print(f"Extracted {len(final_tests)} questions.")
