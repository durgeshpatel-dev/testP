import json

with open('cad_final_parsed_clean.json', 'r') as f:
    questions = json.load(f)['tests']

new_questions = []
for q in questions:
    options = q['options']
    corr_str = q.get('correctAnswer', "")
    
    if isinstance(corr_str, list):
        if len(corr_str) > 0:
            corr_str = corr_str[0]
        else:
            corr_str = ""
            
    try:
        corr_idx = options.index(corr_str)
    except ValueError:
        corr_idx = 0
    
    new_questions.append({
        "id": "cad-final-q-" + str(q['id']),
        "type": "mcq",
        "text": q.get('question', ""),
        "options": options,
        "correctAnswers": [corr_idx]
    })

cad_test_obj = {
    "id": "cad-final-1",
    "title": "CAD Final Exam",
    "questions": new_questions
}

with open('src/data/tests.ts', 'r') as f:
    content = f.read()

import re
match = re.search(r'\];?\s*$', content)

if match:
    insert_pos = match.start()
    
    if content[insert_pos - 1] not in ['[', ' ', '\n']:
        # Let's find the last non-whitespace char
        for i in range(insert_pos - 1, -1, -1):
            if content[i] not in [' ', '\n', '\t']:
                if content[i] != ',':
                    content = content[:i+1] + ',' + content[i+1:]
                    insert_pos += 1
                break
                
    json_str = json.dumps(cad_test_obj, indent=2)
    # Fix the ID so it's clean and TS friendly
    
    new_content = content[:insert_pos] + "\n  " + json_str + "\n" + content[insert_pos:]
    with open('src/data/tests.ts', 'w') as f:
        f.write(new_content)
else:
    print("Could not find end of array!")
