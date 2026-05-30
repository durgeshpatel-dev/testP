import json
import re
import glob
import os

def clean_text(text):
    return " ".join(text.strip().replace("\n", " ").split())

set_files = glob.glob("../place this tests /Set_*.txt")
set_files.sort(key=lambda x: int(re.search(r'Set_(\d+)', x).group(1)))

new_tests = []

for filepath in set_files:
    filename = os.path.basename(filepath)
    test_id = f"set_{re.search(r'Set_(\d+)', filename).group(1)}"
    
    with open(filepath, 'r', encoding='utf-8') as f:
        text = f.read()
        
    questions = []
    
    # Prefix text with \n to ensure the first question matches if it starts at index 0
    q_chunks = re.split(r'\nQ\d+\.', '\n' + text)
    
    q_idx = 1
    for chunk in q_chunks[1:]:
        chunk = chunk.strip()
        if not chunk:
            continue
            
        # separate answer/explanation from the rest
        ans_match = re.search(r'\nAnswer:(.*?)(\nExplanation:(.*))?$', chunk, re.DOTALL)
        if ans_match:
            chunk = chunk[:ans_match.start()].strip()
        
        # Let's find all options
        opt_matches = list(re.finditer(r'\n(✓?\s*[A-Z]\.)\s*(.*?)(?=\n✓?\s*[A-Z]\.|\Z)', '\n' + chunk, re.DOTALL))
        
        if not opt_matches:
            # Maybe there are no options matched?
            # Some options might have lower case or different formatting, let's be careful.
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
        new_tests.append({
            "id": test_id,
            "title": f"Set {test_id.split('_')[1]}",
            "description": f"{len(questions)} Unique Questions",
            "questions": questions
        })

print(f"Parsed {len(new_tests)} test sets.")

with open('src/data/tests.ts', 'r') as f:
    content = f.read()

# insert the new tests into the array
match = re.search(r'\];?\s*$', content)
if match:
    insert_pos = match.start()
    
    # Check if the array has elements, if so add a comma
    if content[insert_pos - 1] not in ['[', ' ', '\n']:
        for i in range(insert_pos - 1, -1, -1):
            if content[i] not in [' ', '\n', '\t']:
                if content[i] != ',':
                    content = content[:i+1] + ',' + content[i+1:]
                    insert_pos += 1
                break
                
    json_str = json.dumps(new_tests, indent=2)
    # The new_tests is a list of objects, we want to insert them as objects separated by commas
    # Strip the '[' and ']' from the json string
    inner_json = json_str.strip()[1:-1]
    
    new_content = content[:insert_pos] + inner_json + "\n" + content[insert_pos:]
    with open('src/data/tests.ts', 'w') as f:
        f.write(new_content)
    print("Successfully added to src/data/tests.ts")
else:
    print("Could not find end of array!")
