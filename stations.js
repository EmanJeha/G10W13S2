/* Station tasks for G10W13S2 – station rotation (A–D) and the "Think like an engineer" challenge (H).
   Levels: mild 🌱 (support) · spicy 🌶️ (core) · hot 🔥 (challenge). Edit the text here; keep the structure. */
window.GROUPS = [
  { id: 'red', name: 'Red', emoji: '🔴', color: '#e5484d' },
  { id: 'blue', name: 'Blue', emoji: '🔵', color: '#2563eb' },
  { id: 'green', name: 'Green', emoji: '🟢', color: '#1f9a43' },
  { id: 'yellow', name: 'Yellow', emoji: '🟡', color: '#e0a100' },
];
window.LEVELS = {
  mild: { name: 'Mild', emoji: '🌱', color: '#1f9a43', who: 'I want to build my confidence first.' },
  spicy: { name: 'Spicy', emoji: '🌶️', color: '#ee7a00', who: 'I understand the basics and want to practise.' },
  hot: { name: 'Hot', emoji: '🔥', color: '#d92d2d', who: 'I am ready to analyse and build code.' },
};
const STRUCT = ['list', 'tuple', 'set', 'dictionary', 'NumPy array'];
window.STATIONS = {
  A: {
    name: 'Dictionary Lab', icon: '🔑', color: '#e8337c', device: true,
    goal: 'Store and look up data with key-value pairs.',
    glossary: [['key', 'the label you look up, e.g. "Ali" (must be unique)'], ['value', 'the data stored for that key, e.g. "555-0101"'], ['d[key]', 'gets the value · KeyError if the key is missing'], ['d.get(key, default)', 'gets the value · returns the default if missing']],
    levels: {
      mild: [
        { type: 'code', q: '💻 <b>Code it:</b> add Omar with the number <code>555-0303</code> on the empty line, then press ▶ Run.', starter: ['phone = {"Ali": "555-0101", "Sara": "555-0202"}', '# add Omar here:', '', 'print(phone["Omar"])'], expect: '555-0303', hint: 'Use the pattern  dictionary[key] = value  →  phone["Omar"] = "555-0303"', why: 'd[key] = value adds a new key-value pair.', model: ['phone = {"Ali": "555-0101", "Sara": "555-0202"}', 'phone["Omar"] = "555-0303"', 'print(phone["Omar"])'] },
        { type: 'mc', code: ['phone = {"Ali": "555-0101", "Sara": "555-0202"}'], q: 'In this dictionary, <b>"Ali"</b> is a…', options: ['key', 'value', 'index', 'list'], answer: 0,
          hints: ['', 'The value is the data on the right of the colon. Which side is "Ali" on?', 'Dictionaries do not use number positions. Look at the colon.', 'Curly brackets with colons make a dictionary, not a list.'], why: 'The part before the colon is the <b>key</b>; the part after is the <b>value</b>.' },
        { type: 'mc', code: ['phone = {"Ali": "555-0101", "Sara": "555-0202"}', 'print(phone["Sara"])'], q: 'What is printed?', options: ['555-0202', 'Sara', '1', 'KeyError'], answer: 0,
          hints: ['', 'You asked with the key "Sara". The dictionary gives back its value.', 'Dictionaries are looked up by key, not by position.', '"Sara" is a key in the dictionary, so there is no error.'], why: 'phone["Sara"] gives the value stored for the key "Sara".' },
        { type: 'mc', q: 'Which line <b>adds</b> Omar’s number to <code>phone</code>?', options: ['phone["Omar"] = "555-0303"', 'phone.add("Omar")', 'phone[2] = "Omar"', 'phone = "Omar"'], answer: 0,
          hints: ['', 'add() is for sets. Dictionaries use d[key] = value.', 'This would make a key 2 with the value "Omar" – not Omar’s number.', 'This replaces the whole dictionary with a string!'], why: 'd[key] = value adds a new pair (or updates an existing key).' },
        { type: 'mc', q: 'In a dictionary, the <b>keys</b> must be…', options: ['unique', 'numbers', 'sorted A–Z', 'all the same'], answer: 0,
          hints: ['', 'Keys can be text too, like "Ali".', 'Python does not need the keys in order.', 'If two keys were the same, Python would not know which value you want.'], why: 'Each key appears once, so every lookup has one clear answer. Values may repeat.' },
        { type: 'mc', code: ['phone = {"Ali": "555-0101", "Sara": "555-0202"}', 'phone["Omar"] = "555-0303"', 'print(len(phone))'], q: 'What is printed?', options: ['3', '2', '6', '1'], answer: 0,
          hints: ['', 'Count again: one pair was added.', 'len() counts pairs, not keys + values separately.', 'len() counts every key-value pair.'], why: 'There are 3 key-value pairs now.' },
      ],
      spicy: [
        { type: 'code', q: '💻 <b>Code it:</b> fill in the two empty lines, then press ▶ Run.', starter: ['stock = {"pen": 5, "book": 2}', '# 1) change the pen stock to 7', '', 'print(stock["pen"])', '# 2) print the ruler stock using get() with the default 0', ''], expect: '7\n0', hint: 'Line 1: stock["pen"] = 7 · Line 2: print(stock.get("ruler", 0))', why: 'Assigning updates a value; get() returns the default for a missing key.', model: ['stock = {"pen": 5, "book": 2}', 'stock["pen"] = 7', 'print(stock["pen"])', 'print(stock.get("ruler", 0))'] },
        { type: 'mc', code: ['stock = {"pen": 5, "book": 2}', 'stock["pen"] = 7', 'print(stock["pen"])'], q: 'Predict the output.', options: ['7', '5', '12', 'KeyError'], answer: 0,
          hints: ['', 'Line 2 changed the value of "pen".', 'Assigning replaces the value; it does not add.', '"pen" exists, so there is no error.'], why: 'Assigning to an existing key <b>updates</b> its value.' },
        { type: 'mc', code: ['stock = {"pen": 7, "book": 2}', 'print(stock.get("ruler", 0))'], q: 'Predict the output.', options: ['0', 'KeyError', 'None', 'ruler'], answer: 0,
          hints: ['', 'get() never raises a KeyError.', 'None is returned only when no default is given.', 'get() returns a value, not the key.'], why: 'The key is missing, so get() returns the default: 0.' },
        { type: 'mc', code: ['stock = {"pen": 7, "book": 2}', 'print(stock["ruler"])'], q: 'Predict the output.', options: ['KeyError', '0', 'None', 'ruler'], answer: 0,
          hints: ['', 'There is no default with square brackets.', 'Square brackets do not return None.', 'Python looks up the key "ruler" – it is not there.'], why: 'Square brackets with a missing key raise a <b>KeyError</b>.' },
        { type: 'mc', code: ['stock = {"pen": 7, "book": 2}', 'stock["book"] += 3', 'print(stock)'], q: 'Predict the output.', options: ["{'pen': 7, 'book': 5}", "{'pen': 7, 'book': 3}", "{'pen': 10, 'book': 2}", 'KeyError'], answer: 0,
          hints: ['', '+= 3 adds 3 to the old value 2.', 'Only the "book" value changes.', '"book" exists, so += works.'], why: '"book" was 2, plus 3 = 5.' },
        { type: 'line', q: 'This program <b>crashes</b> when a student is not in the dictionary. Tap the line that should be changed to use <code>get()</code>.', code: ['grades = {"Yusuf": 91, "Saad": 84}', 'name = input("Student: ")', 'print("Grade:", grades[name])', 'print("Done")'], answer: 2,
          hint: 'Which line looks up the name? Square brackets crash when the key is missing.', why: 'Use <code>grades.get(name, "No grade")</code> so a missing name prints a message instead of a KeyError.' },
      ],
      hot: [
        { type: 'code', q: '💻 <b>Code it from scratch:</b> count the votes in a dictionary called <code>count</code>, then <code>print(count)</code>.', starter: ['votes = ["red", "blue", "red", "green", "red"]', '', ''], expect: "{'red': 3, 'blue': 1, 'green': 1}", hint: 'count = {} · for v in votes: · count[v] = count.get(v, 0) + 1 · print(count)', why: 'You built a real counting program with a dictionary!', model: ['votes = ["red", "blue", "red", "green", "red"]', 'count = {}', 'for v in votes:', '    count[v] = count.get(v, 0) + 1', 'print(count)'] },
        { type: 'parsons', q: 'Build a <b>vote counter</b>. Tap the lines in the right order (one line is a trap – leave it out).', lines: ['votes = ["red", "blue", "red", "green", "red"]', 'count = {}', 'for v in votes:', '    count[v] = count.get(v, 0) + 1', 'print(count)'], extra: ['    count[v] = count[v] + 1'],
          hint: 'Start with the data, then an empty dictionary, then the loop. The first time a colour appears it is not a key yet.', why: 'count.get(v, 0) gives 0 the first time a colour is seen, so no KeyError.' },
        { type: 'mc', code: ['votes = ["red", "blue", "red", "green", "red"]', 'count = {}', 'for v in votes:', '    count[v] = count.get(v, 0) + 1', 'print(count)'], q: 'What is printed?', options: ["{'red': 3, 'blue': 1, 'green': 1}", "{'red': 1, 'blue': 1, 'green': 1}", "['red', 'blue', 'green']", '5'], answer: 0,
          hints: ['', 'Each time a colour appears, its count goes up by 1.', 'The program builds a dictionary, not a list.', 'The program counts each colour separately.'], why: 'red appears 3 times, blue and green once.' },
        { type: 'mc', q: '<b>Analyse:</b> why does the vote counter use <code>count.get(v, 0)</code> and not <code>count[v]</code>?', options: ['the first time a colour appears it is not a key yet, so [ ] would crash', 'get() sorts the dictionary', 'get() is just shorter to type', 'square brackets are not allowed in loops'], answer: 0,
          hints: ['', 'get() does not sort anything.', 'Both are short – think about what happens with a NEW colour.', 'Square brackets work in loops – but what if the key is missing?'], why: 'get() with a default handles missing keys safely.' },
        { type: 'mc', q: '<b>Evaluate:</b> a school keeps 1,000 students as a list of (ID, name) tuples and loops through it to find one ID. What do you recommend?', options: ['a dictionary with the ID as the key – one-step lookup', 'a set of names', 'keep the list but print it', 'a NumPy array of names'], answer: 0,
          hints: ['', 'A set cannot store the name for each ID.', 'Printing does not make searching faster.', 'NumPy is for maths on numbers, not names.'], why: 'A dictionary finds the student directly by ID instead of checking up to 1,000 items.' },
      ],
    },
  },
  B: {
    name: 'NumPy Lab', icon: '📊', color: '#7432e0', device: true,
    goal: 'Use NumPy arrays for fast statistics on numbers.',
    glossary: [['mean', 'add all values ÷ how many'], ['median', 'the middle value after sorting (even count: average of the two middle values)'], ['max / min', 'largest / smallest value'], ['np.array', 'holds ONE data type – fast maths']],
    levels: {
      mild: [
        { type: 'code', q: '💻 <b>Code it:</b> print the mean temperature on the empty line, then press ▶ Run.', starter: ['import numpy as np', 'temps = np.array([22, 25, 24, 28, 26])', '# print the mean:', ''], expect: '25.0', hint: 'print(np.mean(temps))', why: 'np.mean adds the values and divides by how many there are.', model: ['import numpy as np', 'temps = np.array([22, 25, 24, 28, 26])', 'print(np.mean(temps))'] },
        { type: 'num', code: ['temps = np.array([22, 25, 24, 28, 26])'], q: 'Work out the <b>mean</b> (average) of the temperatures.', answer: 25, tol: 0.01, hint: 'Add them: 22 + 25 + 24 + 28 + 26 = 125. Now divide by how many there are.', why: '125 ÷ 5 = 25. This is what np.mean(temps) does.' },
        { type: 'num', code: ['temps = np.array([22, 25, 24, 28, 26])'], q: 'What does <code>np.max(temps)</code> give?', answer: 28, tol: 0, hint: 'max = the largest value.', why: '28 is the largest.' },
        { type: 'num', code: ['temps = np.array([22, 25, 24, 28, 26])'], q: 'What does <code>np.min(temps)</code> give?', answer: 22, tol: 0, hint: 'min = the smallest value.', why: '22 is the smallest.' },
        { type: 'mc', q: 'Which line creates a NumPy array?', options: ['temps = np.array([22, 25, 24])', 'temps = np.list([22, 25, 24])', 'temps = np(22, 25, 24)', 'temps = array[22, 25, 24]'], answer: 0,
          hints: ['', 'NumPy has no list() function – look for "array".', 'np is the module; you call a function inside it.', 'Use np.array( … ) with round brackets and a list inside.'], why: 'np.array([...]) turns a list into a NumPy array.' },
        { type: 'mc', q: '<code>np.mean(temps)</code> finds the…', options: ['average', 'largest value', 'middle value', 'number of items'], answer: 0,
          hints: ['', 'That is np.max().', 'That is np.median().', 'That is len().'], why: 'mean = average.' },
      ],
      spicy: [
        { type: 'code', q: '💻 <b>Code it:</b> print the median, then the range (max − min).', starter: ['import numpy as np', 'marks = np.array([70, 85, 90, 65, 80])', '# 1) print the median', '', '# 2) print the range', ''], expect: '80.0\n25', hint: 'print(np.median(marks)) · print(np.max(marks) - np.min(marks))', why: 'NumPy does the statistics in one line each.', model: ['import numpy as np', 'marks = np.array([70, 85, 90, 65, 80])', 'print(np.median(marks))', 'print(np.max(marks) - np.min(marks))'] },
        { type: 'num', code: ['marks = np.array([70, 85, 90, 65, 80])', 'print(np.mean(marks))'], q: 'Predict the number printed.', answer: 78, tol: 0.01, hint: '70 + 85 + 90 + 65 + 80 = 390.', why: '390 ÷ 5 = 78.0' },
        { type: 'num', code: ['marks = np.array([70, 85, 90, 65, 80])', 'print(np.median(marks))'], q: 'Predict the number printed.', answer: 80, tol: 0.01, hint: 'Sort first: 65, 70, 80, 85, 90. Which is in the middle?', why: 'Sorted, the middle value is 80.' },
        { type: 'num', code: ['marks = np.array([70, 85, 90, 65, 80])', 'print(np.max(marks) - np.min(marks))'], q: 'Predict the number printed (this is called the <b>range</b>).', answer: 25, tol: 0, hint: 'Largest − smallest.', why: '90 − 65 = 25.' },
        { type: 'num', code: ['print(np.median(np.array([4, 10, 2, 8])))'], q: 'Predict the number printed. Careful: 4 values!', answer: 6, tol: 0.01, hint: 'Sorted: 2, 4, 8, 10. With an even count, take the average of the two middle values.', why: '(4 + 8) ÷ 2 = 6.0' },
        { type: 'mc', code: ['a = np.array([1, 2, "3"])', 'print(a)'], q: 'What happens?', options: ["every item becomes a string: ['1' '2' '3']", 'a TypeError', '[1 2 3] as numbers', '6'], answer: 0,
          hints: ['', 'NumPy does not crash here – it converts.', 'One item is text, and an array holds only ONE type.', 'print shows the array, it does not add.'], why: 'A NumPy array holds one data type, so NumPy turns everything into strings.' },
      ],
      hot: [
        { type: 'code', q: '💻 <b>Code it:</b> print exactly <code>Average: 24.70</code> then <code>Highest: 28.2</code>.', starter: ['import numpy as np', 'temps = np.array([22.6, 24.1, 23.9, 28.2])', '', ''], expect: 'Average: 24.70\nHighest: 28.2', hint: 'print("Average: {:.2f}".format(np.mean(temps))) · print("Highest:", np.max(temps))', why: '{:.2f} rounds to 2 decimal places.', model: ['import numpy as np', 'temps = np.array([22.6, 24.1, 23.9, 28.2])', 'print("Average: {:.2f}".format(np.mean(temps)))', 'print("Highest:", np.max(temps))'] },
        { type: 'parsons', q: 'Build a <b>weather report</b> that prints the average to 2 decimal places. Tap the lines in order (one line is a trap).', lines: ['import numpy as np', 'temps = np.array([22.6, 24.1, 23.9, 28.2])', 'avg = np.mean(temps)', 'print("Average: {:.2f}".format(avg))'], extra: ['avg = sum(temps) / len(temps.mean)'],
          hint: 'Import first, then the data, then the calculation, then print.', why: 'Import → create the array → calculate → print.' },
        { type: 'num', code: ['temps = np.array([22.6, 24.1, 23.9, 28.2])', 'print("Average: {:.2f}".format(np.mean(temps)))'], q: 'Predict the average printed.', answer: 24.7, tol: 0.001, hint: '22.6 + 24.1 + 23.9 + 28.2 = 98.8', why: '98.8 ÷ 4 = 24.70' },
        { type: 'mc', code: ['scores = np.array([70, 85, 90])', 'print(scores + 5)'], q: '<b>Analyse:</b> what is printed?', options: ['[75 90 95]', '[70 85 90 5]', 'TypeError', '250'], answer: 0,
          hints: ['', 'That is what a LIST does with append – NumPy works differently.', 'NumPy can add a number to every item.', 'It does not add the items together.'], why: 'NumPy adds 5 to <b>every</b> item at once (vectorised maths). A list cannot do this.' },
        { type: 'mc', q: '<b>Evaluate:</b> a teacher has the marks of 900 students and needs the average many times a day. Best choice and why?', options: ['NumPy array – one data type, less memory, fast maths', 'list – it can mix names and marks', 'set – no duplicate marks', 'tuple – marks never change'], answer: 0,
          hints: ['', 'Mixing types is not needed here, and lists are slower for maths.', 'Two students CAN have the same mark – a set would lose them!', 'Marks may need updating, and tuples are not built for maths.'], why: 'NumPy is built for fast statistics on many numbers.' },
      ],
    },
  },
  C: {
    name: 'Card Sort', icon: '🧩', color: '#0a9e7f', device: true, paper: true,
    goal: 'Choose the right data structure for real situations.',
    glossary: [['list [ ]', 'ordered · changeable · duplicates allowed'], ['tuple ( )', 'ordered · cannot change (immutable)'], ['set { }', 'no order · no duplicates · fast “is it there?”'], ['dictionary {k: v}', 'key → value · fast lookup by key'], ['NumPy array', 'numbers of one type · fast maths']],
    levels: {
      mild: [{ type: 'sort', q: 'Sort the <b>paper cards 1–6</b> onto the mats with your partner. Then enter your answers here to check.', keys: STRUCT, cards: [
        ['1', 'A supermarket finds a customer’s name and phone by customer ID.', 3],
        ['2', 'A year of daily temperatures to find the average.', 4],
        ['3', 'The school’s GPS coordinates – must never change.', 1],
        ['4', 'Students signed up for a trip – nobody twice.', 2],
        ['5', 'A playlist in order – you add and remove songs.', 0],
        ['6', 'The days of the week.', 1]] }],
      spicy: [{ type: 'sort', q: 'Sort <b>all 8 paper cards</b>. Then enter your answers here to check.', keys: STRUCT, cards: [
        ['1', 'A supermarket finds a customer’s name and phone by customer ID.', 3],
        ['2', 'A year of daily temperatures to find the average.', 4],
        ['3', 'The school’s GPS coordinates – must never change.', 1],
        ['4', 'Students signed up for a trip – nobody twice.', 2],
        ['5', 'A playlist in order – you add and remove songs.', 0],
        ['6', 'The days of the week.', 1],
        ['7', 'An English app: word → meaning.', 3],
        ['8', 'Usernames already taken – check fast if a new one is free.', 2]] }],
      hot: [{ type: 'sort', q: 'Sort <b>all 9 cards</b> (including the ⭐ card). Then check here.', keys: STRUCT, cards: [
        ['1', 'A supermarket finds a customer’s name and phone by customer ID.', 3],
        ['2', 'A year of daily temperatures to find the average.', 4],
        ['3', 'The school’s GPS coordinates – must never change.', 1],
        ['4', 'Students signed up for a trip – nobody twice.', 2],
        ['5', 'A playlist in order – you add and remove songs.', 0],
        ['6', 'The days of the week.', 1],
        ['7', 'An English app: word → meaning.', 3],
        ['8', 'Usernames already taken – check fast if a new one is free.', 2],
        ['⭐9', 'Test scores of 30 students – find the mean and the highest.', 4]] },
        { type: 'mc', q: '<b>Analyse:</b> card 9 could also be a list. Why is a NumPy array the <b>better</b> choice?', options: ['np.mean and np.max are fast and the array uses less memory', 'a list cannot hold numbers', 'NumPy removes duplicate scores', 'NumPy arrays cannot be changed'], answer: 0,
          hints: ['', 'Lists can hold numbers – think about speed and memory.', 'NumPy keeps duplicates – two students can get the same score.', 'NumPy arrays CAN be changed.'], why: 'One data type → compact memory and fast built-in statistics.' },
        { type: 'mc', q: '<b>Evaluate:</b> Saad says “a set is best for card 5, the playlist”. Is he right?', options: ['No – a set has no order and removes repeated songs', 'Yes – sets are always fastest', 'Yes – sets keep the order', 'No – sets cannot hold text'], answer: 0,
          hints: ['', 'Fast is not enough: does a playlist need order?', 'Sets are unordered.', 'Sets can hold text.'], why: 'A playlist needs order (and may repeat a song) → list.' },
      ],
    },
  },
  D: {
    name: 'Teacher Table: Library Challenge', icon: '📚', color: '#2563eb', device: true,
    goal: 'Solve a real problem with your teacher and justify your choice.',
    glossary: [['ISBN', 'a unique number for every book'], ['x in s', 'True if x is in the set s'], ['s.add(x)', 'puts x into the set'], ['hash table', 'how sets and dictionaries find items in about one step']],
    levels: {
      mild: [
        { type: 'mc', q: 'A library only needs to check <b>fast</b> if an ISBN is in its collection (yes or no). Best structure?', options: ['set', 'list', 'tuple', 'NumPy array'], answer: 0,
          hints: ['', 'A list checks the books one by one – slow for many books.', 'A tuple cannot change: no new books could be added.', 'NumPy is for maths, not yes/no checks.'], why: 'Sets check membership in about one step.' },
        { type: 'mc', code: ['isbns = {"978-1", "978-2"}', 'print("978-1" in isbns)'], q: 'What is printed?', options: ['True', 'False', '978-1', 'Error'], answer: 0,
          hints: ['', '"978-1" IS in the set.', '"in" gives True or False.', '"in" works with sets.'], why: '"in" checks membership and gives True.' },
        { type: 'mc', q: 'Which line adds a new book to the set <code>isbns</code>?', options: ['isbns.add("978-3")', 'isbns.append("978-3")', 'isbns["978-3"]', 'isbns = "978-3"'], answer: 0,
          hints: ['', 'append() belongs to lists.', 'Sets have no keys or positions.', 'This replaces the whole set.'], why: 'Sets use add().' },
      ],
      spicy: [
        { type: 'mc', q: 'Now the library also needs the <b>title and copies left</b> for each ISBN. Best structure?', options: ['dictionary with ISBN keys', 'set', 'tuple', 'NumPy array'], answer: 0,
          hints: ['', 'A set stores ISBNs only, not details.', 'The copies change – tuples cannot.', 'Titles are text, not numbers for maths.'], why: 'Key = ISBN, value = (title, copies).' },
        { type: 'mc', code: ['books = {"978-1": ("Python Basics", 3)}', 'books["978-1"] = ("Python Basics", 2)', 'print(books["978-1"][1])'], q: 'A book was borrowed. What is printed?', options: ['2', '3', 'Python Basics', 'KeyError'], answer: 0,
          hints: ['', 'Line 2 replaced the value.', '[1] is the second item of the tuple.', '"978-1" is a key.'], why: 'The value was updated to ("Python Basics", 2); item [1] is 2.' },
        { type: 'mc', q: 'Why is a <b>list</b> slow for checking one ISBN among 1,000,000?', options: ['it may check the items one by one', 'lists cannot hold text', 'lists cannot change', 'lists remove duplicates'], answer: 0,
          hints: ['', 'Lists can hold text.', 'Lists CAN change.', 'Lists keep duplicates.'], why: 'Linear search: up to 1,000,000 checks. A set needs about one.' },
      ],
      hot: [
        { type: 'parsons', q: 'Build the library check program. Tap the lines in order (one line is a trap).', lines: ['isbns = {"978-1", "978-2"}', 'isbns.add("978-3")', 'code = input("ISBN: ")', 'if code in isbns:', '    print("Available")', 'else:', '    print("Not in the library")'], extra: ['isbns.append("978-3")'],
          hint: 'Create the set, add the new book, ask for the ISBN, then decide with if / else.', why: 'Sets use add(); "in" gives a fast yes/no.' },
        { type: 'mc', q: '<b>Evaluate:</b> Faisal says “use a tuple for the ISBNs because tuples are fast”. What is the problem?', options: ['the library could never add or remove books – tuples are immutable', 'tuples cannot hold text', 'tuples are unordered', 'nothing – he is right'], answer: 0,
          hints: ['', 'Tuples can hold text.', 'Tuples ARE ordered.', 'Think: the collection must change.'], why: 'A growing collection needs a mutable structure: a set or a dictionary.' },
        { type: 'mc', q: '<b>Create:</b> the library wants the ISBN check AND the copies left. Which design is best?', options: ['one dictionary: ISBN → copies (use "in" on the keys)', 'a set and a separate list in the same order', 'a NumPy array of ISBNs', 'a tuple of tuples'], answer: 0,
          hints: ['', 'Two structures kept in the same order easily get out of sync.', 'ISBNs are text, and NumPy is for maths.', 'The copies must change.'], why: '"code in books" checks the keys fast, and books[code] gives the copies.' },
      ],
    },
  },
};
/* Jigsaw expert cards (digital copy), exit ticket, and the route that sends each student to the right place */
window.EXPERTS = [
  { id: 'list', name: 'List', icon: '📋', br: '[ ]', color: '#2563eb', facts: ['Ordered – items keep their position.', 'Mutable – add, remove and change items.', 'Indexable – songs[0] is the first item.', 'Duplicates allowed.'], use: 'A playlist, a to-do list.', code: ['songs = ["A", "B"]', 'songs.append("C")', 'print(songs[0])'] },
  { id: 'tuple', name: 'Tuple', icon: '📌', br: '( )', color: '#ee7a00', facts: ['Ordered.', 'Immutable – it can NEVER change after it is made.', 'Indexable – gps[0].', 'Duplicates allowed.'], use: 'GPS coordinates, days of the week.', code: ['gps = (24.71, 46.67)', 'print(gps[0])'] },
  { id: 'set', name: 'Set', icon: '🧺', br: '{ }', color: '#0a9e7f', facts: ['Unordered – no positions, NOT indexable.', 'Mutable – add() and remove().', 'NO duplicates – repeats are removed.', 'Very fast “is it there?” check with in.'], use: 'Usernames already taken, ISBNs in a library.', code: ['ids = {"101", "102", "101"}', 'print(ids)', 'print("101" in ids)'] },
  { id: 'dict', name: 'Dictionary', icon: '🔑', br: '{key: value}', color: '#e8337c', facts: ['Stores key → value pairs.', 'Mutable – add or change pairs.', 'Indexed by KEY, not by position.', 'Keys unique; values can repeat.', 'get(key, default) avoids a KeyError.'], use: 'Customer ID → name and phone.', code: ['phone = {"Ali": "555-0101"}', 'print(phone["Ali"])', 'print(phone.get("Omar", "Not found"))'] },
  { id: 'np', name: 'NumPy array', icon: '📊', br: 'np.array([ ])', color: '#7432e0', facts: ['Ordered and indexable.', 'Mutable – values can change.', 'ONE data type only → less memory.', 'Fast maths: np.mean, np.median, np.max, np.min.', 'Duplicates allowed.'], use: 'Temperatures, test scores.', code: ['import numpy as np', 't = np.array([22, 25, 24])', 'print(np.mean(t))'] },
];
window.EXIT = [
  { type: 'mc', q: 'A dictionary stores data as…', options: ['key-value pairs', 'numbers only', 'a fixed tuple'], answer: 0, hints: ['', 'Dictionaries can store text too.', 'Dictionaries can change.'], why: 'key → value.' },
  { type: 'mc', code: ['shop = {"101": 5}', 'print(shop.get("999", "Not found"))'], q: 'What is printed?', options: ['Not found', 'KeyError', 'None'], answer: 0, hints: ['', 'get() never raises a KeyError.', 'A default was given.'], why: 'get() returns the default.' },
  { type: 'mc', q: '<code>np.median(np.array([3, 9, 5]))</code> gives…', options: ['5.0', '5.67', '9'], answer: 0, hints: ['', 'That is the mean.', 'Sort first: 3, 5, 9.'], why: 'The middle value is 5.' },
  { type: 'mc', q: 'Usernames that must never repeat, checked fast. Best choice?', options: ['set', 'tuple', 'list'], answer: 0, hints: ['', 'New users must be added.', 'Lists allow duplicates and are slow to search.'], why: 'No duplicates + fast membership.' },
  { type: 'mc', q: '<b>Evaluate:</b> Omar keeps 10,000 temperatures in a dictionary to find the average. Better choice?', options: ['NumPy array – fast maths on one type', 'set – removes duplicates', 'tuple – cannot change'], answer: 0, hints: ['', 'A set would lose repeated temperatures!', 'Fixed data does not make maths faster.'], why: 'NumPy is built for fast statistics.' },
];
/* Which activity goes with each board screen. group = 'red' | 'blue' | ..., round = 0..3 */
window.ROUTE = function (screen, round, group) {
  const gi = Math.max(0, window.GROUPS.findIndex((g) => g.id === group));
  const map = { title: 'game', plan: 'game', warmgame: 'game', warm: 'game', objectives: 'watch', dict: 'watch', dictcheck: 'watch', numpy: 'watch', npcheck: 'watch', jigsaw: 'J', table: 'J', stations: 'ST', rotation: 'ST', hot: 'H', ticket: 'X', recall: 'done' };
  const a = map[screen] || 'watch';
  if (a === 'ST') { const k = ['A', 'B', 'C', 'D'][(gi + (round || 0)) % 4]; return { code: k, url: 'station.html?s=' + k, label: "Station " + k + " · " + window.STATIONS[k].name, icon: window.STATIONS[k].icon, color: window.STATIONS[k].color }; }
  if (a === 'game') return { code: 'game', url: 'index.html?game=warmup', label: 'Do Now game: Find It Fast!', icon: '⚡', color: '#ee7a00' };
  if (a === 'J') return { code: 'J', url: 'station.html?s=J', label: 'Team Jigsaw: your expert card', icon: '🤝', color: '#e8337c' };
  if (a === 'H') return { code: 'H', url: 'station.html?s=H', label: 'Think like an engineer', icon: '🧠', color: '#0a9e7f' };
  if (a === 'X') return { code: 'X', url: 'station.html?s=X', label: 'Exit ticket', icon: '🎟️', color: '#1f9a43' };
  if (a === 'done') return { code: 'done', url: 'station.html?s=P', label: 'Well done! Free coding lab', icon: '🎉', color: '#7432e0' };
  return { code: 'watch', url: 'station.html?s=P', label: 'Look at the board · try the code in the coding lab', icon: '👀', color: '#14183a' };
};
/* H = Think like an engineer (higher-order thinking, end of the lesson) */
window.HOT = {
  evaluate: {
    title: 'Evaluate: who chose better?',
    story: 'The school canteen app must show the <b>price</b> when a product code is scanned. There are 400 products.',
    sara: ['products = [("C01", 3.5), ("C02", 2.0), ...]', 'for code, price in products:', '    if code == scanned:', '        print(price)'],
    ali: ['products = {"C01": 3.5, "C02": 2.0, ...}', 'print(products.get(scanned, "Unknown"))'],
    starters: { mild: ['I think ___ chose better because…', 'Sara’s program is slower because it…', 'Ali’s program uses get() so…'], spicy: ['___ chose better because (1)… and (2)…', 'With 400 products, Sara’s loop…', 'If the code is missing, Ali’s program…'], hot: ['___ chose better because… However, Sara’s list would be better if…', 'The trade-off is…', 'With 40,000 products the difference would…'] },
    model: 'Ali chose better: (1) the dictionary finds the price in about one step, but Sara’s loop may check all 400 products; (2) get() prints "Unknown" instead of crashing when a code is missing; (3) his code is shorter and easier to read. Sara’s list is fine when the order matters or the data is tiny.',
  },
  create: {
    title: 'Create: design the data for the Sports Day app',
    needs: [
      ['Find a student’s house team by student ID', 3, 'house = {"1045": "Falcons"}'],
      ['All 100 m race times, to find the fastest and the average', 4, 'times = np.array([13.2, 12.8, 14.1])'],
      ['The stadium’s GPS location – must never change', 1, 'stadium = (24.71, 46.67)'],
      ['Who has registered – nobody can register twice', 2, 'registered = {"1045", "1046"}'],
    ],
    model: 'ID → house: dictionary (fast lookup by a unique key) · race times: NumPy array (fast mean / min) · GPS: tuple (fixed) · registered: set (no duplicates, fast check).',
  },
};
