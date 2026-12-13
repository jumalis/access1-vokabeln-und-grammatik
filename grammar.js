/* Grammatik-Generator nach dem Grammar File von Access 1 (GF 1–17).
   Jede Aufgabe wird aus Vorlagen zufällig zusammengesetzt, daher gibt es sehr viele Varianten.
   Lückenaufgabe: {q: Satz mit ___, hint, ans:[richtige Formen], wrong:[falsche Formen], rule}
   Umformen:      {mode:'transform', task, src, ans:[ganze Sätze], rule}
   Satzbau:       {mode:'tiles', task, words:[...], pre, post, ans:[ganze Sätze], rule} */
const G = (() => {
  const R = a => a[Math.random() * a.length | 0];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const uniq = a => [...new Set(a)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };

  // Personen: [Wort, Person, Pronomen]  1=I, 2=you, 3=he/she/it, p=Mehrzahl
  const S3 = [['he', '3', 'he'], ['she', '3', 'she'], ['Jake', '3', 'he'], ['Ava', '3', 'she'], ['Silky', '3', 'she'], ['my mum', '3', 'she'], ['our teacher', '3', 'he'], ['my brother', '3', 'he'], ['Maya', '3', 'she'], ['Grandpa', '3', 'he'], ['Sam', '3', 'he'], ['Abby', '3', 'she']];
  const SP = [['we', 'p', 'we'], ['they', 'p', 'they'], ['Jake and Ava', 'p', 'they'], ['the twins', 'p', 'they'], ['my friends', 'p', 'they'], ['my parents', 'p', 'they']];
  const SALL = [['I', '1', 'I'], ['you', '2', 'you'], ...S3, ...SP];
  const SQ = SALL.filter(x => x[0] !== 'I');
  const sub = s => s[0];

  // Verben: Grundform, 3. Person, -ing, Vergangenheit, regelmäßig, Ergänzungen, Verlaufsform sinnvoll
  const V = [
    ['play', 'plays', 'playing', 'played', 1, ['football', 'the guitar', 'chess', 'hockey'], 1],
    ['go', 'goes', 'going', 'went', 0, ['to school', 'to the beach', 'sailing', 'to the park'], 1],
    ['watch', 'watches', 'watching', 'watched', 1, ['TV', 'a film', 'the seals'], 1],
    ['do', 'does', 'doing', 'did', 0, ['judo', 'sport', 'gymnastics'], 1],
    ['have', 'has', 'having', 'had', 0, ['lunch', 'breakfast', 'a picnic'], 1],
    ['eat', 'eats', 'eating', 'ate', 0, ['an apple', 'pizza', 'fish and chips'], 1],
    ['read', 'reads', 'reading', 'read', 0, ['a book', 'the paper', 'comics'], 1],
    ['swim', 'swims', 'swimming', 'swam', 0, ['in the sea', 'in the pool'], 1],
    ['run', 'runs', 'running', 'ran', 0, ['to the bus', 'in the park'], 1],
    ['make', 'makes', 'making', 'made', 0, ['a cake', 'a poster', 'a video'], 1],
    ['write', 'writes', 'writing', 'wrote', 0, ['a letter', 'a story', 'a card'], 1],
    ['sing', 'sings', 'singing', 'sang', 0, ['a song', 'in the choir'], 1],
    ['ride', 'rides', 'riding', 'rode', 0, ['a bike', 'a horse'], 1],
    ['try', 'tries', 'trying', 'tried', 1, ['a scone', 'the new game'], 1],
    ['hurry', 'hurries', 'hurrying', 'hurried', 1, ['to school', 'home'], 1],
    ['wash', 'washes', 'washing', 'washed', 1, ['the dishes', 'the car'], 1],
    ['catch', 'catches', 'catching', 'caught', 0, ['the ball', 'the bus', 'a fish'], 1],
    ['listen', 'listens', 'listening', 'listened', 1, ['to music', 'to the radio'], 1],
    ['help', 'helps', 'helping', 'helped', 1, ['in the kitchen', 'in the garden'], 1],
    ['sit', 'sits', 'sitting', 'sat', 0, ['on the sofa', 'in the garden'], 1],
    ['dance', 'dances', 'dancing', 'danced', 1, ['at the party', 'in the living room'], 1],
    ['visit', 'visits', 'visiting', 'visited', 1, ['Grandma', 'the museum'], 1],
    ['clean', 'cleans', 'cleaning', 'cleaned', 1, ['the kitchen', 'the bike'], 1],
    ['feed', 'feeds', 'feeding', 'fed', 0, ['the cat', 'the rabbits'], 1],
    ['buy', 'buys', 'buying', 'bought', 0, ['bread', 'a present'], 1],
    ['take', 'takes', 'taking', 'took', 0, ['photos', 'the bus'], 1],
    ['drink', 'drinks', 'drinking', 'drank', 0, ['tea', 'milk'], 1],
    ['meet', 'meets', 'meeting', 'met', 0, ['friends', 'Jake'], 1],
    ['like', 'likes', 'liking', 'liked', 1, ['cats', 'pizza', 'football'], 0],
    ['love', 'loves', 'loving', 'loved', 1, ['dogs', 'the beach', 'ice cream'], 0],
    ['want', 'wants', 'wanting', 'wanted', 1, ['a new bike', 'a dog'], 0],
    ['know', 'knows', 'knowing', 'knew', 0, ['Abby', 'the answer'], 0],
    ['stop', 'stops', 'stopping', 'stopped', 1, ['at the corner shop', 'at the café'], 1],
    ['throw', 'throws', 'throwing', 'threw', 0, ['the ball', 'stones into the sea'], 1],
    ['find', 'finds', 'finding', 'found', 0, ['a coin', 'a crab'], 0],
    ['see', 'sees', 'seeing', 'saw', 0, ['Silky', 'the seals', 'a ship'], 0],
    ['jump', 'jumps', 'jumping', 'jumped', 1, ['into the pool', 'over the wall'], 1],
    ['arrive', 'arrives', 'arriving', 'arrived', 1, ['at school', 'at the harbour'], 1],
    ['shout', 'shouts', 'shouting', 'shouted', 1, ['at the dog'], 1],
    ['plan', 'plans', 'planning', 'planned', 1, ['a party', 'a trip'], 1],
    ['score', 'scores', 'scoring', 'scored', 1, ['a goal'], 1],
    ['film', 'films', 'filming', 'filmed', 1, ['the seals', 'a video'], 1],
    ['sell', 'sells', 'selling', 'sold', 0, ['cakes', 'ice cream'], 1],
    ['send', 'sends', 'sending', 'sent', 0, ['a card', 'a text'], 1],
    ['tell', 'tells', 'telling', 'told', 0, ['a story', 'a joke'], 1],
    ['wear', 'wears', 'wearing', 'wore', 0, ['a uniform', 'jeans'], 1],
    ['give', 'gives', 'giving', 'gave', 0, ['a talk', 'a party'], 1],
    ['forget', 'forgets', 'forgetting', 'forgot', 0, ['the tickets', 'the homework'], 0],
    ['draw', 'draws', 'drawing', 'drew', 0, ['a picture', 'a map'], 1],
  ].map(v => ({ b: v[0], s: v[1], ing: v[2], past: v[3], reg: !!v[4], o: v[5], prog: !!v[6] }));
  const Vprog = V.filter(v => v.prog), Vreg = V.filter(v => v.reg), Virr = V.filter(v => !v.reg);
  const TPRES = ['every day', 'every Saturday', 'on Mondays', 'at weekends', 'after school'];
  const TPROG = ['now', 'at the moment', 'right now'];
  const TPAST = ['yesterday', 'last weekend', 'last Friday', 'last summer', 'on Saturday morning', 'last week'];
  const beP = p => p === '1' ? 'am' : p === '3' ? 'is' : 'are';
  const beNeg = p => p === '1' ? ["'m not", 'am not'] : p === '3' ? ["isn't", 'is not'] : ["aren't", 'are not'];
  const wasP = p => (p === '1' || p === '3') ? 'was' : 'were';
  const vs = (v, p) => p === '3' ? v.s : v.b;
  const pron = s => s[2];
  const yesNo = () => Math.random() < .5;
  // Kurzantwort-Pronomen: "you" in der Frage → "I" in der Antwort
  const ansPron = s => s[1] === '2' ? 'I' : s[2];
  const ansP = s => s[1] === '2' ? '1' : s[1];

  const T = {};
  const add = (id, unit, gf, name, gen) => { T[id] = { unit, gf, name, gen } };

  // ---------- Unit 1 ----------
  add('pron', 'Unit 1', 'GF 1', 'Personalpronomen: he, she, it, they', () => {
    const n = R([['my brother', 'He', 'is', 'tall'], ['my sister', 'She', 'is', 'nice'], ['the bag', 'It', 'is', 'blue'], ['the pencils', 'They', 'are', 'green'], ['Mr Black', 'He', 'is', 'our teacher'], ['Mrs Green', 'She', 'is', 'from London'], ['my cat Susie', 'She', 'is', 'two years old'], ['my dog Victor', 'He', 'is', 'very funny'], ['the snake', 'It', 'is', 'long'], ['Jake and Ava', 'They', 'are', 'friends'], ['the castle', 'It', 'is', 'old'], ['the seals', 'They', 'are', 'on the rock'], ['the ruler', 'It', 'is', 'brown'], ['my grandparents', 'They', 'are', 'at home']]);
    return { q: `Look at ${n[0]}. ___ ${n[2]} ${n[3]}.`, hint: '(he, she, it oder they)', ans: [n[1]], wrong: ['He', 'She', 'It', 'They'].filter(x => x !== n[1]), rule: 'he = männliche Person · she = weibliche Person · it = Gegenstand, Begriff, Tier ohne Namen · Haustier: he oder she · mehrere: they' };
  });
  add('be', 'Unit 1', 'GF 2', 'be: am / is / are', () => {
    const s = R(SALL), p = s[1], c = R(p === 'p' ? ['friends', 'at school', 'in the garden', 'happy', 'from Plymouth', 'late'] : ['eleven', 'happy', 'at school', 'from Plymouth', 'in the garden', 'tired', 'late']);
    const k = Math.random();
    if (k < .5) return { q: `${cap(sub(s))} ___ ${c}.`, hint: '(be)', ans: [beP(p)], wrong: ['am', 'is', 'are'].filter(x => x !== beP(p)), rule: 'I am · he/she/it is · you/we/they are' };
    if (k < .75) return { q: `${cap(sub(s))} ___ ${c}.`, hint: '(be – verneint)', ans: beNeg(p), wrong: ['am not', "isn't", "aren't", "don't"].filter(x => !beNeg(p).includes(x)), rule: "Verneint: I'm not · he/she/it isn't · you/we/they aren't" };
    const s2 = R(SQ);
    return { q: `___ ${sub(s2)} ${c}?`, hint: '(be – Frage)', ans: [cap(beP(s2[1]))], wrong: ['Am', 'Is', 'Are', 'Do', 'Does'].filter(x => x !== cap(beP(s2[1]))), rule: 'Fragen mit be: Am I …? · Is he/she/it …? · Are you/we/they …?' };
  });
  add('beShort', 'Unit 1', 'GF 2', 'be: Kurzantworten', () => {
    const s = R(SQ), c = R(s[1] === 'p' ? ['friends', 'at school', 'from Plymouth'] : ['eleven', 'from Plymouth', 'at home', 'happy']), y = yesNo();
    const pr = ansPron(s), pp = ansP(s);
    const a = y ? [`${pr} ${beP(pp)}`] : pp === '1' ? ["I'm not", 'I am not'] : [`${pr} ${beNeg(pp)[0]}`, `${pr} ${beNeg(pp)[1]}`];
    return { q: `${cap(beP(s[1]))} ${sub(s)} ${c}? – ${y ? 'Yes' : 'No'}, ___.`, hint: '(Kurzantwort)', ans: a, wrong: y ? uniq([`${pr}'${pp === '1' ? 'm' : pp === '3' ? 's' : 're'}`, `${pr} ${pp === '3' ? 'are' : 'is'}`, `${pr} do`]) : uniq([`${pr} ${pp === '3' ? "aren't" : "isn't"}`, `${pr} don't`, `${pr} not`]), rule: 'Kurzantworten: Yes, I am. / No, I\'m not. Bei Yes KEINE Kurzform (nicht: Yes, I\'m.).' };
  });
  add('there', 'Unit 1', 'GF 3', 'There is / There are', () => {
    const k = Math.random();
    if (k < .5) {
      const t = R([['a cat', 'on the sofa', 1], ['three boats', 'in the harbour', 0], ['a seal', 'on the rock', 1], ['lots of birds', 'in the tree', 0], ['a desk', 'in my room', 1], ['books', 'on my desk', 0], ['a big wheel', 'in Plymouth', 1], ['two girls', 'in the pool', 0], ['an old clock', 'in the kitchen', 1], ['five pencils', 'in my bag', 0]]);
      return { q: `___ ${t[0]} ${t[1]}.`, hint: '(Es gibt …)', ans: t[2] ? ["There's", 'There is'] : ['There are'], wrong: t[2] ? ['There are', 'It is', 'There be'] : ['There is', 'They are', 'It are'], rule: 'There is (There\'s) + Einzahl · There are + Mehrzahl' };
    }
    if (k < .75) {
      const t = R([['cats', 'in your picture'], ['seals', 'on the beach'], ['biscuits', 'in the cupboard'], ['CDs', 'on the desk'], ['students', 'in the gym']]);
      return Math.random() < .5
        ? { q: `There aren't ___ ${t[0]} ${t[1]}.`, hint: '(keine)', ans: ['any'], wrong: ['some', 'no', 'a'], rule: "Nach There aren't und Are there steht in der Regel any." }
        : { q: `Are there ___ ${t[0]} ${t[1]}?`, hint: '(irgendwelche)', ans: ['any'], wrong: ['some', 'a', 'no'], rule: "Nach There aren't und Are there steht in der Regel any." };
    }
    const t = R([['a clock', 'in your room', 1], ['any pencils', 'on the desk', 0], ['a ball', 'in the garden', 1], ['any CDs', 'on the shelf', 0], ['a ruler', 'in your bag', 1]]), y = yesNo();
    return { q: `${t[2] ? 'Is' : 'Are'} there ${t[0]} ${t[1]}? – ${y ? 'Yes' : 'No'}, ___.`, hint: '(Kurzantwort)', ans: [`there ${t[2] ? (y ? 'is' : "isn't") : (y ? 'are' : "aren't")}`, ...(y ? [] : [`there ${t[2] ? 'is' : 'are'} not`])], wrong: [`there ${t[2] ? (y ? 'are' : "aren't") : (y ? 'is' : "isn't")}`, y ? "it is" : "it isn't", y ? "there's" : 'there not'], rule: "Kurzantworten: Yes, there is. / No, there isn't. · Yes, there are. / No, there aren't." };
  });
  add('imp', 'Unit 1', 'GF 4', 'Aufforderungen (Imperativ)', () => {
    if (yesNo()) {
      const t = R([['touch the snake', 'Fass die Schlange nicht an!'], ['run in the classroom', 'Renn nicht im Klassenzimmer!'], ['forget your homework', 'Vergiss deine Hausaufgaben nicht!'], ['open the window', 'Öffne das Fenster nicht!'], ['eat my sandwich', 'Iss mein Sandwich nicht!'], ['go into the water', 'Geht nicht ins Wasser!'], ['feed the seagulls', 'Füttert die Möwen nicht!'], ['talk', 'Redet nicht!']]);
      return { q: `___ ${t[0]}!`, hint: `(${t[1]})`, ans: ["Don't", 'Do not'], wrong: ['Not', 'No', "Doesn't", "Aren't"], rule: "Verneinte Aufforderung: Don't + Infinitiv (Don't open the window.)." };
    }
    const t = R([['open', 'the window', 'Öffne das Fenster bitte.'], ['close', 'the door', 'Schließt bitte die Tür.'], ['open', 'your books', 'Öffnen Sie bitte Ihre Bücher.'], ['sit', 'down', 'Setz dich bitte.'], ['help', 'me', 'Hilf mir bitte.'], ['listen', 'to the CD', 'Hört bitte die CD.']]);
    return { q: `___ ${t[1]}, please.`, hint: `(${t[2]})`, ans: [cap(t[0])], wrong: [cap(t[0]) + 's', 'You ' + t[0], cap(t[0]) + 'ing'], rule: 'Im Englischen gibt es nur EINE Befehlsform – egal, mit wem du sprichst: Open the window, please. Höflich mit please.' };
  });
  add('can', 'Unit 1', 'GF 5', "can / can't", () => {
    const k = Math.random();
    if (k < .5) {
      const f = R([['Silky', 'swim', 1], ['Silky', 'fly', 0], ['A bird', 'fly', 1], ['A fish', 'walk', 0], ['A dog', 'talk', 0], ['Babies', 'read', 0], ['Cats', 'climb trees', 1], ['Elephants', 'fly', 0], ['Horses', 'run fast', 1], ['Snakes', 'walk', 0], ['Monkeys', 'climb', 1], ['Seals', 'swim very well', 1], ['A rabbit', 'jump', 1], ['A frog', 'sing', 0], ['Our teacher', 'help us', 1]]);
      return { q: `${f[0]} ___ ${f[1]}.`, hint: "(can oder can't)", ans: f[2] ? ['can'] : ["can't", 'cannot'], wrong: f[2] ? ["can't", 'cans', 'can to'] : ['can', "don't can", "doesn't can"], rule: "can/can't gilt für alle Personen gleich – kein s bei he/she/it! Das Verb steht direkt dahinter." };
    }
    if (k < .75) {
      const s = R(SQ), a = R(['swim', 'spell your name', 'ride a horse', 'play the piano', 'speak French', 'sing']), y = yesNo(), pr = ansPron(s);
      const act = a.replace('your', s[1] === '2' ? 'your' : s[1] === '3' ? (s[2] === 'she' ? 'her' : 'his') : 'their');
      return { q: `Can ${sub(s)} ${act}? – ${y ? 'Yes' : 'No'}, ___.`, hint: '(Kurzantwort)', ans: y ? [`${pr} can`] : [`${pr} can't`, `${pr} cannot`], wrong: y ? [`${pr} do`, `${pr} cans`, `${pr} is`] : [`${pr} don't`, `${pr} isn't`, `${pr} not`], rule: "Kurzantworten: Yes, I can. / No, I can't." };
    }
    const t = R([['I', 'can', 'answer', 'your question'], ['We', "can't", 'help', 'you'], ['Justin', 'can', 'film', 'me'], ['My sister', "can't", 'spell', 'her name'], ['You', 'can', 'watch', 'a DVD']]);
    return { mode: 'tiles', task: 'Bring die Wörter in die richtige Reihenfolge.', words: [t[0], t[1], t[2], ...t[3].split(' ')], ans: [`${t[0]} ${t[1]} ${t[2]} ${t[3]}.`], rule: 'Anders als im Deutschen steht das Verb direkt hinter can bzw. can\'t: I can answer your question.' };
  });

  // ---------- Unit 2 ----------
  add('pres', 'Unit 2', 'GF 6', 'Simple present: he, she, it – das s muss mit!', () => {
    const s = Math.random() < .75 ? R(S3) : R([['I', '1'], ['you', '2'], ...SP]), v = R(V), o = R(v.o), t = R(TPRES);
    const a = vs(v, s[1]);
    return { q: `${cap(sub(s))} ___ ${o} ${t}.`, hint: `(${v.b})`, ans: [a], wrong: uniq([v.b, v.s, v.b + 's', v.b + 'es', v.ing]).filter(x => x !== a).slice(0, 3), rule: 'he/she/it – das s muss mit! Nach Zischlaut -es (watches), Konsonant + y → -ies (tries). Besonders: has, goes, does, says.' };
  });
  add('presNeg', 'Unit 2', 'GF 6', "Simple present: don't / doesn't", () => {
    const s = R(SALL), v = R(V), o = R(v.o), p3 = s[1] === '3';
    if (Math.random() < .35) return { mode: 'transform', task: 'Verneine den Satz.', src: `${cap(sub(s))} ${vs(v, s[1])} ${o}.`, ans: [`${cap(sub(s))} ${p3 ? "doesn't" : "don't"} ${v.b} ${o}.`], rule: "Verneint: don't/doesn't + Infinitiv. Das s steckt in doesn't: He doesn't live … (nicht: doesn't lives)." };
    return { q: `${cap(sub(s))} ___ ${o}.`, hint: `(not ${v.b})`, ans: p3 ? ["doesn't " + v.b, 'does not ' + v.b] : ["don't " + v.b, 'do not ' + v.b], wrong: p3 ? ["doesn't " + v.s, "don't " + v.b, 'not ' + v.s] : ["doesn't " + v.b, "don't " + v.s, 'not ' + v.b], rule: "I/you/we/they don't … · he/she/it doesn't … + Infinitiv." };
  });
  add('poss', 'Unit 2', 'GF 7', "s-Genitiv: Abby's house", () => {
    const t = R([['Abby', "Abby's", 'Abbys'], ['Justin', "Justin's", 'Justins'], ['my sister', "my sister's", 'meiner Schwester'], ['the dog', "the dog's", 'des Hundes'], ['Silky', "Silky's", 'Silkys'], ['the teacher', "the teacher's", 'der Lehrerin'], ['the Blackwells', "the Blackwells'", 'der Blackwells'], ['my brothers', "my brothers'", 'meiner Brüder'], ['the girls', "the girls'", 'der Mädchen'], ['the students', "the students'", 'der Schüler']]);
    const n = R([['house', 'Haus'], ['bike', 'Fahrrad'], ['room', 'Zimmer'], ['basket', 'Korb'], ['bag', 'Tasche']]);
    const de = /s$/.test(t[2]) && !t[2].includes(' ') ? `${t[2]} ${n[1]}` : `${n[1]} ${t[2]}`;
    return { q: `This is ___ ${n[0]}.`, hint: `(${de})`, ans: [t[1]], wrong: uniq([t[0] + 's', t[0], t[1].endsWith("'") ? t[0] + "'s" : t[0] + "s'"]).filter(x => x !== t[1]), rule: "Einzahl: 's (Abby's house). Mehrzahl auf -s: nur Apostroph (the Blackwells' house). Anders als im Deutschen mit Apostroph!" };
  });

  // ---------- Unit 3 ----------
  add('presQ', 'Unit 3', 'GF 8', 'Simple present: Fragen mit do / does', () => {
    const s = R(SQ), v = R(V), o = R(v.o), p3 = s[1] === '3', k = Math.random();
    if (k < .3) {
      const who = R(S3.filter(x => x[0] !== s[0] && !/^(he|she)$/.test(x[0])));
      return { mode: 'transform', task: `Frag nach der Person in Klammern: (${cap(who[0])}?)`, src: `${cap(sub(s))} ${vs(v, s[1])} ${o}.`, ans: [`Does ${who[0]} ${v.b} ${o} too?`, `Does ${who[0]} ${v.b} ${o}?`], rule: 'Fragen: Do/Does + Person + Infinitiv. Das s steckt in does: Does she live …? (nicht: Does she lives …?)' };
    }
    return { q: `___ ${sub(s)} ${v.b} ${o}?`, hint: '(do oder does)', ans: [p3 ? 'Does' : 'Do'], wrong: [p3 ? 'Do' : 'Does', 'Is', 'Are'], rule: 'do bei I, you, we, they · does bei he, she, it' };
  });
  add('presShort', 'Unit 3', 'GF 8', 'Simple present: Kurzantworten', () => {
    const s = R(SQ), v = R(V), o = R(v.o), y = yesNo(), pr = ansPron(s), p3 = ansP(s) === '3';
    return { q: `${s[1] === '3' ? 'Does' : 'Do'} ${sub(s)} ${v.b} ${o}? – ${y ? 'Yes' : 'No'}, ___.`, hint: '(Kurzantwort)', ans: y ? [`${pr} ${p3 ? 'does' : 'do'}`] : [`${pr} ${p3 ? "doesn't" : "don't"}`, `${pr} ${p3 ? 'does not' : 'do not'}`], wrong: y ? [`${pr} ${p3 ? 'do' : 'does'}`, `${pr} ${p3 ? 'is' : 'are'}`, `${pr} ${vs(v, ansP(s))}`] : [`${pr} ${p3 ? "don't" : "doesn't"}`, `${pr} ${p3 ? "isn't" : "aren't"}`, `${pr} not`], rule: "Yes, I do. / No, I don't. · Yes, she does. / No, she doesn't." };
  });
  add('qWords', 'Unit 3', 'GF 8', 'Fragen mit Fragewörtern', () => {
    const t = R([['___ do you live? – In Plymouth.', 'Where'], ['___ does Maya visit Abby? – At weekends.', 'When'], ['___ do Abby\'s brothers go sailing? – Because they love the sea.', 'Why'], ['___ do you do in your free time? – I play hockey.', 'What'], ['___ do you have breakfast? – At 7 o\'clock.', 'When'], ['___ does Dad work? – In Plymouth.', 'Where'], ['___ does Dad work so much? – Because he likes his job.', 'Why'], ['___ is your name? – Silky.', 'What'], ['___ is that? – That\'s my friend Jake.', 'Who'], ['___ old are you? – I\'m eleven.', 'How']]);
    return { q: t[0], hint: '(Fragewort)', ans: [t[1]], wrong: ['Where', 'When', 'Why', 'What', 'Who', 'How'].filter(x => x !== t[1]).sort(() => Math.random() - .5).slice(0, 3), rule: 'Das Fragewort steht am Anfang, vor do bzw. does: Where do they go sailing?' };
  });
  add('freq', 'Unit 3', 'GF 9', 'always, usually, often … – Wortstellung', () => {
    const s = R([...S3, ...SP]), adv = R(['always', 'usually', 'often', 'sometimes', 'never']);
    if (Math.random() < .3) {
      const adj = R(['late', 'tired', 'happy', 'nice to his sister', 'on the beach']), be = beP(s[1]);
      return { mode: 'tiles', task: 'Bring die Wörter in die richtige Reihenfolge.', words: [cap(sub(s)), be, adv, ...adj.split(' ')], ans: [`${cap(sub(s))} ${be} ${adv} ${adj}.`], rule: 'Vorsicht bei be: Häufigkeitsadverbien stehen HINTER am/are/is: Sam is always nice.' };
    }
    const v = R(V), o = R(v.o), f = vs(v, s[1]);
    return { mode: 'tiles', task: 'Bring die Wörter in die richtige Reihenfolge.', words: [cap(sub(s)), adv, f, ...o.split(' ')], ans: [`${cap(sub(s))} ${adv} ${f} ${o}.`], rule: 'Häufigkeitsadverbien stehen direkt VOR dem Vollverb und nie zwischen Verb und Objekt: We often play cards.' };
  });

  // ---------- Unit 4 ----------
  add('was', 'Unit 4', 'GF 11', 'Simple past von be: was / were', () => {
    const s = R(SALL), c = R(['at the beach', 'at school', 'tired', 'at home', 'sick', 'in London', 'late', "at my cousin's party"]), t = R(TPAST), k = Math.random(), w = wasP(s[1]);
    if (k < .25) return { q: `${cap(sub(s))} ___ ${c} ${t}.`, hint: '(be – verneint)', ans: [w + "n't", w + ' not'], wrong: [(w === 'was' ? 'were' : 'was') + "n't", "didn't be", "isn't"], rule: "I/he/she/it wasn't · you/we/they weren't" };
    if (k < .5) { const s2 = R(SQ), y = yesNo(), pr = ansPron(s2), w2 = wasP(ansP(s2)); return { q: `${cap(wasP(s2[1]))} ${sub(s2)} ${c} ${t}? – ${y ? 'Yes' : 'No'}, ___.`, hint: '(Kurzantwort)', ans: y ? [`${pr} ${w2}`] : [`${pr} ${w2}n't`, `${pr} ${w2} not`], wrong: y ? [`${pr} ${w2 === 'was' ? 'were' : 'was'}`, `${pr} did`, `${pr} is`] : [`${pr} ${w2 === 'was' ? 'were' : 'was'}n't`, `${pr} didn't`, `${pr} isn't`], rule: "Kurzantworten: Yes, I was. / No, we weren't." }; }
    return { q: `${cap(sub(s))} ___ ${c} ${t}.`, hint: '(be)', ans: [w], wrong: [w === 'was' ? 'were' : 'was', 'is', 'are'], rule: 'Nur zwei Formen: I, he/she/it was · you, we, they were' };
  });
  add('pastReg', 'Unit 4', 'GF 12', 'Simple past: regelmäßige Verben (-ed)', () => {
    const s = R(SALL), v = R(Vreg), o = R(v.o);
    return { q: `${cap(sub(s))} ___ ${o} ${R(TPAST)}.`, hint: `(${v.b})`, ans: [v.past], wrong: uniq([v.b + 'ed', v.b + 'd', v.b, v.s, v.b.replace(/y$/, 'yed'), v.b + v.b.slice(-1) + 'ed']).filter(x => x !== v.past).slice(0, 3), rule: 'Infinitiv + ed, für alle Personen gleich. Besonders: arrive → arrived · stop → stopped · try → tried.' };
  });
  add('pastIrr', 'Unit 4', 'GF 12', 'Simple past: unregelmäßige Verben', () => {
    const s = R(SALL), v = R(Virr), o = R(v.o);
    return { q: `${cap(sub(s))} ___ ${o} ${R(TPAST)}.`, hint: `(${v.b})`, ans: [v.past], wrong: uniq([v.b + 'ed', v.b, v.s, v.b.replace(/e$/, '') + 'ed']).filter(x => x !== v.past).slice(0, 3), rule: `Unregelmäßige Verben haben eine eigene Form, die du lernen musst: ${v.b} → ${v.past}.` };
  });
  add('pastNeg', 'Unit 4', 'GF 13', "Simple past: didn't", () => {
    const s = R(SALL), v = R(V), o = R(v.o), t = R(TPAST);
    if (Math.random() < .35) return { mode: 'transform', task: 'Verneine den Satz.', src: `${cap(sub(s))} ${v.past} ${o} ${t}.`, ans: [`${cap(sub(s))} didn't ${v.b} ${o} ${t}.`], rule: "didn't + Infinitiv: Sam didn't look happy (nicht: didn't looked)." };
    return { q: `${cap(sub(s))} ___ ${o} ${t}.`, hint: `(not ${v.b})`, ans: ["didn't " + v.b, 'did not ' + v.b], wrong: uniq(["didn't " + v.past, "doesn't " + v.b, 'not ' + v.past]), rule: "didn't + Infinitiv – für alle Personen, regelmäßig und unregelmäßig." };
  });
  add('pastQ', 'Unit 4', 'GF 14', 'Simple past: Fragen und Kurzantworten', () => {
    const s = R(SQ), v = R(V), o = R(v.o), t = R(TPAST), k = Math.random();
    if (k < .3) {
      const who = R(S3.filter(x => x[0] !== s[0] && !/^(he|she)$/.test(x[0])));
      return { mode: 'transform', task: `Frag nach der Person in Klammern: (${cap(who[0])}?)`, src: `${cap(sub(s))} ${v.past} ${o} ${t}.`, ans: [`Did ${who[0]} ${v.b} ${o} ${t}?`, `Did ${who[0]} ${v.b} ${o} ${t} too?`, `Did ${who[0]} ${v.b} ${o}?`], rule: 'Fragen mit did + Infinitiv: Did Sam look happy? (nicht: Did Sam looked …?)' };
    }
    if (k < .65) { const y = yesNo(), pr = ansPron(s); return { q: `Did ${sub(s)} ${v.b} ${o} ${t}? – ${y ? 'Yes' : 'No'}, ___.`, hint: '(Kurzantwort)', ans: y ? [`${pr} did`] : [`${pr} didn't`, `${pr} did not`], wrong: y ? [`${pr} ${v.past}`, `${pr} was`, `${pr} does`] : [`${pr} doesn't`, `${pr} wasn't`, `${pr} not`], rule: "Yes, I did. / No, he didn't." }; }
    return { q: `___ ${sub(s)} ${v.b} ${o} ${t}?`, hint: '(Frage)', ans: ['Did'], wrong: ['Do', 'Does', 'Was'], rule: 'Fragen im simple past bildest du mit did – für alle Personen gleich.' };
  });
  add('plural', 'Unit 4', 'GF 15', 'Plural der Nomen', () => {
    const w = R([['bag', 'bags'], ['box', 'boxes'], ['bus', 'buses'], ['sandwich', 'sandwiches'], ['address', 'addresses'], ['match', 'matches'], ['beach', 'beaches'], ['wish', 'wishes'], ['family', 'families'], ['story', 'stories'], ['butterfly', 'butterflies'], ['library', 'libraries'], ['trophy', 'trophies'], ['party', 'parties'], ['hobby', 'hobbies'], ['diary', 'diaries'], ['activity', 'activities'], ['toy', 'toys'], ['way', 'ways'], ['day', 'days'], ['monkey', 'monkeys'], ['shelf', 'shelves'], ['thief', 'thieves'], ['life', 'lives'], ['half', 'halves'], ['man', 'men'], ['woman', 'women'], ['child', 'children'], ['fish', 'fish'], ['watch', 'watches'], ['class', 'classes'], ['animal', 'animals'], ['house', 'houses'], ['page', 'pages']]);
    return { q: `one ${w[0]} – two ___`, hint: '(Plural)', ans: [w[1]], wrong: uniq([w[0] + 's', w[0] + 'es', w[0].replace(/y$/, 'ies'), w[0].replace(/fe?$/, 'ves')]).filter(x => x !== w[1] && x !== w[0]).slice(0, 3), rule: 'Singular + s. Nach Zischlaut -es (boxes). Konsonant + y → -ies (aber: day → days). f/fe → -ves. Unregelmäßig: children, men, women, fish.' };
  });

  // ---------- Unit 5 ----------
  add('prog', 'Unit 5', 'GF 16', 'Present progressive: am/is/are + -ing', () => {
    const s = R(SALL), v = R(Vprog), o = R(v.o), be = beP(s[1]), k = Math.random();
    if (k < .2) return { q: `${v.b} + ing → ___`, hint: '(-ing-Form)', ans: [v.ing], wrong: uniq([v.b + 'ing', v.b.replace(/e$/, '') + 'ing', v.b + v.b.slice(-1) + 'ing']).filter(x => x !== v.ing).slice(0, 3), rule: 'Infinitiv + ing. Stummes e fällt weg (arrive → arriving). Einzelner betonter Vokal: Konsonant verdoppeln (run → running, forget → forgetting).' };
    if (k < .4) { const n = beNeg(s[1]); return { q: `${cap(sub(s))} ___ ${o} ${R(TPROG)}.`, hint: `(not ${v.b})`, ans: n.map(x => x.replace(/^'m/, 'am') + ' ' + v.ing).concat(s[1] === '1' ? ["'m not " + v.ing] : []), wrong: uniq([`${s[1] === '3' ? "doesn't" : "don't"} ${v.b}`, `${be} not ${v.b}`, `not ${v.ing}`]), rule: "Verneint: I'm not … · he/she/it isn't … · you/we/they aren't … + -ing." }; }
    if (k < .6) { const s2 = R(SQ), y = yesNo(), pr = ansPron(s2), pp = ansP(s2); return { q: `${cap(beP(s2[1]))} ${sub(s2)} ${v.ing} ${o}? – ${y ? 'Yes' : 'No'}, ___.`, hint: '(Kurzantwort)', ans: y ? [`${pr} ${beP(pp)}`] : pp === '1' ? ["I'm not", 'I am not'] : [`${pr} ${beNeg(pp)[0]}`, `${pr} ${beNeg(pp)[1]}`], wrong: y ? [`${pr} do`, `${pr} ${v.ing}`, `${pr} does`] : [`${pr} don't`, `${pr} doesn't`, `${pr} not`], rule: 'Kurzantworten wie bei be: Yes, he is. / No, I\'m not.' }; }
    const intro = R(['Look! ', 'Listen! ', '']), t = intro ? '' : ' ' + R(TPROG);
    return { q: `${intro}${cap(sub(s))} ___ ${o}${t}.`, hint: `(${v.b})`, ans: [be + ' ' + v.ing], wrong: uniq([be + ' ' + v.b, vs(v, s[1]), v.ing, be + ' ' + v.b + 'ing']).filter(x => x !== be + ' ' + v.ing).slice(0, 3), rule: 'Present progressive: am/are/is + -ing-Form. Damit sagst du, was gerade passiert.' };
  });
  add('progVs', 'Unit 5', 'GF 16', 'Simple present oder present progressive?', () => {
    const s = R([...S3, ...SP]), v = R(Vprog), o = R(v.o), prog = yesNo();
    const be = beP(s[1]), sp = vs(v, s[1]), pr = be + ' ' + v.ing;
    const intro = R(['Look! ', 'Listen! ', 'Today ']), subj = intro === 'Today ' ? sub(s) : cap(sub(s));
    const q = prog ? `${intro}${subj} ___ ${o} ${R(TPROG)}.` : `${cap(sub(s))} ${R(['', 'usually ', 'often ', 'always '])}___ ${o} ${R(TPRES)}.`;
    return { q, hint: `(${v.b})`, ans: [prog ? pr : sp], wrong: [prog ? sp : pr, v.ing, be + ' ' + v.b].filter(x => x !== (prog ? pr : sp)), rule: 'Regelmäßig (every day, often, usually) → simple present. Gerade jetzt (now, at the moment, Look!) → present progressive.' };
  });
  add('order', 'Unit 5', 'GF 17', 'Wortstellung: S – V – O', () => {
    const k = Math.random();
    if (k < .4) {
      const s = R(S3), v = R(V), o = R(v.o), t = R(['every Saturday afternoon', 'at weekends', 'every morning', 'after school']);
      const f = s[1] === '3' ? v.s : v.b;
      return { mode: 'tiles', task: 'Bring die Wörter in die richtige Reihenfolge.', words: [cap(sub(s)), f, ...o.split(' '), t], ans: [`${cap(sub(s))} ${f} ${o} ${t}.`, `${cap(t)} ${sub(s)} ${f} ${o}.`], rule: 'S–V–O. Zeitangaben stehen am Ende oder am Anfang – nie zwischen Verb und Objekt.' };
    }
    if (k < .7) {
      const t = R([['Maya likes Plymouth because', 'she', 'likes', 'the sea'], ['I am happy because', 'my friends', 'are', 'here'], ['We stay inside because', 'it', 'is', 'cold'], ['Justin lives with his dad because', 'his dad', 'has', 'a job in Boston'], ['Jake is tired because', 'he', 'plays', 'football every day']]);
      return { mode: 'tiles', task: 'Ergänze den Nebensatz in der richtigen Reihenfolge.', pre: t[0], words: [t[1], t[2], ...t[3].split(' ')], ans: [`${t[0]} ${t[1]} ${t[2]} ${t[3]}.`], rule: 'Auch in Nebensätzen (because, when …) gilt S–V–O – anders als im Deutschen (… weil sie das Meer mag).' };
    }
    const t = R([['Justin', 'can', 'film', 'me and my sister'], ['You', 'can', 'call', 'me'], ['We', 'can', 'play', 'cards'], ['I', 'can', 'help', 'you']]);
    return { mode: 'tiles', task: 'Bring die Wörter in die richtige Reihenfolge.', words: [t[0], t[1], t[2], ...t[3].split(' ')], ans: [`${t[0]} ${t[1]} ${t[2]} ${t[3]}.`], rule: 'Das Objekt kann nicht zwischen can und Vollverb stehen: You can film me (nicht: You can me film).' };
  });

  return { T, shuffle, R, fill: (t, a) => t.q.replace('___', a) };
})();
