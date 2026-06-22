import re

filepath = r'c:\Users\Wahyu%20Aprian%20H\Documents\porto-wahyuaprian\assets\css\components.css'.replace('%20', ' ')
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Find all occurrences of @media
matches = re.finditer(r'@media\s*\([^\)]+\)\s*\{', content)
print("Media queries in components.css:")
for m in matches:
    # Print the line and the media query header
    line_no = content[:m.start()].count('\n') + 1
    # Find matching closing brace (simple bracket counter)
    start_pos = m.end()
    count = 1
    end_pos = start_pos
    while count > 0 and end_pos < len(content):
        if content[end_pos] == '{':
            count += 1
        elif content[end_pos] == '}':
            count -= 1
        end_pos += 1
    
    snippet = content[m.start():end_pos]
    # Print first few lines of snippet
    snippet_lines = snippet.splitlines()
    header = snippet_lines[0]
    print(f"Line {line_no}: {header} ... ({len(snippet_lines)} lines)")
