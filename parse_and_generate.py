import json
import re

def clean_text(text):
    return " ".join(text.strip().replace("\n", " ").split())

with open("extracted_text.json", "r", encoding="utf-8") as f:
    data = json.load(f)

tests = []

for filename, text in data.items():
    print(f"Parsing {filename}")
    test_id = re.sub(r'[^a-zA-Z0-9]', '', filename.split('.')[0]).lower()
    
    questions = []
    
    # Prefix text with \n to ensure the first question matches if it starts at index 0
    q_chunks = re.split(r'\nQ\d+\.', '\n' + text)
    
    q_idx = 1
    for chunk in q_chunks[1:]:
        chunk = chunk.strip()
        if not chunk:
            continue
            
        # extract explanation and answer
        explanation = ""
        ans_str = ""
        
        # separate answer/explanation from the rest
        ans_match = re.search(r'\nAnswer:(.*?)(\nExplanation:(.*))?$', chunk, re.DOTALL)
        if ans_match:
            chunk = chunk[:ans_match.start()].strip()
        
        # split options
        # options are preceded by A. B. C. etc, optionally with ✓
        
        # Let's find all options
        opt_matches = list(re.finditer(r'\n(✓?\s*[A-Z]\.)\s*(.*?)(?=\n✓?\s*[A-Z]\.|\Z)', '\n' + chunk, re.DOTALL))
        
        if not opt_matches:
            continue
            
        # question text is everything before the first option
        first_opt_start = opt_matches[0].start()
        q_text = clean_text(chunk[:first_opt_start])
        
        options = []
        correct_indices = []
        
        for i, m in enumerate(opt_matches):
            opt_marker = m.group(1)
            opt_text = clean_text(m.group(2))
            
            if '✓' in opt_marker:
                correct_indices.append(i)
                
            options.append(opt_text)
            
        q_type = 'msq' if len(correct_indices) > 1 else 'mcq'
        
        questions.append({
            "id": f"q{q_idx}",
            "type": q_type,
            "text": q_text,
            "options": options,
            "correctAnswers": correct_indices
        })
        q_idx += 1
        
    if questions:
        tests.append({
            "id": test_id,
            "title": filename,
            "questions": questions
        })

# generate typescript
ts_content = """export type QuestionType = 'mcq' | 'msq';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options: string[];
  correctAnswers: number[];
}

export interface TestData {
  id: string;
  title: string;
  questions: Question[];
}

export const tests: TestData[] = """

ts_content += json.dumps(tests, indent=2) + ";\n"

with open("src/data/tests.ts", "w", encoding="utf-8") as f:
    f.write(ts_content)

print("Done generating tests.ts")

