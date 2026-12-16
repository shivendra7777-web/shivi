registerChapter({
  id: 6,
  title: "Strings in Python",
  topics: [
    { title: "Introduction and creation of strings",
      theory: `<p>A <strong>string</strong> (<code>str</code>) is a sequence of characters: letters, digits, spaces and symbols. Strings are used for names, messages, file contents and more.</p>
<p>Create a string with single quotes, double quotes, or triple quotes (for multi-line text):</p>
<ul><li><code>'hello'</code> and <code>"hello"</code> are identical.</li>
<li>Triple quotes <code>'''...'''</code> or <code>"""..."""</code> may span several lines.</li>
<li>Use <code>len(s)</code> to get the number of characters.</li>
<li>Use <code>str(123)</code> to convert other values to strings.</li></ul>
<p><strong>How Python stores strings:</strong> a <code>str</code> is a sequence of Unicode characters, so it can hold English, Hindi, Chinese letters and emoji alike. Each string is an <em>object</em>; variables are just names that point to it. There is no separate "character" type: a single letter is a string of length 1.</p>
<table border="1" cellpadding="4"><tr><th>Way to write</th><th>Use it for</th></tr>
<tr><td><code>'text'</code> or <code>"text"</code></td><td>one-line strings; pick the quote that avoids escaping (<code>"It's"</code>)</td></tr>
<tr><td><code>"""text"""</code></td><td>multi-line text, docstrings</td></tr>
<tr><td><code>r"text"</code></td><td>raw text where backslashes are literal</td></tr>
<tr><td><code>f"text {x}"</code></td><td>inserting values</td></tr>
<tr><td><code>b"text"</code></td><td>bytes, not str (used for files and networks)</td></tr></table>
<p><strong>Pitfalls:</strong> a quote of the same kind inside a string ends it early; <code>"5" + 5</code> is a TypeError (convert first); <code>input()</code> always returns a string, even if the user types digits; and an empty string <code>""</code> is falsy, which is handy in conditions such as <code>if not name:</code>.</p>`,
      examples: [ { title: "Creating strings", code: String.raw`a = 'Hello'
b = "World"
c = """This is
a multi-line
string"""
print(a, b)
print(c)
print(len(a), type(a))
print(str(2024) + "!")`, explanation: `<p>Prints <code>Hello World</code>, then the three lines of <code>c</code>, then <code>5 &lt;class 'str'&gt;</code>, then <code>2024!</code>.</p>` },
        { title: "Common mistake: mixing str and int", code: String.raw`age = 20
try:
    print("Age: " + age)
except TypeError as e:
    print("Error:", e)
print("Age: " + str(age))
print("Age:", age)`, explanation: `<p><code>+</code> cannot join a string and an int, so a TypeError is printed. Converting with <code>str(age)</code> or using a comma in <code>print</code> works; both print <code>Age: 20</code>.</p>` } ] },

    { title: "Indexing and slicing",
      theory: `<p>Each character has a position called an <strong>index</strong>. Indexing starts at 0 from the left, and at -1 from the right.</p>
<table border="1" cellpadding="4"><tr><td>char</td><td>P</td><td>y</td><td>t</td><td>h</td><td>o</td><td>n</td></tr>
<tr><td>index</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><td>negative</td><td>-6</td><td>-5</td><td>-4</td><td>-3</td><td>-2</td><td>-1</td></tr></table>
<p><strong>Slicing</strong> extracts a part: <code>s[start:stop:step]</code>. The <code>stop</code> index is excluded. Omitted parts default to the beginning, the end and a step of 1. A step of -1 reverses the string: <code>s[::-1]</code>.</p>
<p>Using an index that is out of range gives an <code>IndexError</code>, but slices never raise errors.</p>
<p><strong>Slicing rules, step by step:</strong></p>
<ul><li><code>s[a:b]</code> takes characters from index <code>a</code> up to, but not including, <code>b</code>. The length of the result is <code>b - a</code>.</li>
<li>Negative numbers count from the end: <code>s[-3:]</code> is the last three characters.</li>
<li>With a positive step Python walks left to right; with a negative step it walks right to left, so the defaults swap (<code>s[::-1]</code> starts at the end).</li>
<li>Out-of-range slice bounds are clipped silently: <code>"abc"[1:100]</code> is <code>"bc"</code>.</li></ul>
<table border="1" cellpadding="4"><tr><th>Goal</th><th>Slice</th></tr>
<tr><td>first n characters</td><td><code>s[:n]</code></td></tr>
<tr><td>last n characters</td><td><code>s[-n:]</code></td></tr>
<tr><td>all but the last character</td><td><code>s[:-1]</code></td></tr>
<tr><td>every second character</td><td><code>s[::2]</code></td></tr>
<tr><td>reverse</td><td><code>s[::-1]</code></td></tr></table>
<p><strong>Common mistakes:</strong> expecting the stop index to be included; using <code>s[len(s)]</code> (the last valid index is <code>len(s) - 1</code>); and trying to take the last character of an empty string with <code>s[-1]</code> (IndexError - check <code>if s:</code> first).</p>`,
      examples: [ { title: "Index and slice", code: String.raw`s = "Python"
print(s[0], s[-1])
print(s[1:4])
print(s[:2])
print(s[3:])
print(s[::2])
print(s[::-1])`, explanation: `<p>Output: <code>P n</code>, <code>yth</code>, <code>Py</code>, <code>hon</code>, <code>Pto</code> (every second char) and <code>nohtyP</code> (reversed).</p>` },
        { title: "Practical: extract parts of data", code: String.raw`date = "2026-11-30"
year = date[:4]
month = date[5:7]
day = date[8:]
print(day + "/" + month + "/" + year)

email = "ann@example.com"
print(email[email.find("@") + 1:])
print("Last 3 chars:", email[-3:])`, explanation: `<p>Slicing picks fixed positions from the date: prints <code>30/11/2026</code>. For the email, everything after <code>@</code> is sliced: <code>example.com</code>, then <code>Last 3 chars: com</code>.</p>` },
        { title: "Common mistake: index out of range", code: String.raw`s = "abc"
print(len(s))
try:
    print(s[3])
except IndexError as e:
    print("Error:", e)
print(s[-1], s[1:10])`, explanation: `<p>Valid indexes are 0 to 2, so <code>s[3]</code> raises an IndexError (<code>string index out of range</code>). Slices never fail: <code>s[1:10]</code> gives <code>bc</code>. Prints <code>3</code>, the error, then <code>c bc</code>.</p>` } ] },

    { title: "Immutability, concatenation and repetition",
      theory: `<p>Strings are <strong>immutable</strong>: you cannot change a character in place. <code>s[0] = "J"</code> raises a <code>TypeError</code>. To "modify" a string, build a new one and assign it.</p>
<ul><li><strong>Concatenation</strong>: <code>+</code> joins strings. Both sides must be strings.</li>
<li><strong>Repetition</strong>: <code>*</code> repeats a string, e.g. <code>"ab" * 3</code> is <code>ababab</code>.</li>
<li>Membership: <code>"th" in "Python"</code> is True.</li></ul>
<p><strong>Why immutable?</strong> Immutable objects are safe to share, can be used as dictionary keys, and let Python optimize memory (identical short strings may even be reused). The price is that "changing" a string really creates a <em>new</em> string object and re-points the variable.</p>
<table border="1" cellpadding="4"><tr><th>Operation</th><th>Result</th><th>Notes</th></tr>
<tr><td><code>"a" + "b"</code></td><td><code>ab</code></td><td>both operands must be str</td></tr>
<tr><td><code>"ab" * 3</code></td><td><code>ababab</code></td><td>number must be an int; <code>* 0</code> or negative gives <code>""</code></td></tr>
<tr><td><code>"a" "b"</code></td><td><code>ab</code></td><td>adjacent literals are joined at compile time</td></tr>
<tr><td><code>"x" in s</code> / <code>not in</code></td><td>True / False</td><td>works for substrings too</td></tr></table>
<p><strong>Pitfalls:</strong> methods like <code>s.upper()</code> do not modify <code>s</code> - you must use the returned value; building a long string with <code>+=</code> in a loop is slow for huge data (use <code>join</code>); and <code>"3" + 4</code> fails while <code>"3" * 4</code> works and gives <code>3333</code>.</p>`,
      examples: [ { title: "Immutable strings", code: String.raw`s = "Python"
try:
    s[0] = "J"
except TypeError as e:
    print("Error:", e)

s = "J" + s[1:]
print(s)
print("ab" * 3, "-" * 10)
print("th" in "Python")`, explanation: `<p>Assigning to an index fails with a TypeError message. We then build a new string <code>Jython</code>. Next lines print <code>ababab ----------</code> and <code>True</code>.</p>` },
        { title: "Methods do not change the original", code: String.raw`name = "ann"
name.upper()
print(name)
name = name.upper()
print(name)
line = "=" * 20
print(line)
print("Hi " + "there" * 2)`, explanation: `<p>The first <code>upper()</code> result is thrown away, so <code>ann</code> prints. After assigning back, <code>ANN</code> prints. Then 20 equals signs, and <code>Hi therethere</code>.</p>` } ] },

    { title: "String methods",
      theory: `<p>Methods are functions that belong to a string, called with a dot. They never change the original (immutability) - they <em>return</em> a new value.</p>
<table border="1" cellpadding="4"><tr><th>Method</th><th>What it does</th></tr>
<tr><td><code>upper()</code> / <code>lower()</code></td><td>change case</td></tr>
<tr><td><code>strip()</code></td><td>remove spaces (or given chars) from both ends</td></tr>
<tr><td><code>replace(old, new)</code></td><td>replace all occurrences</td></tr>
<tr><td><code>split(sep)</code></td><td>split into a list (default separator: whitespace)</td></tr>
<tr><td><code>sep.join(list)</code></td><td>join list items with a separator</td></tr>
<tr><td><code>find(sub)</code></td><td>index of first match, or -1</td></tr>
<tr><td><code>index(sub)</code></td><td>like find but raises ValueError if missing</td></tr>
<tr><td><code>startswith(x)</code> / <code>endswith(x)</code></td><td>True/False</td></tr></table>
<p><strong>Details worth knowing:</strong></p>
<ul><li><code>strip()</code> with no argument removes whitespace (spaces, tabs, newlines); <code>strip("xy")</code> removes any of those characters from both ends. <code>lstrip</code> and <code>rstrip</code> work on one side only.</li>
<li><code>replace(old, new, count)</code> replaces every match unless <code>count</code> is given; it is case sensitive.</li>
<li><code>split()</code> without arguments splits on any run of whitespace and ignores leading/trailing spaces, while <code>split(",")</code> keeps empty pieces (<code>"a,,b".split(",")</code> gives <code>['a', '', 'b']</code>). <code>split(",", 1)</code> splits only once.</li>
<li><code>find</code> returns -1 when the text is missing; <code>index</code> raises <code>ValueError</code>. Never use the result of <code>find</code> as a truth value, because index 0 is falsy.</li>
<li><code>startswith</code> and <code>endswith</code> accept a tuple: <code>name.endswith((".jpg", ".png"))</code>.</li></ul>
<p><strong>Common mistake:</strong> calling a method and ignoring the result (<code>s.strip()</code> alone does nothing useful). Always assign it back: <code>s = s.strip()</code>.</p>`,
      examples: [
        { title: "Common methods", code: String.raw`s = "  Hello, Python World  "
print(s.strip())
print(s.upper())
print(s.lower())
print(s.replace("Python", "Java"))
t = s.strip()
print(t.split(", "))
print("-".join(["a", "b", "c"]))`, explanation: `<p>Outputs: <code>Hello, Python World</code>; the upper-case and lower-case versions (with the spaces); <code>  Hello, Java World  </code>; <code>['Hello', 'Python World']</code>; <code>a-b-c</code>.</p>` },
        { title: "Searching", code: String.raw`t = "hello world"
print(t.find("world"))
print(t.find("xyz"))
print(t.index("o"))
print(t.startswith("he"), t.endswith("ld"))
print(t.count("l"))`, explanation: `<p>Prints <code>6</code>, <code>-1</code>, <code>4</code> (first "o"), <code>True True</code> and <code>3</code>.</p>` },
        { title: "Practical: parse a CSV line", code: String.raw`line = " Ann , 21 , Pune "
parts = [p.strip() for p in line.split(",")]
print(parts)
name, age, city = parts
print(name.upper(), int(age) + 1, city.lower())

filename = "report.pdf"
print(filename.endswith(".pdf"), filename.index("."))`, explanation: `<p>The line is split at commas and each piece is stripped: <code>['Ann', '21', 'Pune']</code>. Then <code>ANN 22 pune</code>. Finally <code>True 6</code>.</p>` } ] },

    { title: "Escape characters",
      theory: `<p>An <strong>escape sequence</strong> starts with a backslash and represents a special character:</p>
<table border="1" cellpadding="4"><tr><th>Sequence</th><th>Meaning</th></tr>
<tr><td><code>&#92;n</code></td><td>new line</td></tr>
<tr><td><code>&#92;t</code></td><td>tab</td></tr>
<tr><td><code>&#92;&#92;</code></td><td>a backslash</td></tr>
<tr><td><code>&#92;'</code> and <code>&#92;"</code></td><td>quote characters</td></tr></table>
<p>A <strong>raw string</strong> (prefix <code>r</code>) treats backslashes literally, useful for file paths.</p>
<table border="1" cellpadding="4"><tr><th>Sequence</th><th>Meaning</th></tr>
<tr><td><code>&#92;r</code></td><td>carriage return (Windows line ends are <code>&#92;r&#92;n</code>)</td></tr>
<tr><td><code>&#92;b</code></td><td>backspace</td></tr>
<tr><td><code>&#92;0</code></td><td>null character</td></tr>
<tr><td><code>&#92;xhh</code>, <code>&#92;uXXXX</code></td><td>character by hexadecimal code, e.g. <code>&#92;u20b9</code></td></tr></table>
<p><strong>Pitfalls:</strong> a raw string cannot end with a single backslash (<code>r"C:&#92;dir&#92;"</code> is a SyntaxError); an unknown escape such as <code>"&#92;d"</code> is kept as-is but gives a warning in new Python versions, so use a raw string for regular expressions; and <code>print</code> shows the effect of the escape while <code>repr</code> (or just evaluating in a shell) shows the escape itself.</p>`,
      examples: [ { title: "Escapes in action", code: String.raw`print("Line1\nLine2")
print("Name\tAge")
print("She said \"Hi\"")
print('It\'s fine')
print("C:\\folder\\file")
print(r"C:\new\table")`, explanation: `<p>Shows a line break, a tab gap, quotes inside a string, a doubled backslash printed once, and a raw string printed exactly as <code>C:\\new\\table</code>.</p>` },
        { title: "Common mistake: unescaped quotes and backslashes", code: String.raw`msg = 'Don\'t panic'
print(msg)
print("Don't panic")
path = "C:\\Users\\Ann"
print(path)
print(len("a\tb"), len(r"a\tb"))
print("Col1\tCol2\nA\tB")`, explanation: `<p>Both quote forms print <code>Don't panic</code>. The doubled backslashes print <code>C:\\Users\\Ann</code>. <code>"a\\tb"</code> has 3 characters (a, tab, b) while the raw string has 4: output <code>3 4</code>. The last print shows a small tab-aligned table over two lines.</p>` } ] },

    { title: "String formatting and f-strings",
      theory: `<p>Formatting inserts values into text. Three ways:</p>
<ul><li><strong>f-strings</strong> (best): <code>f"Hi {name}"</code>. Any expression is allowed inside braces.</li>
<li><strong>format()</strong>: <code>"Hi {}".format(name)</code>.</li>
<li><strong>% operator</strong> (old style): <code>"Hi %s" % name</code>.</li></ul>
<p>Format specs follow a colon: <code>{x:.2f}</code> two decimals, <code>{x:>8}</code> right align in width 8, <code>{x:&lt;8}</code> left align, <code>{x:^8}</code> centre, <code>{x:,}</code> thousands separator, <code>{x:05d}</code> zero padding.</p>
<table border="1" cellpadding="4"><tr><th>Spec</th><th>Example</th><th>Result</th></tr>
<tr><td><code>.2f</code></td><td><code>f"{3.14159:.2f}"</code></td><td>3.14</td></tr>
<tr><td><code>,</code></td><td><code>f"{1234567:,}"</code></td><td>1,234,567</td></tr>
<tr><td><code>05d</code></td><td><code>f"{42:05d}"</code></td><td>00042</td></tr>
<tr><td><code>%</code></td><td><code>f"{0.256:.1%}"</code></td><td>25.6%</td></tr>
<tr><td><code>b</code>, <code>x</code>, <code>o</code></td><td><code>f"{10:b} {255:x}"</code></td><td>1010 ff</td></tr>
<tr><td><code>e</code></td><td><code>f"{12345.678:.2e}"</code></td><td>1.23e+04</td></tr>
<tr><td><code>=</code></td><td><code>f"{x=}"</code></td><td>x=5 (debugging)</td></tr></table>
<p><strong>Which style?</strong> Use f-strings in new code: they are the clearest and fastest. <code>format()</code> is useful when the template is stored separately or reused. The <code>%</code> style survives in old code and in the <code>logging</code> module.</p>
<p><strong>Pitfalls:</strong> an f-string expression is evaluated immediately, so the variable must already exist; to print literal braces double them (<code>f"{{x}}"</code>); inside a single-quoted f-string you must use a different quote for inner strings (before Python 3.12); and formatting a string with <code>:d</code> or an int with <code>:s</code> raises a ValueError.</p>`,
      examples: [ { title: "Three ways to format", code: String.raw`name = "Asha"
age = 21
price = 1234.5678
print(f"{name} is {age} years old")
print("{} is {} years old".format(name, age))
print("%s is %d years old" % (name, age))
print(f"Price: {price:.2f}")
print(f"Big: {1234567:,}")
print(f"[{name:>8}] [{name:<8}] [{name:^8}]")
print(f"{age + 1=}")`, explanation: `<p>The first three lines print <code>Asha is 21 years old</code>. Then <code>Price: 1234.57</code>, <code>Big: 1,234,567</code>, an alignment demo <code>[    Asha] [Asha    ] [  Asha  ]</code>, and <code>age + 1=22</code> (the <code>=</code> shows the expression).</p>` },
        { title: "Practical: a formatted receipt", code: String.raw`items = [("Pen", 3, 12.5), ("Notebook", 2, 45.0), ("Bag", 1, 799.99)]
total = 0
print(f"{'Item':<10}{'Qty':>4}{'Price':>10}")
for name, qty, price in items:
    line = qty * price
    total += line
    print(f"{name:<10}{qty:>4}{price:>10.2f}")
print(f"Total: {total:,.2f}")
print(f"Discount: {0.15:.0%}")`, explanation: `<p>Width and alignment specs build neat columns: names left-aligned in 10 spaces, quantities and prices right-aligned. The total is 37.5 + 90 + 799.99 = 927.49, printed as <code>Total: 927.49</code>. The last line prints <code>Discount: 15%</code>.</p>` } ] },

    { title: "String operations and practice programs",
      theory: `<p>Other handy operations: <code>len()</code>, <code>in</code>, <code>count()</code>, <code>isdigit()</code>, <code>isalpha()</code>, <code>title()</code>, <code>capitalize()</code>, and looping over characters. Combine them to solve classic problems: palindrome check, vowel counting, word counting and reversing words.</p>
<p><strong>A recipe for string problems:</strong></p>
<ul><li>Normalize first: <code>lower()</code>, <code>strip()</code>, remove punctuation or spaces.</li>
<li>Decide whether to loop over characters (counting, filtering) or over words (<code>split()</code>).</li>
<li>Build the answer in a new string or list, then <code>join</code> it.</li>
<li>Test with an empty string, a single character, and mixed case.</li></ul>
<table border="1" cellpadding="4"><tr><th>Task</th><th>Key tools</th></tr>
<tr><td>count a letter</td><td><code>s.count("a")</code> or a loop</td></tr>
<tr><td>reverse words</td><td><code>" ".join(s.split()[::-1])</code></td></tr>
<tr><td>remove vowels</td><td>loop with <code>if ch.lower() not in "aeiou"</code></td></tr>
<tr><td>anagram check</td><td><code>sorted(a) == sorted(b)</code></td></tr>
<tr><td>word frequency</td><td><code>split()</code> + dictionary</td></tr></table>`,
      examples: [
        { title: "Palindrome and vowel count", code: String.raw`word = "Madam"
w = word.lower()
print(word, "palindrome?", w == w[::-1])

text = "Programming is fun"
vowels = 0
for ch in text.lower():
    if ch in "aeiou":
        vowels += 1
print("Vowels:", vowels)`, explanation: `<p>"madam" equals its reverse so it prints <code>Madam palindrome? True</code>. The text has 5 vowels (o, a, i, i, u), so <code>Vowels: 5</code>.</p>` },
        { title: "Words", code: String.raw`sentence = "the quick brown fox"
words = sentence.split()
print(len(words))
print(" ".join(w.capitalize() for w in words))
print(" ".join(reversed(words)))`, explanation: `<p>Prints <code>4</code>, <code>The Quick Brown Fox</code> and <code>fox brown quick the</code>.</p>` } ] }
,
    { title: "More string methods: alignment, checking and splitting",
      theory: `<p>Beyond the basics, strings have many small helper methods. Knowing them saves you from writing loops.</p>
<table border="1" cellpadding="4"><tr><th>Group</th><th>Methods</th><th>Notes</th></tr>
<tr><td>Case</td><td><code>title()</code>, <code>capitalize()</code>, <code>swapcase()</code>, <code>casefold()</code></td><td><code>casefold</code> is the aggressive lower-case used for caseless comparison</td></tr>
<tr><td>Alignment</td><td><code>center(w, fill)</code>, <code>ljust(w)</code>, <code>rjust(w)</code>, <code>zfill(w)</code></td><td>pad to width <code>w</code>; <code>zfill</code> pads numbers with zeros</td></tr>
<tr><td>Checking</td><td><code>isdigit()</code>, <code>isalpha()</code>, <code>isalnum()</code>, <code>isspace()</code>, <code>isupper()</code>, <code>islower()</code>, <code>istitle()</code></td><td>return True only if the string is non-empty and <em>every</em> character matches</td></tr>
<tr><td>Splitting</td><td><code>partition(sep)</code>, <code>rpartition(sep)</code>, <code>splitlines()</code>, <code>rsplit()</code></td><td><code>partition</code> always returns a 3-tuple (before, sep, after)</td></tr>
<tr><td>Counting</td><td><code>count(sub)</code></td><td>non-overlapping occurrences</td></tr></table>
<p><strong>Pitfalls:</strong> <code>"-5".isdigit()</code> is False (the minus sign is not a digit) and <code>"3.5".isdigit()</code> is False, so use <code>try: float(s)</code> to validate numbers; <code>"".isalpha()</code> is False; and <code>title()</code> capitalizes after apostrophes (<code>"it's".title()</code> gives <code>It'S</code>).</p>`,
      examples: [
        { title: "Case and alignment", code: String.raw`s = "hello world"
print(s.count("o"), s.title(), s.capitalize(), s.swapcase())
print("Straße".casefold() == "STRASSE".casefold())
print("5".zfill(3), "ab".center(6, "*"))
print("ab".ljust(5, ".") + "|", "ab".rjust(5) + "|")`, explanation: `<p>Line 1: <code>2 Hello World Hello world HELLO WORLD</code>. Line 2: <code>casefold</code> turns the German ß into "ss", so the comparison prints <code>True</code>. Line 3: <code>005 **ab**</code>. Line 4: <code>ab...|</code> and <code>   ab|</code> (three leading spaces), separated by a space.</p>` },
        { title: "Checking methods", code: String.raw`tests = ["123", "abc", "abc123", "  ", "Hello"]
for t in tests:
    print(repr(t), t.isdigit(), t.isalpha(), t.isalnum(), t.isspace(), t.istitle())`, explanation: `<p>One line per test string showing five True/False answers: <code>'123' True False True False False</code>, <code>'abc' False True True False False</code>, <code>'abc123' False False True False False</code>, <code>'  ' False False False True False</code> and <code>'Hello' False True True False True</code>.</p>` },
        { title: "partition, splitlines and strip", code: String.raw`print("key=value=x".partition("="))
print("a.b.c".rpartition("."))
text = "line1\nline2\r\nline3"
print(text.splitlines())
print("xxhixx".strip("x"), "  hi  ".lstrip() + "|", "  hi  ".rstrip() + "|")`, explanation: `<p><code>partition</code> splits at the first separator: <code>('key', '=', 'value=x')</code>; <code>rpartition</code> at the last: <code>('a.b', '.', 'c')</code>. <code>splitlines</code> handles both kinds of line ending: <code>['line1', 'line2', 'line3']</code>. The last line prints <code>hi hi  |   hi|</code>.</p>` } ] },

    { title: "Unicode, encoding and ord/chr",
      theory: `<p>Python 3 strings are <strong>Unicode</strong>: every character has a unique number called a <em>code point</em>. <code>ord(ch)</code> gives the number and <code>chr(n)</code> converts back. <code>"A"</code> is 65, <code>"a"</code> is 97.</p>
<p>Computers store bytes, not characters, so text must be <strong>encoded</strong> to bytes (for files, networks) and <strong>decoded</strong> back. The most common encoding is <strong>UTF-8</strong>, which uses 1 byte for English letters and 2-4 bytes for other characters.</p>
<table border="1" cellpadding="4"><tr><th></th><th>str</th><th>bytes</th></tr>
<tr><td>Holds</td><td>characters</td><td>raw numbers 0-255</td></tr>
<tr><td>Literal</td><td><code>"abc"</code></td><td><code>b"abc"</code></td></tr>
<tr><td>Convert</td><td><code>s.encode("utf-8")</code></td><td><code>b.decode("utf-8")</code></td></tr></table>
<p><strong>Pitfalls:</strong> <code>len(s)</code> counts characters, <code>len(s.encode())</code> counts bytes; mixing <code>str</code> and <code>bytes</code> raises <code>TypeError</code>; decoding with the wrong encoding gives garbled text or <code>UnicodeDecodeError</code>. Always state the encoding when opening text files: <code>open(name, encoding="utf-8")</code>.</p>`,
      examples: [
        { title: "ord, chr and encoding", code: String.raw`print(ord("A"), ord("a"), chr(66), chr(8377))
print(ord("€"), "€" == chr(8364))
s = "café"
print(len(s), len(s.encode("utf-8")))
b = s.encode("utf-8")
print(b)
print(b.decode("utf-8"))`, explanation: `<p>Output: <code>65 97 B ₹</code>, then <code>8364 True</code>. "café" has 4 characters but 5 bytes because é needs two: <code>4 5</code>. The bytes print as <code>b'caf\\xc3\\xa9'</code> and decoding restores <code>café</code>.</p>` },
        { title: "Common mistakes with bytes and case", code: String.raw`print(sorted(["b", "a", "B", "A"]))
print("a" < "B", "a".lower() < "B".lower())
try:
    print("abc" + b"def")
except TypeError as e:
    print("Error:", e)
print(bytes([72, 105]).decode("ascii"))`, explanation: `<p>Sorting uses code points, so capitals come first: <code>['A', 'B', 'a', 'b']</code>. Then <code>False True</code> (97 is greater than 66, but lower-cased "a" is less than "b"). Joining str and bytes fails: <code>Error: can only concatenate str (not "bytes") to str</code>. Finally <code>Hi</code>.</p>` } ] },

    { title: "Comparing and sorting strings",
      theory: `<p>Strings are compared <strong>character by character</strong> using their Unicode code points, like looking words up in a dictionary - but capital letters (65-90) come before all lower-case letters (97-122).</p>
<table border="1" cellpadding="4"><tr><th>Need</th><th>How</th></tr>
<tr><td>equality</td><td><code>==</code> (case sensitive)</td></tr>
<tr><td>ignore case</td><td>compare <code>a.lower() == b.lower()</code> (or <code>casefold()</code>)</td></tr>
<tr><td>alphabetical sort</td><td><code>sorted(words, key=str.lower)</code></td></tr>
<tr><td>sort by length</td><td><code>sorted(words, key=len)</code></td></tr>
<tr><td>numbers inside text</td><td>convert them to int first</td></tr></table>
<p><strong>Pitfalls:</strong> <code>"10" &lt; "9"</code> is True because "1" comes before "9"; version strings like <code>"1.10"</code> sort before <code>"1.9"</code> textually; and use <code>==</code>, not <code>is</code>, to compare strings (<code>is</code> compares identity and may give surprising results). Python's sort is <em>stable</em>: items that compare equal keep their original order.</p>`,
      examples: [
        { title: "Comparison and sorting", code: String.raw`print("apple" == "apple", "apple" == "Apple")
print("apple" < "banana", "Zebra" < "apple")
print("10" < "9", int("10") < int("9"))
names = ["bob", "Alice", "carol", "Dave"]
print(sorted(names))
print(sorted(names, key=str.lower))
print(sorted(names, key=len, reverse=True))`, explanation: `<p>Output lines: <code>True False</code>; <code>True True</code>; <code>True False</code> (text versus number comparison); <code>['Alice', 'Dave', 'bob', 'carol']</code>; <code>['Alice', 'bob', 'carol', 'Dave']</code>; and by length, longest first, ties in original order: <code>['Alice', 'carol', 'Dave', 'bob']</code>.</p>` },
        { title: "Practical: filtering and version numbers", code: String.raw`files = ["a.py", "b.txt", "c.py", "d.md"]
print([f for f in files if f.endswith((".py", ".md"))])
print("py" in "python", "PY" in "python")
v = ["1.10", "1.9"]
print(sorted(v), sorted(v, key=lambda s: [int(p) for p in s.split(".")]))`, explanation: `<p>Prints <code>['a.py', 'c.py', 'd.md']</code>, then <code>True False</code>. Plain sorting puts <code>1.10</code> first; converting the parts to integers fixes it: <code>['1.10', '1.9'] ['1.9', '1.10']</code>.</p>` } ] },

    { title: "Building strings efficiently: join versus +=",
      theory: `<p>Because strings are immutable, every <code>s += piece</code> creates a brand-new string and copies the old content. For a few pieces this is fine, but for thousands the copying adds up. The recommended pattern is to collect pieces in a <strong>list</strong> and call <code>"".join(pieces)</code> once at the end.</p>
<table border="1" cellpadding="4"><tr><th>Technique</th><th>Best for</th></tr>
<tr><td><code>a + b</code></td><td>joining two or three pieces</td></tr>
<tr><td>f-string</td><td>mixing text and values</td></tr>
<tr><td><code>sep.join(list)</code></td><td>many pieces, with a separator</td></tr>
<tr><td><code>io.StringIO</code> + <code>write</code></td><td>building large text incrementally</td></tr></table>
<p><strong>Pitfalls:</strong> <code>join</code> needs every item to be a string (<code>",".join([1, 2])</code> is a TypeError - use <code>map(str, items)</code>); the separator goes <em>between</em> items, not at the end; and <code>join</code> is a method of the separator string, not of the list.</p>`,
      examples: [
        { title: "Three ways to build a string", code: String.raw`parts = []
for i in range(5):
    parts.append(str(i))
print("-".join(parts))
s = ""
for i in range(5):
    s += str(i)
print(s)
print("".join(str(i) for i in range(5)))
print("Total: " + str(5) + " items", f"Total: {5} items")`, explanation: `<p>Output: <code>0-1-2-3-4</code>, <code>01234</code>, <code>01234</code>, and <code>Total: 5 items Total: 5 items</code>. The results match; the <code>join</code> versions scale better for big data.</p>` },
        { title: "join gotchas", code: String.raw`nums = [1, 2, 3]
try:
    print(",".join(nums))
except TypeError as e:
    print("Error:", e)
print(",".join(map(str, nums)))
lines = ["a", "b"]
print("\n".join(lines))
print("ab" * 0 == "", "-" * 5)`, explanation: `<p>Joining ints fails: <code>Error: sequence item 0: expected str instance, int found</code>. Converting with <code>map(str, ...)</code> prints <code>1,2,3</code>. Joining with a newline prints <code>a</code> and <code>b</code> on separate lines. Finally <code>True -----</code>.</p>` },
        { title: "StringIO as a text buffer", code: String.raw`import io
buf = io.StringIO()
for w in ["x", "y", "z"]:
    buf.write(w)
    buf.write(" ")
print(buf.getvalue().strip())`, explanation: `<p>Each <code>write</code> appends to the buffer without recopying. <code>getvalue()</code> returns <code>x y z </code> and <code>strip()</code> removes the trailing space: <code>x y z</code>.</p>` } ] }
  ],
  exercises: [
    { title: "[Creation] Greeting", problem: `<p>Store your name in a variable and print <code>Hello, &lt;name&gt;!</code> using an f-string.</p>`, starter: String.raw`name = "Sam"
# write your code here
`, hint: `<code>print(f"Hello, {name}!")</code>`, solution: String.raw`name = "Sam"
print(f"Hello, {name}!")` },
    { title: "[Indexing] First and last character", problem: `<p>Print the first character, last character and length of the string <code>"Programming"</code>.</p>`, starter: String.raw`s = "Programming"
# write your code here
`, hint: `Use <code>s[0]</code>, <code>s[-1]</code> and <code>len(s)</code>.`, solution: String.raw`s = "Programming"
print(s[0])
print(s[-1])
print(len(s))` },
    { title: "[Slicing] Reverse a string", problem: `<p>Print the reverse of <code>"Python"</code> using slicing.</p>`, starter: String.raw`s = "Python"
# write your code here
`, hint: `Slice with a step of -1.`, solution: String.raw`s = "Python"
print(s[::-1])` },
    { title: "[Methods] Clean and convert", problem: `<p>Given <code>"   learn PYTHON   "</code>, remove surrounding spaces and print it in title case (<code>Learn Python</code>).</p>`, starter: String.raw`s = "   learn PYTHON   "
# write your code here
`, hint: `Chain <code>strip()</code> and <code>title()</code>.`, solution: String.raw`s = "   learn PYTHON   "
print(s.strip().title())` },
    { title: "[Predict the output] Slices and searches", problem: `<p>Predict the output of the code below, then run it to check. Write your prediction in a comment.</p><pre>s = "Hello, World"
print(s[7:], s[-5:-1], s.find("o"), s.rfind("o"), s.split(", "))</pre>`, starter: String.raw`s = "Hello, World"
print(s[7:], s[-5:-1], s.find("o"), s.rfind("o"), s.split(", "))
# My prediction:
`, hint: `Count indexes from 0: H=0 e=1 l=2 l=3 o=4 ... W=7. <code>rfind</code> searches from the right.`, solution: String.raw`s = "Hello, World"
print(s[7:], s[-5:-1], s.find("o"), s.rfind("o"), s.split(", "))
# Output: World Worl 4 8 ['Hello', 'World']` },
    { title: "[Immutability] Find the bug", problem: `<p>This code should change the first letter to a capital P, but it crashes. Fix it so that <code>Python</code> is printed.</p>`, starter: String.raw`s = "python"
s[0] = "P"
print(s)
`, hint: `Strings cannot be changed in place. Build a new string with <code>"P" + s[1:]</code> or use <code>capitalize()</code>.`, solution: String.raw`s = "python"
s = "P" + s[1:]
print(s)` },
    { title: "[Loops] Count vowels", problem: `<p>Count the vowels (a, e, i, o, u, any case) in <code>"Education Is Power"</code>.</p>`, starter: String.raw`s = "Education Is Power"
# write your code here
`, hint: `Loop over <code>s.lower()</code> and test <code>ch in "aeiou"</code>.`, solution: String.raw`s = "Education Is Power"
count = 0
for ch in s.lower():
    if ch in "aeiou":
        count += 1
print(count)` },
    { title: "[Operations] Palindrome checker", problem: `<p>Check whether <code>"A man a plan a canal Panama"</code> is a palindrome, ignoring case and spaces. Print <code>Palindrome</code> or <code>Not a palindrome</code>.</p>`, starter: String.raw`s = "A man a plan a canal Panama"
# write your code here
`, hint: `Remove spaces with <code>replace(" ", "")</code>, lower-case it, and compare with its reverse.`, solution: String.raw`s = "A man a plan a canal Panama"
t = s.replace(" ", "").lower()
if t == t[::-1]:
    print("Palindrome")
else:
    print("Not a palindrome")` },
    { title: "[Formatting] Aligned table row", problem: `<p>Print a header and two rows in aligned columns using f-string format specs: name left-aligned in 8 characters, age right-aligned in 5, salary right-aligned in 10 with two decimals and thousands separators.</p><p>Data: <code>("Ann", 21, 52000.5)</code> and <code>("Raj", 30, 1250000)</code>.</p>`, starter: String.raw`rows = [("Ann", 21, 52000.5), ("Raj", 30, 1250000)]
print(f"{'Name':<8}{'Age':>5}{'Salary':>10}")
# write your code here
`, hint: `Inside the loop use <code>f"{name:&lt;8}{age:&gt;5}{salary:&gt;10,.2f}"</code>.`, solution: String.raw`rows = [("Ann", 21, 52000.5), ("Raj", 30, 1250000)]
print(f"{'Name':<8}{'Age':>5}{'Salary':>10}")
for name, age, salary in rows:
    print(f"{name:<8}{age:>5}{salary:>10,.2f}")` },
    { title: "[Sorting] Case-insensitive and by length", problem: `<p>Sort <code>["banana", "Apple", "cherry", "fig"]</code> (a) alphabetically ignoring case and (b) by length, shortest first. Print both lists.</p>`, starter: String.raw`words = ["banana", "Apple", "cherry", "fig"]
# write your code here
`, hint: `Use <code>sorted(words, key=str.lower)</code> and <code>sorted(words, key=len)</code>.`, solution: String.raw`words = ["banana", "Apple", "cherry", "fig"]
print(sorted(words, key=str.lower))
print(sorted(words, key=len))` },
    { title: "[Dictionary and strings] Word frequency", problem: `<p>Count how many times each word appears in <code>"to be or not to be"</code> and print each as <code>word: count</code>.</p>`, starter: String.raw`s = "to be or not to be"
# write your code here
`, hint: `Split the text, then use a dictionary: <code>d[w] = d.get(w, 0) + 1</code>.`, solution: String.raw`s = "to be or not to be"
d = {}
for w in s.split():
    d[w] = d.get(w, 0) + 1
for w, c in d.items():
    print(f"{w}: {c}")` },
    { title: "[Checking methods] Password strength", problem: `<p>A password is "Strong" if it has at least 8 characters, at least one digit, one upper-case and one lower-case letter. Check <code>"Abc12345"</code> and <code>"abcdefgh"</code> and print <code>Strong</code> or <code>Weak</code> for each.</p>`, starter: String.raw`for pw in ["Abc12345", "abcdefgh"]:
    # write your code here
    pass
`, hint: `Use <code>any(c.isdigit() for c in pw)</code>, similarly with <code>isupper</code> and <code>islower</code>.`, solution: String.raw`for pw in ["Abc12345", "abcdefgh"]:
    ok = (len(pw) >= 8
          and any(c.isdigit() for c in pw)
          and any(c.isupper() for c in pw)
          and any(c.islower() for c in pw))
    print(pw, "Strong" if ok else "Weak")` },
    { title: "[Unicode] Code points and bytes", problem: `<p>Print the list of code points of <code>"Hi!"</code>, then print the number of characters and the number of UTF-8 bytes in <code>"naïve"</code> (5 and 6).</p>`, starter: String.raw`# write your code here
`, hint: `<code>[ord(c) for c in "Hi!"]</code> and <code>len("naïve".encode("utf-8"))</code>.`, solution: String.raw`print([ord(c) for c in "Hi!"])
w = "naïve"
print(len(w), len(w.encode("utf-8")))` },
    { title: "[Operations] Swap case manually", problem: `<p>Without using <code>swapcase()</code>, print <code>"Hello World"</code> with upper-case letters turned to lower-case and vice versa (<code>hELLO wORLD</code>).</p>`, starter: String.raw`s = "Hello World"
# write your code here
`, hint: `Build a new string in a loop; use <code>isupper()</code>.`, solution: String.raw`s = "Hello World"
out = ""
for ch in s:
    if ch.isupper():
        out += ch.lower()
    else:
        out += ch.upper()
print(out)` },
    { title: "[Cipher] Caesar cipher", problem: `<p>Shift each lower-case letter in <code>"hello world"</code> forward by 3 positions (wrapping z to c), leaving other characters unchanged. Expected: <code>khoor zruog</code>.</p>`, starter: String.raw`s = "hello world"
shift = 3
# write your code here
`, hint: `Use <code>ord()</code> and <code>chr()</code>: <code>chr((ord(ch) - 97 + shift) % 26 + 97)</code>.`, solution: String.raw`s = "hello world"
shift = 3
out = ""
for ch in s:
    if ch.isalpha():
        out += chr((ord(ch) - 97 + shift) % 26 + 97)
    else:
        out += ch
print(out)` },
    { title: "[Mini project] Text analyzer", problem: `<p>For the text below print: the number of characters, the number of words (ignore the full stops), the number of sentences (count the full stops), the most frequent word (case-insensitive) and the longest word.</p>`, starter: String.raw`text = "Python is fun. Python is powerful. Learn Python today."
# write your code here
`, hint: `Remove the dots with <code>replace(".", "")</code>, lower-case and <code>split()</code>. Count with a dictionary; use <code>max(counts, key=counts.get)</code> and <code>max(words, key=len)</code>.`, solution: String.raw`text = "Python is fun. Python is powerful. Learn Python today."
words = text.replace(".", "").lower().split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print("Characters:", len(text))
print("Words:", len(words))
print("Sentences:", text.count("."))
print("Most common:", max(counts, key=counts.get))
print("Longest:", max(words, key=len))` }
  ]
});
