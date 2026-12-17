"""Erzeugt vocab.json aus vocab.txt (Wörter) und saetze.txt (zusätzliche Beispielsätze)."""
import json
from collections import Counter

def load_vocab(path='vocab.txt'):
    unit = part = None
    items, problems = [], []
    for ln, line in enumerate(open(path, encoding='utf-8').read().splitlines(), 1):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        if line.startswith('@'):
            h = line[1:].strip()
            unit, part = ([x.strip() for x in h.split('|', 1)] if '|' in h else ('Here we go', h))
            continue
        f = [x.strip() for x in line.split(' | ')]
        if len(f) not in (3, 4):
            problems.append((ln, 'Feldanzahl', line)); continue
        items.append({'u': unit, 'p': part, 'en': f[0], 'de': f[1], 'ex': [f[2]], 'n': f[3] if len(f) == 4 else ''})
    return items, problems

def add_sentences(items, problems, path='saetze.txt'):
    lines = [l for l in open(path, encoding='utf-8').read().splitlines() if l.strip() and not l.startswith('#')]
    if len(lines) != len(items):
        problems.append((0, 'saetze.txt hat %d Zeilen, vocab.txt %d Einträge' % (len(lines), len(items))))
    for it, l in zip(items, lines):
        en, rest = l.split(' || ', 1)
        if en.strip() != it['en']:
            problems.append((0, 'Reihenfolge', en + ' ≠ ' + it['en'])); break
        it['ex'] += [x.strip() for x in rest.split(' | ') if x.strip()]

def add_sentences2(items, problems, path='saetze2.txt'):
    # Zusätzliche Sätze für Wörter, zu denen der übrige Wortschatz keine Kontextsätze liefert.
    # Sie kommen in das Feld x2 und werden in der App erst ab der 10. Abfrage eines Wortes gezeigt.
    idx = {(it['en'], it['de']): it for it in items}
    n = 0
    for l in open(path, encoding='utf-8').read().splitlines():
        if not l.strip() or l.startswith('#'):
            continue
        key, rest = l.split(' || ', 1)
        en, de = [x.strip() for x in key.split(' | ', 1)]
        it = idx.get((en, de))
        if not it:
            problems.append((0, 'saetze2: unbekanntes Wort', key)); continue
        it['x2'] = [x.strip() for x in rest.split(' | ') if x.strip()]
        n += len(it['x2'])
        for x in it['x2']:
            if x.count('{') != 1 or x.count('}') != 1:
                problems.append((0, 'Klammern saetze2', en + ': ' + x))
    print(n, 'Zusatzsätze aus saetze2.txt')

items, problems = load_vocab()
add_sentences(items, problems)
add_sentences2(items, problems)
for it in items:
    for s in it['ex']:
        if s.count('{') != 1 or s.count('}') != 1:
            problems.append((0, 'Klammern', it['en'] + ': ' + s))
for p in problems:
    print('PROBLEM', p)
print(len(items), 'Wörter,', sum(len(i['ex']) for i in items), 'Sätze')
print(Counter(i['u'] for i in items))
json.dump(items, open('vocab.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# Übersetzungssätze Deutsch → Englisch
sent, unit, sp = [], None, []
units = {i['u'] for i in items}
for ln, line in enumerate(open('uebersetzen.txt', encoding='utf-8').read().splitlines(), 1):
    line = line.strip()
    if not line or line.startswith('#'):
        continue
    if line.startswith('@'):
        unit = line[1:].strip()
        if unit not in units:
            sp.append((ln, 'unbekannte Unit', unit))
        continue
    if ' || ' not in line:
        sp.append((ln, 'Format', line)); continue
    de, en = line.split(' || ', 1)
    sent.append({'id': len(sent), 'u': unit, 'de': de.strip(), 'en': [x.strip() for x in en.split(' | ') if x.strip()]})
for p in sp:
    print('PROBLEM uebersetzen.txt', p)
print(len(sent), 'Übersetzungssätze')
json.dump(sent, open('uebersetzen.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
