/* Questions for both games. Edit text here; keep the structure. */
window.SITE_INFO = {
 "badge": "Grade 10 · Unit 4 · Week 13 · Session 2",
 "titleText": "Dictionaries and NumPy Games",
 "warmup": {
  "label": "Warm-up",
  "sub": "Guess today’s topic"
 },
 "wrapup": {
  "label": "Wrap-up",
  "sub": "Prove you got it"
 },
 "titleHTML": "<span class=\"c1\">D</span><span class=\"c2\">i</span><span class=\"c3\">c</span><span class=\"c4\">t</span><span class=\"c5\">i</span><span class=\"c1\">o</span><span class=\"c2\">n</span><span class=\"c3\">a</span><span class=\"c4\">r</span><span class=\"c5\">i</span><span class=\"c1\">e</span><span class=\"c2\">s</span> <span class=\"c3\">a</span><span class=\"c4\">n</span><span class=\"c5\">d</span> <span class=\"c1\">N</span><span class=\"c2\">u</span><span class=\"c3\">m</span><span class=\"c4\">P</span><span class=\"c5\">y</span> <span class=\"c1\">G</span><span class=\"c2\">a</span><span class=\"c3\">m</span><span class=\"c4\">e</span><span class=\"c5\">s</span>"
};
window.GAMES = {
 "warmup": {
  "badge": "Grade 10 · Unit 4 · Session 2 · Warm-up",
  "name": "Find It Fast!",
  "intro": "Phone contacts, lockers and last session’s structures hide today’s mystery idea. Every correct answer flips a letter. Crack it early for +200!",
  "rules": [
   "Play with your partner on one device",
   "Faster correct answers earn bonus points",
   "Each correct answer flips 1 letter",
   "Guess the mystery early: +200",
   "Your score appears live on the smart board"
  ],
  "seconds": 40,
  "points": 100,
  "floaters": [
   "{ }",
   "[ ]",
   "( )",
   "🔑",
   "📱",
   "🗄️",
   "key",
   "value"
  ],
  "mystery": {
   "label": "Today’s mystery idea",
   "phrase": "KEY VALUE",
   "order": [
    6,
    0,
    4,
    2,
    8,
    1,
    7,
    5
   ],
   "perCorrect": 1,
   "bonus": 200,
   "accept": [
    "key value",
    "key-value",
    "key value pairs",
    "key-value pairs",
    "key value pair",
    "dictionary",
    "dictionaries",
    "key: value"
   ],
   "finalQ": "Put all the clues together. A dictionary stores data as…",
   "finalOptions": [
    "Key-value pairs",
    "Numbers only",
    "Sorted lists",
    "Single letters"
   ],
   "finalAnswer": 0,
   "finalWhy": "A dictionary maps each unique key to a value."
  },
  "topic": "Dictionaries and NumPy arrays",
  "questions": [
   {
    "type": "mc",
    "ctx": "Phone",
    "skill": "Connect",
    "q": "In your phone contacts, you type a <b>name</b> to find a <b>number</b>. The name works like a…",
    "options": [
     "key",
     "loop",
     "list index",
     "sum"
    ],
    "answer": 0,
    "why": "You look up the value (number) with the key (name)."
   },
   {
    "type": "mc",
    "ctx": "Lockers",
    "skill": "Connect",
    "q": "Each school locker has its own <b>unique number</b>. Why must it be unique?",
    "options": [
     "so each number opens exactly one locker",
     "so lockers can be sorted",
     "to save paint",
     "it does not matter"
    ],
    "answer": 0,
    "why": "Unique keys = one clear match."
   },
   {
    "type": "mc",
    "ctx": "Recall",
    "skill": "Remember",
    "q": "Which structure is <b>immutable</b>?",
    "options": [
     "list",
     "tuple",
     "set",
     "none"
    ],
    "answer": 1,
    "why": "Tuples cannot be changed."
   },
   {
    "type": "mc",
    "ctx": "Recall",
    "skill": "Remember",
    "q": "Which structure removes <b>duplicates</b> automatically?",
    "options": [
     "list",
     "tuple",
     "set",
     "string"
    ],
    "answer": 2,
    "why": "Sets keep distinct elements only."
   },
   {
    "type": "mc",
    "ctx": "Recall",
    "skill": "Understand",
    "q": "Which brackets make a <b>list</b>?",
    "options": [
     "[ ]",
     "( )",
     "{ }",
     "< >"
    ],
    "answer": 0,
    "why": "Square brackets = list."
   },
   {
    "type": "mc",
    "ctx": "Python",
    "skill": "Understand",
    "q": "<code>{\"101\": \"Yusuf\"}</code> uses curly brackets and a colon. It is a…",
    "options": [
     "dictionary",
     "list",
     "tuple",
     "string"
    ],
    "answer": 0,
    "why": "key: value inside { } = dictionary."
   },
   {
    "type": "mc",
    "ctx": "Maths",
    "skill": "Remember",
    "q": "The <b>mean</b> of 2, 4 and 6 is…",
    "options": [
     "4",
     "6",
     "12",
     "2"
    ],
    "answer": 0,
    "why": "(2 + 4 + 6) ÷ 3 = 4."
   },
   {
    "type": "mc",
    "ctx": "Maths",
    "skill": "Remember",
    "q": "The <b>maximum</b> of 22.6, 28.2 and 25.8 is…",
    "options": [
     "28.2",
     "22.6",
     "25.8",
     "76.6"
    ],
    "answer": 0,
    "why": "The largest value."
   }
  ],
  "endHTML": "<div class=\"reveal\"><span class=\"pill\">Today’s idea</span><div class=\"big\" style=\"font:800 84px/1 'Baloo 2';margin:16px 0\">Key → value</div><p class=\"lede\">Dictionaries find a value fast using a unique key. NumPy arrays do fast maths on numbers.</p></div>",
  "titleHTML": "<span class=\"c1\">F</span><span class=\"c2\">i</span><span class=\"c3\">n</span><span class=\"c4\">d</span> <span class=\"c5\">I</span><span class=\"c1\">t</span> <span class=\"c2\">F</span><span class=\"c3\">a</span><span class=\"c4\">s</span><span class=\"c5\">t</span><span class=\"c1\">!</span>"
 },
 "wrapup": {
  "badge": "Grade 10 · Unit 4 · Session 2 · Wrap-up",
  "name": "Pick the Right Tool",
  "intro": "Eight challenges on today’s lesson: dictionaries, get(), NumPy statistics and choosing the best data structure.",
  "rules": [
   "Play with your partner on one device",
   "Faster correct answers earn bonus points",
   "Think: speed, memory, mutability",
   "Read the code carefully",
   "Your score appears live on the smart board"
  ],
  "seconds": 45,
  "points": 100,
  "floaters": [
   "dict",
   "get()",
   "np.mean",
   "np.max",
   "{ }",
   "🔑",
   "📊",
   "📚"
  ],
  "topic": "Dictionaries and NumPy arrays",
  "exit": {
   "q": "Explain when you would use a dictionary and when you would use a NumPy array. Give one example of each.",
   "placeholder": "I would use a dictionary when...",
   "model": "I would use a dictionary when I need to look up information fast with a unique key, for example finding a customer’s name and phone number by customer ID. I would use a NumPy array for fast maths on many numbers of one type, for example the mean, median, maximum and minimum of daily temperatures."
  },
  "questions": [
   {
    "type": "mc",
    "ctx": "Dictionaries",
    "skill": "Remember",
    "q": "A dictionary stores data as…",
    "options": [
     "key-value pairs",
     "numbers only",
     "a sorted list",
     "single characters"
    ],
    "answer": 0,
    "why": "Each key maps to a value."
   },
   {
    "type": "mc",
    "ctx": "Dictionaries",
    "skill": "Understand",
    "q": "In a dictionary, which must be <b>unique</b>?",
    "options": [
     "the keys",
     "the values",
     "both",
     "neither"
    ],
    "answer": 0,
    "why": "Keys are unique; values can repeat."
   },
   {
    "type": "mc",
    "ctx": "get()",
    "skill": "Apply",
    "q": "<code>customer_ID.get(\"999\", \"Not found\")</code> when \"999\" is not a key returns…",
    "options": [
     "Not found",
     "A KeyError",
     "None",
     "999"
    ],
    "answer": 0,
    "why": "get() returns the default value."
   },
   {
    "type": "line",
    "ctx": "Dictionaries",
    "skill": "Apply",
    "q": "Tap the line that <b>stores</b> a name and phone number for a customer ID.",
    "code": [
     "customer_ID = {}",
     "c_ID = input(\"Customer ID: \")",
     "customer_ID[c_ID] = customer_name, phone_number",
     "print(customer_ID.get(c_ID, \"Not found\"))"
    ],
    "answer": 2,
    "why": "customer_ID[c_ID] = ... adds a key-value pair."
   },
   {
    "type": "mc",
    "ctx": "NumPy",
    "skill": "Understand",
    "q": "A NumPy array can hold…",
    "options": [
     "one data type only",
     "any mix of types",
     "only strings",
     "only keys and values"
    ],
    "answer": 0,
    "why": "One type makes it compact and fast."
   },
   {
    "type": "line",
    "ctx": "NumPy",
    "skill": "Apply",
    "q": "Tap the line that finds the <b>middle value</b> of the temperatures.",
    "code": [
     "import numpy as np",
     "temps = np.array([22.6, 24.1, 23.9])",
     "mean = np.mean(temps)",
     "median = np.median(temps)",
     "top = np.max(temps)"
    ],
    "answer": 3,
    "why": "The median is the middle value."
   },
   {
    "type": "mc",
    "ctx": "Choose",
    "skill": "Apply",
    "q": "A library must check <b>fast</b> if an ISBN is in its collection (yes or no). Best structure?",
    "options": [
     "set",
     "list",
     "tuple",
     "NumPy array"
    ],
    "answer": 0,
    "why": "Sets are hash tables: fast membership checks."
   },
   {
    "type": "mc",
    "ctx": "Compare",
    "skill": "Analyse",
    "q": "Which structure is <b>NOT</b> ordered?",
    "options": [
     "set",
     "list",
     "tuple",
     "NumPy array"
    ],
    "answer": 0,
    "why": "Sets are unordered."
   }
  ],
  "endHTML": "<div class=\"recap\"><div><b>Dictionary</b>key → value · fast lookups · unique keys</div><div><b>get()</b>returns a default when the key is missing</div><div><b>NumPy</b>one data type · fast maths</div><div><b>Choose</b>speed · memory · mutability</div></div>",
  "titleHTML": "<span class=\"c1\">P</span><span class=\"c2\">i</span><span class=\"c3\">c</span><span class=\"c4\">k</span> <span class=\"c5\">t</span><span class=\"c1\">h</span><span class=\"c2\">e</span> <span class=\"c3\">R</span><span class=\"c4\">i</span><span class=\"c5\">g</span><span class=\"c1\">h</span><span class=\"c2\">t</span> <span class=\"c3\">T</span><span class=\"c4\">o</span><span class=\"c5\">o</span><span class=\"c1\">l</span>"
 }
};
