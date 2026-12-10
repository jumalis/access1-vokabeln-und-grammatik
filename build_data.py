import json, re, sys

src = open('vocab.txt', encoding='utf-8').read().splitlines()
unit, part = None, None
items, problems = [], []
for ln, line in enumerate(src, 1):
    line = line.strip()
    if not line or line.startswith('#'):
        continue
    if line.startswith('@'):
        h = line[1:].strip()
        if '|' in h:
            unit, part = [x.strip() for x in h.split('|', 1)]
        else:
            unit, part = 'Here we go', h
        continue
    f = [x.strip() for x in line.split(' | ')]
    if len(f) not in (3, 4):
        problems.append((ln, 'fields', line)); continue
    en, de, ex = f[:3]
    note = f[3] if len(f) == 4 else ''
    if ex.count('{') != 1 or ex.count('}') != 1:
        problems.append((ln, 'braces', line))
    items.append({'id': len(items), 'u': unit, 'p': part, 'en': en, 'de': de, 'ex': ex, 'n': note})

for p in problems:
    print('PROBLEM', p)
from collections import Counter
print(len(items), 'items')
print(Counter(i['u'] for i in items))
dups = [k for k, v in Counter(i['en'] for i in items).items() if v > 1]
print('duplicate EN:', dups)
json.dump(items, open('vocab.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
