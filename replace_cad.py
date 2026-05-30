import json
import re

with open("src/data/tests.ts", "r") as f:
    content = f.read()

prefix = content[:content.find("export const tests: TestData[] = ") + len("export const tests: TestData[] = ")]
json_str = content[len(prefix):].strip()

if json_str.endswith(";"):
    json_str = json_str[:-1]

tests = json.loads(json_str)

with open("cad_updated_parsed.json", "r") as f:
    new_questions = json.load(f)

# Find cad-final-1
for test in tests:
    if test["id"] == "cad-final-1":
        test["questions"] = new_questions
        test["title"] = "CAD Final Exam Updated"
        break

new_content = prefix + json.dumps(tests, indent=2) + ";\n"

with open("src/data/tests.ts", "w") as f:
    f.write(new_content)

print("Updated tests.ts with new CAD Final questions.")
