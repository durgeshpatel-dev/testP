import json

with open('cad_final_parsed_clean.json', 'r') as f:
    cad_test = json.load(f)['tests']

cad_test_obj = {
    "id": "cad-final-1",
    "title": "CAD Final Exam",
    "description": "Questions based on the CAD Final PDF",
    "questions": cad_test
}

with open('src/data/tests.ts', 'r') as f:
    content = f.read()

# We need to insert the new test object into the existing `export const tests: TestData[] = [...]` array.
# The easiest way is to insert before the last matching `]`
import re
match = re.search(r'\];?\s*$', content)

if match:
    insert_pos = match.start()
    
    # Check if the array has elements, if so add a comma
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
