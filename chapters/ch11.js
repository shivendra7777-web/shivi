registerChapter({
  id: 11,
  title: "File Handling",
  topics: [
    {
      title: "Introduction to Files and open()",
      theory: `<p>Variables vanish when a program ends. <strong>Files</strong> let you store data permanently (on disk) and read it back later. Python works with <strong>text files</strong> (human-readable characters, e.g. <code>.txt</code>, <code>.csv</code>, <code>.json</code>) and <strong>binary files</strong> (raw bytes, e.g. images, <code>.pdf</code>).</p>
<p>The built-in <code>open(filename, mode)</code> returns a <em>file object</em> you use to read or write. Basic workflow: <strong>open &rarr; read/write &rarr; close</strong>.</p>
<p><strong>File modes</strong></p>
<table>
<tr><th>Mode</th><th>Meaning</th><th>If file missing</th><th>If file exists</th></tr>
<tr><td><code>"r"</code></td><td>Read (default)</td><td>FileNotFoundError</td><td>Reads from start</td></tr>
<tr><td><code>"w"</code></td><td>Write</td><td>Creates it</td><td><strong>Erases</strong> contents</td></tr>
<tr><td><code>"a"</code></td><td>Append</td><td>Creates it</td><td>Adds at the end</td></tr>
<tr><td><code>"x"</code></td><td>Exclusive create</td><td>Creates it</td><td>FileExistsError</td></tr>
</table>
<p>Add <code>"b"</code> for binary (<code>"rb"</code>, <code>"wb"</code>) and <code>"+"</code> for read and write (<code>"r+"</code>). Text mode is the default (<code>"t"</code>). Use <code>encoding="utf-8"</code> for text files to be safe.</p><h4>How file handling works</h4>
<p>Your program never touches the disk directly. <code>open()</code> asks the operating system for access and returns a <strong>file object</strong> (a "handle") that keeps track of the current position and an in-memory <em>buffer</em>. Data you <code>write()</code> first lands in the buffer and is flushed to disk when the buffer fills, when you call <code>flush()</code>, or when the file is closed. That is why forgetting to close a file can lose data.</p>
<table>
<tr><th>Text mode (default)</th><th>Binary mode ("b")</th></tr>
<tr><td>Reads/writes <code>str</code></td><td>Reads/writes <code>bytes</code></td></tr>
<tr><td>Decodes/encodes using an encoding (use <code>encoding="utf-8"</code>)</td><td>No encoding; raw bytes</td></tr>
<tr><td>Translates line endings</td><td>No translation</td></tr>
<tr><td>For .txt, .csv, .json, source code</td><td>For images, audio, zip, pickle</td></tr>
</table>
<h4>Paths</h4>
<ul>
<li>A <strong>relative path</strong> (<code>"data.txt"</code>, <code>"logs/app.log"</code>) is resolved from the <em>current working directory</em>, which is not always the folder of your script.</li>
<li>An <strong>absolute path</strong> starts at the root (<code>/home/user/data.txt</code> or <code>C:/Users/me/data.txt</code>).</li>
<li>On Windows, write paths with forward slashes, with a raw string (<code>r"C:&#92;Users&#92;me&#92;f.txt"</code>), or with <code>pathlib</code>. A plain <code>"C:&#92;new"</code> is a bug because <code>&#92;n</code> is a newline.</li>
</ul>
<p>Other useful mode letters: <code>"+"</code> (read and write), <code>"t"</code> (text, default), <code>"b"</code> (binary). Common combinations: <code>"rb"</code>, <code>"wb"</code>, <code>"r+"</code>, <code>"a+"</code>.</p>`,
      diagrams: [
        { title: "What each file mode does", code: String.raw`flowchart TD
  A["open(name, mode)"] --> B{Mode?}
  B -->|r| C{File exists?}
  C -->|Yes| D[Read from the start]
  C -->|No| E[FileNotFoundError]
  B -->|w| F["Create file or erase old content"]
  B -->|a| G["Create file or keep content, write at the end"]
  B -->|x| H{File exists?}
  H -->|Yes| I[FileExistsError]
  H -->|No| J[Create a new file]` }
      ],
      examples: [
        {
          title: "Create a file and read it back",
          code: String.raw`f = open("hello.txt", "w")
f.write("Hello, file!\n")
f.write("Second line\n")
f.close()

f = open("hello.txt", "r")
content = f.read()
f.close()
print(content)
print(type(f), f.closed)

# mode "x" refuses to overwrite
try:
    open("hello.txt", "x")
except FileExistsError:
    print("hello.txt already exists")

# mode "r" on a missing file
try:
    open("nothing.txt")
except FileNotFoundError as e:
    print("Error:", e)`,
          explanation: `<p>We write two lines in <code>"w"</code> mode, close, then reopen with <code>"r"</code> and print the whole text. <code>f.closed</code> is <code>True</code>. Mode <code>"x"</code> raises <code>FileExistsError</code> since the file exists, and reading a missing file raises <code>FileNotFoundError</code>.</p>`
        },
        {
          title: "Read and write with r+ and w+",
          code: String.raw`with open("rw.txt", "w") as f:
    f.write("abcdef")

with open("rw.txt", "r+") as f:     # read and write, file must exist
    f.seek(2)
    f.write("XY")                   # overwrites characters in place
    f.seek(0)
    print(f.read())

with open("rw.txt", "w+") as f:     # read and write, erases old content
    f.write("fresh")
    f.seek(0)
    print(f.read())`,
          explanation: `<p><code>"r+"</code> keeps the existing content, so writing "XY" at position 2 changes <code>abcdef</code> into <code>abXYef</code>. <code>"w+"</code> erases the file first, so only <code>fresh</code> is printed after seeking back to the start.</p>`
        }
      ]
    },
    {
      title: "Reading: read(), readline(), readlines()",
      theory: `<p>Python gives several ways to read a text file:</p>
<ul>
<li><code>f.read()</code> &ndash; whole file as one string; <code>f.read(n)</code> reads at most <em>n</em> characters.</li>
<li><code>f.readline()</code> &ndash; the next single line (including its trailing <code>\\n</code>); returns an empty string at the end.</li>
<li><code>f.readlines()</code> &ndash; all lines as a list of strings.</li>
<li><strong>Iterating</strong> <code>for line in f:</code> &ndash; the most memory-efficient way for large files.</li>
</ul>
<p>The file keeps an internal <em>position</em>; each read continues where the last stopped. <code>f.seek(0)</code> jumps back to the start and <code>f.tell()</code> reports the position. Use <code>line.strip()</code> to remove the newline.</p><h4>Which reading method should I use?</h4>
<table>
<tr><th>Method</th><th>Returns</th><th>Best for</th><th>Memory</th></tr>
<tr><td><code>read()</code></td><td>one string</td><td>small files</td><td>whole file</td></tr>
<tr><td><code>read(n)</code></td><td>up to n characters</td><td>chunked reading</td><td>n chars</td></tr>
<tr><td><code>readline()</code></td><td>one line</td><td>manual control, header lines</td><td>one line</td></tr>
<tr><td><code>readlines()</code></td><td>list of lines</td><td>small files needing indexing</td><td>whole file</td></tr>
<tr><td><code>for line in f</code></td><td>one line per loop</td><td>big files, most common</td><td>one line</td></tr>
</table>
<h4>Pitfalls</h4>
<ul>
<li>Each line from a file <strong>keeps its newline</strong> (<code>"abc&#92;n"</code>). Use <code>line.strip()</code> or <code>line.rstrip("&#92;n")</code> before comparing or converting.</li>
<li>Reading is <em>one-way</em>: after <code>read()</code> the position is at the end, so a second <code>read()</code> returns an empty string until you <code>seek(0)</code>.</li>
<li>An empty string from <code>readline()</code> means end of file; a blank line is <code>"&#92;n"</code>, which is not empty.</li>
<li>Do not mix <code>for line in f</code> with <code>f.readline()</code> carelessly &ndash; both move the same position.</li>
</ul>`,
      examples: [
        {
          title: "Four ways of reading",
          code: String.raw`with open("poem.txt", "w") as f:
    f.write("Roses are red\nViolets are blue\nPython is fun\nAnd so are you\n")

with open("poem.txt") as f:
    print("read(5):", repr(f.read(5)))
    print("readline():", repr(f.readline()))
    print("readline():", repr(f.readline()))
    print("tell():", f.tell())
    f.seek(0)
    print("readlines():", f.readlines())

with open("poem.txt") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())`,
          explanation: `<p><code>read(5)</code> returns <code>'Roses'</code>; the next <code>readline()</code> returns the rest of the first line <code>' are red\\n'</code>, the following one the second line. After <code>seek(0)</code>, <code>readlines()</code> returns a list of all four lines. The final loop prints numbered lines without the newline characters.</p>`
        },
        {
          title: "Common mistake: reading twice, and chunked reading",
          code: String.raw`with open("lines.txt", "w") as f:
    f.write("one\ntwo\nthree\n")

f = open("lines.txt")
print(repr(f.read()))
print(repr(f.read()))        # the position is at the end: empty string
f.seek(0)
print(repr(f.readline()))
f.close()

with open("lines.txt") as f:
    while True:
        chunk = f.read(4)
        if not chunk:
            break
        print(repr(chunk))`,
          explanation: `<p>The first <code>read()</code> returns everything; a second <code>read()</code> returns <code>''</code> because the file position is already at the end. After <code>seek(0)</code> reading works again (<code>'one\\n'</code>). The loop reads 4 characters at a time, printing <code>'one\\n'</code>, <code>'two\\n'</code>, <code>'thre'</code>, <code>'e\\n'</code> &ndash; handy for big files.</p>`
        }
      ]
    },
    {
      title: "Writing and Appending: write() and writelines()",
      theory: `<ul>
<li><code>f.write(text)</code> writes one string and returns the number of characters written. It does <strong>not</strong> add a newline; you add <code>\\n</code> yourself. It only accepts strings &ndash; convert numbers with <code>str()</code>.</li>
<li><code>f.writelines(list_of_strings)</code> writes every string of an iterable; again no newlines are added automatically.</li>
<li><code>"w"</code> mode <strong>overwrites</strong> the file; <code>"a"</code> mode <strong>appends</strong> to the end.</li>
<li><code>print(..., file=f)</code> also writes to a file and adds the newline for you.</li>
</ul><h4>Rules of writing</h4>
<ul>
<li><code>write()</code> accepts <strong>only strings</strong> (in text mode). <code>f.write(42)</code> raises <code>TypeError</code>; use <code>str(42)</code> or an f-string.</li>
<li>It does not add newlines. For a list of values, join them: <code>"&#92;n".join(lines)</code>.</li>
<li><code>"w"</code> truncates the file the moment it is opened &ndash; even if you write nothing. Never open a file with <code>"w"</code> before you have finished reading it.</li>
<li>Choose <code>"a"</code> for logs and growing data; <code>"x"</code> when overwriting would be a mistake.</li>
<li>Call <code>f.flush()</code> to push buffered data to the OS immediately (e.g. for a live log); closing the file flushes automatically.</li>
</ul>
<h4>Safe update pattern</h4>
<p>To change a file: read everything &rarr; modify in memory &rarr; write the result. For important files write to a new file first and then replace the old one, so a crash cannot leave a half-written file.</p>`,
      examples: [
        {
          title: "write, writelines and append",
          code: String.raw`with open("shopping.txt", "w") as f:
    n = f.write("Milk\n")
    print("Characters written:", n)
    f.writelines(["Eggs\n", "Bread\n"])

with open("shopping.txt", "a") as f:
    f.write("Butter\n")
    print("Cheese", file=f)

with open("shopping.txt") as f:
    print(f.read())

# "w" overwrites
with open("shopping.txt", "w") as f:
    f.write("Only this remains\n")
print(open("shopping.txt").read())`,
          explanation: `<p>The first <code>write</code> returns 5. After append, the file has Milk, Eggs, Bread, Butter, Cheese on separate lines. Reopening in <code>"w"</code> mode wipes everything, so only "Only this remains" is printed at the end.</p>`
        },
        {
          title: "Common mistake: forgetting newlines; a simple log",
          code: String.raw`with open("bad.txt", "w") as f:
    f.write("red")
    f.write("green")
    f.write("blue")
print(open("bad.txt").read())

with open("good.txt", "w") as f:
    for color in ["red", "green", "blue"]:
        f.write(color + "\n")
print(open("good.txt").read().split())

for msg in ["start", "working", "stop"]:
    with open("app.log", "a") as f:
        print(msg, file=f)
print(open("app.log").read())`,
          explanation: `<p><code>write()</code> adds no newline, so the first file contains <code>redgreenblue</code>. Adding <code>"\\n"</code> fixes it: <code>['red', 'green', 'blue']</code>. The log is built by reopening in append mode each time; <code>print(..., file=f)</code> adds the newline automatically, giving three lines: start, working, stop.</p>`
        }
      ]
    },
    {
      title: "Closing Files and the with Statement",
      theory: `<p>Always <strong>close</strong> a file: closing flushes buffered data to disk and frees system resources. If an exception happens before <code>close()</code>, the file could remain open.</p>
<p>The <strong><code>with</code> statement</strong> (context manager) closes the file automatically at the end of the block &ndash; even if an error occurs. It is the recommended way:</p>
<pre>with open("data.txt") as f:
    text = f.read()
# f is closed here</pre>
<p>You can also use <code>try/finally</code> with <code>f.close()</code>. Check <code>f.closed</code> to see the state. Multiple files can be opened in one <code>with</code>: <code>with open(a) as x, open(b, "w") as y:</code>.</p><h4>Why with is the standard</h4>
<p>The <code>with</code> statement guarantees <code>f.close()</code> even if an exception occurs inside the block, so you never leak open files. After the block the variable still exists, but <code>f.closed</code> is <code>True</code> and reading raises <code>ValueError: I/O operation on closed file</code>.</p>
<ul>
<li>Do all the work with the file <strong>inside</strong> the block (or copy the data out). A frequent bug is reading <code>f</code> after the block.</li>
<li>You may open several files in one statement: <code>with open("a") as a, open("b", "w") as b:</code>.</li>
<li>Many other objects work with <code>with</code> too (locks, database connections, temporary directories) &ndash; anything that implements the context manager protocol.</li>
</ul>
<table>
<tr><th>Approach</th><th>Closes on error?</th><th>Lines of code</th></tr>
<tr><td><code>open()</code> + <code>close()</code></td><td>No</td><td>2 + risk</td></tr>
<tr><td><code>try / finally</code></td><td>Yes</td><td>4</td></tr>
<tr><td><code>with</code></td><td>Yes</td><td>1 &ndash; recommended</td></tr>
</table>`,
      examples: [
        {
          title: "with closes automatically",
          code: String.raw`with open("notes.txt", "w") as f:
    f.write("line A\nline B\n")
    print("Inside with, closed?", f.closed)
print("After with, closed?", f.closed)

# copy a file using two files at once
with open("notes.txt") as src, open("notes_copy.txt", "w") as dst:
    for line in src:
        dst.write(line.upper())
print(open("notes_copy.txt").read())

# try/finally equivalent
f = open("notes.txt")
try:
    print(f.readline().strip())
finally:
    f.close()
print("closed:", f.closed)

# error inside with: file still closed
try:
    with open("notes.txt") as f:
        1 / 0
except ZeroDivisionError:
    print("error, but closed =", f.closed)`,
          explanation: `<p>Prints <code>False</code> inside and <code>True</code> after. The copy converts text to upper case ("LINE A", "LINE B"). The try/finally version prints "line A" and <code>closed: True</code>. Even with a <code>ZeroDivisionError</code> inside <code>with</code>, the file ends up closed.</p>`
        },
        {
          title: "Load a file or create a default",
          code: String.raw`def load_or_create(name, default):
    try:
        with open(name) as f:
            return f.read()
    except FileNotFoundError:
        with open(name, "w") as f:
            f.write(default)
        return default

print(load_or_create("settings.txt", "theme=dark"))
print(load_or_create("settings.txt", "theme=light"))`,
          explanation: `<p>The first call finds no file, creates it with the default and returns <code>theme=dark</code>. The second call finds the file and returns its existing content (<code>theme=dark</code> again, the new default is ignored). This pattern is common for settings files.</p>`
        }
      ]
    },
    {
      title: "File Position, Encodings, Newlines and Large Files",
      theory: `<p>A file object remembers a <strong>position</strong> (an offset from the start). Reads and writes begin there and move it forward.</p>
<ul>
<li><code>f.tell()</code> &ndash; current position.</li>
<li><code>f.seek(offset, whence)</code> &ndash; move: <code>whence</code> 0 = from start (default), 1 = from current, 2 = from end. In <em>text</em> mode only <code>seek(0)</code>, <code>seek(0, 2)</code> and positions returned by <code>tell()</code> are guaranteed to work; use binary mode for arbitrary jumps.</li>
</ul>
<h4>Encodings</h4>
<p>Computers store bytes; an <strong>encoding</strong> says how characters become bytes. <strong>UTF-8</strong> is the universal standard (ASCII characters take 1 byte, "é" takes 2, "&#8377;" takes 3). Reading a file with the wrong encoding gives garbled text or <code>UnicodeDecodeError</code>. The <code>errors=</code> argument chooses a policy: <code>"strict"</code> (default, raise), <code>"replace"</code> (use a replacement character), <code>"ignore"</code> (drop).</p>
<h4>Newlines</h4>
<p>Windows uses <code>CR LF</code> as line end, Linux/macOS use <code>LF</code>. In text mode Python converts them: on reading, any style becomes <code>"&#92;n"</code> (<em>universal newlines</em>); on writing, <code>"&#92;n"</code> becomes the platform's ending. The <code>newline=</code> argument controls it: <code>newline=""</code> disables translation (needed for the csv module).</p>
<h4>Large files</h4>
<p>Never call <code>read()</code> on a file that may not fit in memory. Iterate line by line, read fixed-size chunks, or wrap the loop in a generator so the data is processed <em>lazily</em>, one piece at a time. Memory use then stays small, no matter the file size.</p>`,
      examples: [
        {
          title: "tell() and seek()",
          code: String.raw`with open("pos.txt", "w") as f:
    f.write("0123456789")

with open("pos.txt") as f:
    print(f.tell())
    print(f.read(3))
    print(f.tell())
    f.seek(7)
    print(f.read())
    f.seek(0)
    print(f.readline())

with open("pos.txt", "rb") as f:
    f.seek(-3, 2)          # 3 bytes before the end
    print(f.read())
    f.seek(2)
    f.seek(2, 1)           # 2 bytes forward from the current position
    print(f.tell(), f.read(2))`,
          explanation: `<p>Output: <code>0</code>, <code>012</code>, <code>3</code>; after <code>seek(7)</code> reading gives <code>789</code>; after rewinding <code>readline()</code> returns <code>0123456789</code>. In binary mode <code>seek(-3, 2)</code> reads <code>b'789'</code>; the two relative seeks land on position 4, so it prints <code>4 b'45'</code>.</p>`
        },
        {
          title: "Encodings and newlines",
          code: String.raw`text = "Café ₹"
with open("utf.txt", "w", encoding="utf-8") as f:
    f.write(text)

data = open("utf.txt", "rb").read()
print("characters:", len(text), "bytes:", len(data))

try:
    open("utf.txt", encoding="ascii").read()
except UnicodeDecodeError as e:
    print("ascii failed at byte", e.start)

print(len(open("utf.txt", encoding="ascii", errors="replace").read()))

with open("nl.txt", "w", newline="\r\n") as f:
    f.write("a\nb\n")
print(open("nl.txt", "rb").read())
print(repr(open("nl.txt").read()))
print(repr(open("nl.txt", newline="").read()))`,
          explanation: `<p>"Café ₹" has 6 characters but 9 bytes (é = 2 bytes, ₹ = 3 bytes). Reading it as ASCII fails at byte 3, where "é" begins: <code>ascii failed at byte 3</code>. With <code>errors="replace"</code> every undecodable byte becomes one replacement character, so the length is <code>9</code>. For newlines: the raw bytes are <code>b'a\\r\\nb\\r\\n'</code>; default text reading translates them to <code>'a\\nb\\n'</code>; <code>newline=""</code> keeps <code>'a\\r\\nb\\r\\n'</code>.</p>`
        },
        {
          title: "Processing a large file lazily",
          code: String.raw`with open("big.txt", "w", newline="\n") as f:
    for i in range(1, 100001):
        f.write(f"{i}\n")

def numbers(path):
    with open(path) as f:
        for line in f:
            yield int(line)

count = total = 0
for n in numbers("big.txt"):
    count += 1
    total += n
print(count, total)

size = 0
with open("big.txt", "rb") as f:
    while chunk := f.read(65536):
        size += len(chunk)
print(size, "bytes read in chunks")`,
          explanation: `<p>The generator yields one number at a time, so only one line is in memory. Output: <code>100000 5000050000</code> (the sum 1..100000). The chunked binary loop reads 64 KB at a time until <code>read</code> returns an empty bytes object: <code>588895 bytes read in chunks</code>.</p>`
        }
      ]
    },
    {
      title: "Working with Text Files",
      theory: `<p>Typical text-file tasks combine the tools above: counting lines and words, searching, transforming, and keeping a log. Remember that data read from files is always a <strong>string</strong>; convert with <code>int()</code>/<code>float()</code> when needed. Useful string methods: <code>strip()</code>, <code>split()</code>, <code>lower()</code>, <code>startswith()</code>.</p>
<p>The <code>os.path.exists(name)</code> function (from the <code>os</code> module) checks whether a file exists before opening.</p><h4>Typical text-file patterns</h4>
<ul>
<li><strong>Process line by line</strong>: <code>for line in f: line = line.strip(); if not line: continue</code> (skip blank lines).</li>
<li><strong>Key=value config</strong>: <code>key, _, value = line.partition("=")</code>.</li>
<li><strong>Numbers per line</strong>: convert with <code>int()</code>/<code>float()</code> inside <code>try/except ValueError</code>.</li>
<li><strong>Logs</strong>: append with <code>"a"</code> and a timestamp.</li>
<li><strong>Counting words</strong>: <code>text.split()</code> then a dictionary or <code>collections.Counter</code>.</li>
</ul>
<h4>Best practices</h4>
<ul>
<li>Always pass <code>encoding="utf-8"</code>, because the default depends on the operating system.</li>
<li>Check input data: files written by humans contain blank lines, extra spaces and mixed upper/lower case.</li>
<li>Remember that everything read is text &ndash; <code>"10" + "5"</code> is <code>"105"</code>, not 15.</li>
</ul>`,
      examples: [
        {
          title: "Word and line statistics",
          code: String.raw`import os

text = """Python is easy to learn
Python is powerful
Files are easy too
"""
with open("sample.txt", "w") as f:
    f.write(text)

lines = words = chars = 0
freq = {}
with open("sample.txt") as f:
    for line in f:
        lines += 1
        chars += len(line)
        for w in line.split():
            words += 1
            w = w.lower()
            freq[w] = freq.get(w, 0) + 1

print("Lines:", lines, "Words:", words, "Chars:", chars)
print("Most common:", max(freq, key=freq.get), freq[max(freq, key=freq.get)])
print("Exists?", os.path.exists("sample.txt"), os.path.exists("zzz.txt"))`,
          explanation: `<p>The sample has 3 lines and 11 words. Counting stops per line; the dictionary <code>freq</code> counts each lower-cased word. "python" (and "is", "easy") appear twice; <code>max</code> returns the first with the highest count, <code>python 2</code>. Then it prints <code>True False</code> for the existence checks.</p>`
        },
        {
          title: "Search and replace inside a file",
          code: String.raw`with open("story.txt", "w") as f:
    f.write("The cat sat.\nThe cat ran.\nA dog barked.\n")

with open("story.txt") as f:        # 1. read everything first
    text = f.read()

text = text.replace("cat", "fox")   # 2. change it in memory

with open("story.txt", "w") as f:   # 3. only now overwrite the file
    f.write(text)

print(open("story.txt").read())`,
          explanation: `<p>Files cannot be edited in place easily, so read, change in memory, then write back. Output: <code>The fox sat.</code>, <code>The fox ran.</code>, <code>A dog barked.</code> Mistake to avoid: opening with <code>"w"</code> <em>before</em> reading would erase the content first.</p>`
        }
      ]
    },
    {
      title: "Common File Errors and Robust Patterns",
      theory: `<p>File operations depend on the outside world, so they fail more often than pure calculations. All of these inherit from <code>OSError</code>:</p>
<table>
<tr><th>Exception</th><th>Typical cause</th></tr>
<tr><td><code>FileNotFoundError</code></td><td>wrong name/path, or missing folder when writing</td></tr>
<tr><td><code>FileExistsError</code></td><td>mode <code>"x"</code> or <code>os.mkdir</code> on an existing path</td></tr>
<tr><td><code>PermissionError</code></td><td>read-only file, protected folder, file locked by another program</td></tr>
<tr><td><code>IsADirectoryError</code> / <code>NotADirectoryError</code></td><td>file operation on a folder (or the reverse)</td></tr>
<tr><td><code>UnicodeDecodeError</code> (a <code>ValueError</code>)</td><td>file is not valid text in the chosen encoding</td></tr>
<tr><td><code>ValueError</code></td><td>using a file after it was closed</td></tr>
<tr><td><code>io.UnsupportedOperation</code></td><td>writing to a file opened for reading, or the reverse</td></tr>
</table>
<h4>Robust patterns</h4>
<ul>
<li>Prefer <strong>EAFP</strong>: just <code>try</code> to open and handle <code>FileNotFoundError</code>, instead of checking <code>os.path.exists()</code> first (the file could vanish in between).</li>
<li>Catch specific errors first, then the parent <code>OSError</code> as a safety net.</li>
<li>Give users a clear message with the file name; use <code>e.filename</code> and <code>e.strerror</code> from the exception.</li>
<li>Create missing folders before writing: <code>os.makedirs(folder, exist_ok=True)</code>.</li>
</ul>`,
      examples: [
        {
          title: "Handling the usual suspects",
          code: String.raw`import os
os.makedirs("folder", exist_ok=True)

def attempt(label, action):
    try:
        action()
    except FileNotFoundError as e:
        print(label, "-> FileNotFoundError:", e.filename)
    except FileExistsError:
        print(label, "-> FileExistsError")
    except (IsADirectoryError, PermissionError):
        print(label, "-> cannot open a directory as a file")
    except OSError as e:
        print(label, "-> other OS error:", type(e).__name__)
    else:
        print(label, "-> worked")

attempt("read missing", lambda: open("nope.txt"))
attempt("create existing", lambda: open("folder", "x"))
attempt("open folder", lambda: open("folder"))
attempt("write in missing dir", lambda: open("no_such_dir/f.txt", "w"))
os.rmdir("folder")`,
          explanation: `<p>Output: <code>read missing -> FileNotFoundError: nope.txt</code>; <code>create existing -> FileExistsError</code>; <code>open folder -> cannot open a directory as a file</code> (Linux/Pyodide raises <code>IsADirectoryError</code>, Windows raises <code>PermissionError</code> &ndash; both are handled by the same clause); and <code>write in missing dir -> FileNotFoundError: no_such_dir/f.txt</code>, because "w" creates files, not folders.</p>`
        },
        {
          title: "A robust text reader",
          code: String.raw`with open("good.txt", "w", encoding="utf-8") as f:
    f.write("héllo")
with open("bad.bin", "wb") as f:
    f.write(b"\xff\xfe\x00 not text")

def read_text_safe(path):
    try:
        with open(path, encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "<missing file>"
    except UnicodeDecodeError:
        return "<not valid UTF-8 text>"
    except OSError as e:
        return f"<OS problem: {type(e).__name__}>"

for name in ["good.txt", "bad.bin", "ghost.txt"]:
    print(name, "->", read_text_safe(name))`,
          explanation: `<p>The same function handles three situations: <code>good.txt -> héllo</code>, <code>bad.bin -> &lt;not valid UTF-8 text&gt;</code> (the byte <code>0xFF</code> can never start a UTF-8 character), and <code>ghost.txt -> &lt;missing file&gt;</code>.</p>`
        },
        {
          title: "Common mistakes: wrong mode and closed file",
          code: String.raw`with open("ro.txt", "w") as f:
    f.write("data")

f = open("ro.txt")            # opened for reading only
try:
    f.write("more")
except OSError as e:
    print(type(e).__name__, "-", e)
f.close()

try:
    f.read()
except ValueError as e:
    print(type(e).__name__, "-", e)

with open("ro.txt") as g:
    pass
try:
    g.read()
except ValueError:
    print("g is closed after the with block:", g.closed)`,
          explanation: `<p>Writing to a file opened with <code>"r"</code> raises <code>UnsupportedOperation - not writable</code>. Reading after <code>close()</code> raises <code>ValueError - I/O operation on closed file.</code>. The same happens for a file object used after its <code>with</code> block: <code>g is closed after the with block: True</code>.</p>`
        }
      ]
    },
    {
      title: "Paths with pathlib",
      theory: `<p><code>pathlib</code> (standard library) represents paths as <strong>objects</strong> instead of plain strings. It works on Windows, macOS and Linux alike and replaces most of <code>os.path</code>.</p>
<table>
<tr><th>Task</th><th><code>os.path</code> / old style</th><th><code>pathlib</code></th></tr>
<tr><td>Join parts</td><td><code>os.path.join("a", "b.txt")</code></td><td><code>Path("a") / "b.txt"</code></td></tr>
<tr><td>File name</td><td><code>os.path.basename(p)</code></td><td><code>p.name</code></td></tr>
<tr><td>Extension</td><td><code>os.path.splitext(p)[1]</code></td><td><code>p.suffix</code></td></tr>
<tr><td>Folder of a file</td><td><code>os.path.dirname(p)</code></td><td><code>p.parent</code></td></tr>
<tr><td>Exists?</td><td><code>os.path.exists(p)</code></td><td><code>p.exists()</code></td></tr>
<tr><td>Read all text</td><td><code>open(p).read()</code></td><td><code>p.read_text()</code></td></tr>
<tr><td>List folder</td><td><code>os.listdir(p)</code></td><td><code>p.iterdir()</code>, <code>p.glob("*.txt")</code></td></tr>
</table>
<ul>
<li>Useful properties: <code>name</code>, <code>stem</code> (name without suffix), <code>suffix</code>, <code>parent</code>, <code>parts</code>.</li>
<li>Useful methods: <code>exists()</code>, <code>is_file()</code>, <code>is_dir()</code>, <code>mkdir(parents=True, exist_ok=True)</code>, <code>read_text()</code>, <code>write_text()</code>, <code>read_bytes()</code>, <code>write_bytes()</code>, <code>rename()</code>, <code>unlink()</code>, <code>rmdir()</code>, <code>glob()</code>, <code>rglob()</code> (recursive), <code>resolve()</code> (absolute path), <code>with_suffix()</code>.</li>
<li><code>Path.cwd()</code> is the working directory, <code>Path.home()</code> the user's home folder.</li>
<li>Path objects can be passed straight to <code>open()</code>.</li>
</ul>`,
      examples: [
        {
          title: "Building and inspecting paths",
          code: String.raw`from pathlib import Path

p = Path("data") / "reports" / "sales_2024.csv"
print(p.as_posix())
print(p.name, "|", p.stem, "|", p.suffix)
print(p.parent.as_posix(), "|", p.parts)
print(p.with_suffix(".json").name)
print(p.exists())
print(Path("a/b") / Path("c.txt") == Path("a") / "b" / "c.txt")`,
          explanation: `<p>The <code>/</code> operator joins parts. Output: <code>data/reports/sales_2024.csv</code>; <code>sales_2024.csv | sales_2024 | .csv</code>; <code>data/reports | ('data', 'reports', 'sales_2024.csv')</code>; <code>sales_2024.json</code>; <code>False</code> (nothing was created); and <code>True</code> because both ways build the same path. (<code>as_posix()</code> prints forward slashes on every platform.)</p>`
        },
        {
          title: "Files and folders with pathlib",
          code: String.raw`from pathlib import Path

base = Path("pl_demo")
(base / "sub").mkdir(parents=True, exist_ok=True)
(base / "a.txt").write_text("alpha")
(base / "b.log").write_text("log")
(base / "sub" / "c.txt").write_text("gamma")

print(sorted(p.name for p in base.iterdir()))
print(sorted(p.name for p in base.glob("*.txt")))
print(sorted(p.as_posix() for p in base.rglob("*.txt")))
print((base / "a.txt").read_text(), (base / "b.log").stat().st_size)
print((base / "sub").is_dir(), (base / "a.txt").is_file())

(base / "b.log").rename(base / "b.txt")
print(sorted(p.name for p in base.glob("*.txt")))

for p in sorted(base.rglob("*"), reverse=True):    # children before parents
    p.unlink() if p.is_file() else p.rmdir()
base.rmdir()
print(base.exists())`,
          explanation: `<p>Output: <code>['a.txt', 'b.log', 'sub']</code> (everything directly inside); <code>['a.txt']</code> (<code>glob</code> is not recursive); <code>['pl_demo/a.txt', 'pl_demo/sub/c.txt']</code> (<code>rglob</code> searches sub-folders); <code>alpha 3</code>; <code>True True</code>; after renaming, <code>['a.txt', 'b.txt']</code>; finally everything is removed and <code>False</code> is printed.</p>`
        }
      ]
    },
    {
      title: "Working with Directories: os, glob and shutil",
      theory: `<p>Besides single files, programs often need to list, search, copy and delete whole folders.</p>
<table>
<tr><th>Module</th><th>Functions</th><th>Purpose</th></tr>
<tr><td><code>os</code></td><td><code>getcwd()</code>, <code>chdir()</code>, <code>listdir()</code>, <code>mkdir()</code>, <code>makedirs()</code>, <code>remove()</code>, <code>rmdir()</code>, <code>rename()</code>, <code>stat()</code>, <code>scandir()</code>, <code>walk()</code></td><td>basic file-system operations</td></tr>
<tr><td><code>os.path</code></td><td><code>join</code>, <code>exists</code>, <code>isfile</code>, <code>isdir</code>, <code>getsize</code>, <code>splitext</code></td><td>path strings and checks</td></tr>
<tr><td><code>glob</code></td><td><code>glob("*.txt")</code>, <code>glob("**/*.py", recursive=True)</code></td><td>find files by wildcard pattern</td></tr>
<tr><td><code>shutil</code></td><td><code>copy</code>, <code>copy2</code>, <code>copytree</code>, <code>move</code>, <code>rmtree</code>, <code>make_archive</code></td><td>high-level copy / move / delete of files and trees</td></tr>
</table>
<ul>
<li><code>os.walk(top)</code> yields <code>(folder, subfolders, files)</code> for every folder in the tree &ndash; the standard way to process a whole directory tree.</li>
<li><code>os.remove</code> only deletes files; <code>os.rmdir</code> only empty folders; <code>shutil.rmtree</code> deletes a folder <strong>with everything inside</strong> &ndash; irreversible, so double-check the path.</li>
<li><code>os.listdir</code> returns names in arbitrary order: wrap it in <code>sorted()</code> when order matters.</li>
</ul>`,
      examples: [
        {
          title: "Walking a directory tree",
          code: String.raw`import os

files = {
    "proj/readme.md": "# Project",
    "proj/src/main.py": "print('hi')",
    "proj/src/utils/helpers.py": "x = 1",
    "proj/docs/guide.txt": "guide",
}
for path, text in files.items():
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(text)

for root, dirs, names in os.walk("proj"):
    dirs.sort()
    level = root.count(os.sep)
    print("  " * level + os.path.basename(root) + "/", sorted(names))`,
          explanation: `<p><code>os.walk</code> visits each folder; sorting <code>dirs</code> in place fixes the visiting order. Output (indentation shows depth):</p><pre>proj/ ['readme.md']
  docs/ ['guide.txt']
  src/ ['main.py']
    utils/ ['helpers.py']</pre>`
        },
        {
          title: "glob and shutil: find, copy, move, delete",
          code: String.raw`import glob, shutil, os

for path in ["proj/readme.md", "proj/src/main.py", "proj/src/utils/helpers.py", "proj/docs/guide.txt"]:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write("demo")

print(sorted(p.replace(os.sep, "/") for p in glob.glob("proj/**/*.py", recursive=True)))
print([p.replace(os.sep, "/") for p in glob.glob("proj/*.md")])

shutil.copy("proj/readme.md", "proj/docs/readme_copy.md")
shutil.copytree("proj", "proj_backup")
shutil.move("proj_backup", "proj_moved")
print(sorted(os.listdir("proj_moved")))
print(sorted(os.listdir("proj_moved/docs")))

shutil.rmtree("proj_moved")
shutil.rmtree("proj")
print(os.path.exists("proj"), os.path.exists("proj_moved"))`,
          explanation: `<p>The example first creates its own small tree. Output: the recursive pattern finds <code>['proj/src/main.py', 'proj/src/utils/helpers.py']</code>; <code>glob("proj/*.md")</code> finds <code>['proj/readme.md']</code>; after copying and moving the tree, <code>['docs', 'readme.md', 'src']</code> and <code>['guide.txt', 'readme_copy.md']</code>; finally <code>rmtree</code> removes both trees and <code>False False</code> is printed.</p>`
        },
        {
          title: "File information: size and type",
          code: String.raw`import os

os.makedirs("info", exist_ok=True)
for name, size in [("small.bin", 10), ("big.bin", 2048)]:
    with open(os.path.join("info", name), "wb") as f:
        f.write(bytes(size))
os.makedirs("info/sub", exist_ok=True)

with os.scandir("info") as entries:
    for entry in sorted(entries, key=lambda e: e.name):
        kind = "dir " if entry.is_dir() else "file"
        size = entry.stat().st_size if entry.is_file() else "-"
        print(kind, entry.name, size)

total = sum(os.path.getsize(os.path.join("info", n)) for n in os.listdir("info") if os.path.isfile(os.path.join("info", n)))
print("total bytes:", total)

import shutil
shutil.rmtree("info")`,
          explanation: `<p><code>scandir</code> gives entries with type and size information without extra calls. Output: <code>file big.bin 2048</code>, <code>file small.bin 10</code>, <code>dir  sub -</code>, then <code>total bytes: 2058</code>.</p>`
        }
      ]
    },
    {
      title: "CSV Files (csv module)",
      theory: `<p><strong>CSV</strong> (Comma-Separated Values) stores tables as text: one row per line, columns separated by commas. Do not split lines by hand &ndash; fields can contain commas or quotes. Use the <code>csv</code> module.</p>
<ul>
<li><code>csv.writer(f)</code> with <code>writerow()</code> / <code>writerows()</code>.</li>
<li><code>csv.reader(f)</code> yields each row as a list of strings.</li>
<li><code>csv.DictWriter</code> / <code>csv.DictReader</code> work with dictionaries keyed by column headers &ndash; very readable.</li>
<li>Open CSV files with <code>newline=""</code> to avoid blank lines on Windows.</li>
</ul><h4>Why not just split on commas?</h4>
<p>CSV fields can contain commas, quotes and even newlines (<code>"Smith, John"</code>). The <code>csv</code> module handles quoting for you in both directions. It also supports other delimiters (tab, semicolon) through <code>delimiter=</code>.</p>
<table>
<tr><th>Tool</th><th>Row type</th><th>Header handling</th></tr>
<tr><td><code>csv.reader</code></td><td>list of strings</td><td>you skip the header with <code>next(reader)</code></td></tr>
<tr><td><code>csv.DictReader</code></td><td>dict (column name &rarr; value)</td><td>first row becomes the keys</td></tr>
<tr><td><code>csv.writer</code></td><td>writes lists/tuples</td><td>you write the header row yourself</td></tr>
<tr><td><code>csv.DictWriter</code></td><td>writes dicts</td><td><code>writeheader()</code></td></tr>
</table>
<ul>
<li>Open CSV files with <code>newline=""</code> (otherwise Windows may add blank lines).</li>
<li>All values come back as <strong>strings</strong>: convert numbers yourself.</li>
<li>Use <code>quoting=csv.QUOTE_ALL</code> to wrap every field in quotes, and <code>encoding="utf-8-sig"</code> for files exported from Excel with a BOM.</li>
<li>For large analysis work, the third-party <code>pandas</code> library is the usual next step.</li>
</ul>`,
      examples: [
        {
          title: "Writing and reading CSV",
          code: String.raw`import csv

rows = [
    ["name", "age", "city"],
    ["Asha", 30, "Pune"],
    ["Ben", 25, "New York, USA"],
]
with open("people.csv", "w", newline="") as f:
    csv.writer(f).writerows(rows)

print(open("people.csv").read())

with open("people.csv", newline="") as f:
    for row in csv.reader(f):
        print(row)

with open("people.csv", newline="") as f:
    for rec in csv.DictReader(f):
        print(rec["name"], "is", rec["age"], "from", rec["city"])

with open("scores.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["student", "score"])
    w.writeheader()
    w.writerow({"student": "Asha", "score": 91})
    w.writerow({"student": "Ben", "score": 78})
print(open("scores.csv").read())`,
          explanation: `<p>The raw CSV shows <code>"New York, USA"</code> automatically quoted because it contains a comma. <code>csv.reader</code> gives lists such as <code>['Asha', '30', 'Pune']</code> (all strings). <code>DictReader</code> uses the header row as keys. <code>DictWriter</code> produces <code>student,score</code> then two data rows.</p>`
        },
        {
          title: "Totals from a CSV and custom delimiters",
          code: String.raw`import csv

rows = [["item", "qty", "price"], ["pen", 10, 1.5], ["book", 3, 12.0], ["bag", 1, 25.0]]
with open("sales.csv", "w", newline="") as f:
    csv.writer(f).writerows(rows)

total = 0
with open("sales.csv", newline="") as f:
    reader = csv.reader(f)
    header = next(reader)            # skip the header row
    for item, qty, price in reader:
        total += int(qty) * float(price)
print(header, total)

with open("semi.csv", "w", newline="") as f:
    csv.writer(f, delimiter=";").writerow(["a", "b c", "d;e"])
print(repr(open("semi.csv", newline="").read()))`,
          explanation: `<p><code>next(reader)</code> consumes the header. Every value is a string, so we convert with <code>int()</code> and <code>float()</code>; total = 15.0 + 36.0 + 25.0, printing <code>['item', 'qty', 'price'] 76.0</code>. With <code>delimiter=";"</code> the field containing a semicolon is quoted: <code>'a;b c;"d;e"\\r\\n'</code>.</p>`
        }
      ]
    },
    {
      title: "JSON Files (json module)",
      theory: `<p><strong>JSON</strong> is a popular text format for structured data, used by web APIs and config files. It maps nicely to Python: objects &harr; <code>dict</code>, arrays &harr; <code>list</code>, strings &harr; <code>str</code>, numbers &harr; <code>int/float</code>, <code>true/false/null</code> &harr; <code>True/False/None</code>.</p>
<table>
<tr><th>Function</th><th>Purpose</th></tr>
<tr><td><code>json.dump(obj, f)</code></td><td>write Python object to a file</td></tr>
<tr><td><code>json.load(f)</code></td><td>read a file into a Python object</td></tr>
<tr><td><code>json.dumps(obj)</code></td><td>object &rarr; JSON string</td></tr>
<tr><td><code>json.loads(s)</code></td><td>JSON string &rarr; object</td></tr>
</table>
<p>Use <code>indent=4</code> for pretty output. Tuples become lists; dictionary keys become strings.</p><h4>json.dump / dumps options</h4>
<table>
<tr><th>Option</th><th>Effect</th></tr>
<tr><td><code>indent=2</code></td><td>pretty-printed output</td></tr>
<tr><td><code>sort_keys=True</code></td><td>keys in alphabetical order (stable diffs)</td></tr>
<tr><td><code>ensure_ascii=False</code></td><td>keep non-English letters instead of escape codes</td></tr>
<tr><td><code>separators=(",", ":")</code></td><td>most compact output</td></tr>
<tr><td><code>default=func</code></td><td>function called for objects JSON cannot store (dates, sets, your classes)</td></tr>
</table>
<h4>Rules and gotchas</h4>
<ul>
<li>JSON supports only strings, numbers, booleans, <code>null</code>, arrays and objects. A <code>set</code>, <code>datetime</code> or custom class raises <code>TypeError</code> unless you supply <code>default=</code>.</li>
<li>Object keys must be strings; <code>{1: "a"}</code> comes back as <code>{"1": "a"}</code>.</li>
<li>Invalid JSON raises <code>json.JSONDecodeError</code> (a <code>ValueError</code>) &ndash; catch it when reading files you do not control.</li>
<li>JSON is human-readable and works across languages; <code>pickle</code> is Python-only and unsafe for untrusted data.</li>
</ul>`,
      examples: [
        {
          title: "Saving and loading JSON",
          code: String.raw`import json

student = {
    "name": "Asha",
    "age": 21,
    "courses": ["Python", "Maths"],
    "active": True,
    "address": None,
}
with open("student.json", "w") as f:
    json.dump(student, f, indent=4)

print(open("student.json").read())

with open("student.json") as f:
    loaded = json.load(f)
print(loaded["courses"][0], type(loaded))

text = json.dumps(student)
print(text)
print(json.loads('{"x": [1, 2, 3], "ok": false}'))`,
          explanation: `<p>The file is pretty-printed with 4-space indentation; <code>True</code> becomes <code>true</code> and <code>None</code> becomes <code>null</code>. Loading returns a normal dict, so it prints <code>Python &lt;class 'dict'&gt;</code>. <code>dumps</code> returns a one-line string; <code>loads</code> converts <code>false</code> back to <code>False</code>.</p>`
        },
        {
          title: "JSON gotchas: tuples, keys, bad input",
          code: String.raw`import json

data = {"id": 1, "point": (3, 4), 5: "five", "nested": {"ok": True, "tags": ["a", "b"]}}
text = json.dumps(data)
print(text)

back = json.loads(text)
print(back["point"], type(back["point"]).__name__)
print(list(back.keys()))
print(json.dumps({"b": 2, "a": 1}, sort_keys=True))

try:
    json.loads("{'bad': 1}")
except json.JSONDecodeError as e:
    print("Invalid JSON:", e.msg)`,
          explanation: `<p>The tuple <code>(3, 4)</code> is saved as the array <code>[3, 4]</code> and loads back as a <em>list</em>; the integer key <code>5</code> becomes the string <code>"5"</code>. <code>sort_keys=True</code> gives <code>{"a": 1, "b": 2}</code>. JSON requires double quotes, so single quotes raise <code>JSONDecodeError</code> (message: Expecting property name enclosed in double quotes).</p>`
        },
        {
          title: "JSON options: default, sort_keys, ensure_ascii, separators",
          code: String.raw`import json, datetime

data = {"name": "Zoë", "when": datetime.date(2024, 5, 1), "tags": {"b", "a"}, "n": 1}

def encode(obj):
    if isinstance(obj, datetime.date):
        return obj.isoformat()
    if isinstance(obj, set):
        return sorted(obj)
    raise TypeError(f"cannot serialise {type(obj).__name__}")

print(json.dumps(data, default=encode, sort_keys=True))
print(json.dumps(data, default=encode, sort_keys=True, ensure_ascii=False))
print(json.dumps({"a": [1, 2], "b": None}, separators=(",", ":")))
print(json.dumps({"a": [1, 2]}, indent=2))

try:
    json.dumps(data)
except TypeError as e:
    print("TypeError:", e)`,
          explanation: `<p>The <code>default</code> function converts the date to text and the set to a sorted list. First line: <code>{"n": 1, "name": "Zo&#92;u00eb", "tags": ["a", "b"], "when": "2024-05-01"}</code> (non-ASCII escaped). Second line keeps the real letter: <code>"name": "Zoë"</code>. Third: compact <code>{"a":[1,2],"b":null}</code>. Fourth is pretty-printed over four lines. Without <code>default</code> the date fails: <code>TypeError: Object of type date is not JSON serializable</code>.</p>`
        }
      ]
    },
    {
      title: "Binary Files",
      theory: `<p>Binary files contain raw <strong>bytes</strong> rather than text: images, audio, executables, zip files. Open them with <code>"rb"</code>, <code>"wb"</code> or <code>"ab"</code>. Reading returns a <code>bytes</code> object (not <code>str</code>), and writing needs bytes (or a <code>bytearray</code>). No newline translation or encoding occurs.</p>
<ul>
<li>Convert text &harr; bytes with <code>"text".encode("utf-8")</code> and <code>data.decode("utf-8")</code>.</li>
<li>Copy any file safely by reading and writing in binary mode, in chunks for big files.</li>
<li>The <code>pickle</code> module stores Python objects in binary files (only unpickle data you trust).</li>
</ul><h4>Working with bytes</h4>
<ul>
<li>A <code>bytes</code> object is an immutable sequence of integers 0&ndash;255; a <code>bytearray</code> is the mutable version. Indexing gives an <em>int</em>: <code>b"A"[0] == 65</code>.</li>
<li>In binary mode <code>seek(offset, whence)</code> supports all three starting points: 0 = start, 1 = current, 2 = end (e.g. <code>f.seek(-4, 2)</code> reads the last four bytes).</li>
<li>Many file formats start with a "magic number" you can check: PNG files begin with the bytes <code>89 50 4E 47</code>, ZIP files with <code>PK</code>.</li>
<li>The <code>struct</code> module packs numbers into fixed binary layouts; <code>pickle</code> stores whole Python objects (see the later topic and its safety warning).</li>
<li>Read big binary files in chunks (<code>f.read(65536)</code>) instead of all at once.</li>
</ul>
<p>Common mistakes: writing a <code>str</code> to a <code>"wb"</code> file (<code>TypeError</code>; use <code>.encode()</code>), or opening an image in text mode (corrupts the data).</p>`,
      examples: [
        {
          title: "Writing, reading and copying bytes",
          code: String.raw`data = bytes([72, 101, 108, 108, 111, 0, 255])
with open("data.bin", "wb") as f:
    f.write(data)

with open("data.bin", "rb") as f:
    content = f.read()
print(content, type(content), len(content))
print(list(content))

# copy in chunks
with open("data.bin", "rb") as src, open("copy.bin", "wb") as dst:
    while True:
        chunk = src.read(3)
        if not chunk:
            break
        dst.write(chunk)
print(open("copy.bin", "rb").read() == data)

# text <-> bytes
b = "Café".encode("utf-8")
print(b, b.decode("utf-8"))

import pickle
with open("obj.pkl", "wb") as f:
    pickle.dump({"a": [1, 2, 3]}, f)
with open("obj.pkl", "rb") as f:
    print(pickle.load(f))`,
          explanation: `<p>The bytes print as <code>b'Hello\\x00\\xff'</code> with length 7, and as a list of integers 72...255. The chunked copy prints <code>True</code> because both files are identical. <code>"Café"</code> encodes to <code>b'Caf\\xc3\\xa9'</code> (é takes 2 bytes). Pickle round-trips the dictionary.</p>`
        },
        {
          title: "Fixed-size binary records with struct",
          code: String.raw`import struct

records = [(1, "Asha", 91.5), (2, "Ben", 78.25)]
fmt = "<i10sd"                 # int, 10 bytes of text, double
size = struct.calcsize(fmt)
print("Record size:", size)

with open("scores.dat", "wb") as f:
    for rid, name, score in records:
        f.write(struct.pack(fmt, rid, name.encode(), score))

with open("scores.dat", "rb") as f:
    while True:
        chunk = f.read(size)
        if not chunk:
            break
        rid, name, score = struct.unpack(fmt, chunk)
        print(rid, name.rstrip(b"\x00").decode(), score)`,
          explanation: `<p><code>struct</code> packs Python values into exact byte layouts. Each record is 4 + 10 + 8 = 22 bytes, so we read 22 bytes at a time and unpack them. Output: <code>Record size: 22</code>, <code>1 Asha 91.5</code>, <code>2 Ben 78.25</code>. Text is padded with zero bytes, which we strip off.</p>`
        }
      ]
    },
    {
      title: "Pickle and Temporary Files",
      theory: `<h4>pickle</h4>
<p><code>pickle</code> serialises almost any Python object (lists, dicts, sets, your own classes) into bytes: <code>pickle.dump(obj, f)</code> / <code>pickle.load(f)</code> with files opened in <code>"wb"</code>/<code>"rb"</code>; <code>dumps</code>/<code>loads</code> work with bytes in memory.</p>
<table>
<tr><th></th><th>JSON</th><th>pickle</th></tr>
<tr><td>Format</td><td>text</td><td>binary</td></tr>
<tr><td>Readable by humans / other languages</td><td>Yes</td><td>No &ndash; Python only</td></tr>
<tr><td>Supports sets, custom classes, tuples</td><td>No (needs <code>default=</code>)</td><td>Yes</td></tr>
<tr><td>Safe with untrusted data</td><td>Yes</td><td><strong>NO</strong></td></tr>
</table>
<p><strong>Security warning:</strong> unpickling can execute arbitrary code. Never load a pickle file received from an unknown source. Pickles may also break when your class definition changes. Use JSON or CSV for data you share.</p>
<h4>tempfile</h4>
<p>The <code>tempfile</code> module creates temporary files and folders with unique names that are removed automatically: <code>TemporaryDirectory()</code> (a folder deleted when the <code>with</code> block ends), <code>NamedTemporaryFile()</code>, <code>mkstemp()</code>. Ideal for tests and intermediate results. Passing <code>dir="."</code> places them in the current folder instead of the system temp folder.</p>`,
      examples: [
        {
          title: "Pickle round trip with a custom class",
          code: String.raw`import pickle

class Player:
    def __init__(self, name, score):
        self.name = name
        self.score = score
    def __repr__(self):
        return f"Player({self.name!r}, {self.score})"

data = {"players": [Player("Asha", 10), Player("Ben", 7)], "tags": {"b", "a"}, "point": (1, 2)}

with open("game.pkl", "wb") as f:
    pickle.dump(data, f)
with open("game.pkl", "rb") as f:
    loaded = pickle.load(f)

print(loaded["players"])
print(loaded["point"], sorted(loaded["tags"]))
print(type(pickle.dumps(data)).__name__, loaded is data)`,
          explanation: `<p>Objects come back as real <code>Player</code> instances, a tuple stays a tuple and a set stays a set. Output: <code>[Player('Asha', 10), Player('Ben', 7)]</code>, <code>(1, 2) ['a', 'b']</code>, <code>bytes False</code> (an equal copy, not the same object).</p>`
        },
        {
          title: "JSON versus pickle",
          code: String.raw`import json, pickle

data = {"ids": {3, 1, 2}}
try:
    json.dumps(data)
except TypeError as e:
    print("JSON:", e)

print("JSON with default:", json.dumps(data, default=sorted))

blob = pickle.dumps(data)
print("pickle restored:", pickle.loads(blob) == data)`,
          explanation: `<p>JSON cannot store a set: <code>JSON: Object of type set is not JSON serializable</code>. With a <code>default</code> function it becomes a list: <code>JSON with default: {"ids": [1, 2, 3]}</code>, but it will come back as a list, not a set. Pickle keeps the exact type: <code>pickle restored: True</code>.</p>`
        },
        {
          title: "Temporary directories and files",
          code: String.raw`import tempfile, os

with tempfile.TemporaryDirectory(dir=".") as tmp:
    path = os.path.join(tmp, "scratch.txt")
    with open(path, "w") as f:
        f.write("temporary data")
    print(os.path.exists(path), os.path.basename(path))
print("folder removed after the block:", not os.path.exists(tmp))

with tempfile.NamedTemporaryFile("w+", dir=".", suffix=".txt") as tf:
    tf.write("hello")
    tf.seek(0)
    print(tf.read(), tf.name.endswith(".txt"))
    name = tf.name
print("file removed:", not os.path.exists(name))`,
          explanation: `<p>Output: <code>True scratch.txt</code>, then <code>folder removed after the block: True</code>. The named temporary file is readable inside the block: <code>hello True</code>, and is deleted when the block ends: <code>file removed: True</code>.</p>`
        }
      ]
    }
  ],
  exercises: [
    {
      title: "[Writing] Write and read a file",
      problem: `<p>Write the three lines "apple", "banana", "cherry" to <code>fruits.txt</code>, then read the file and print its contents.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Use <code>with open("fruits.txt", "w") as f:</code> and remember the <code>\\n</code> after each fruit.</p>`,
      solution: String.raw`with open("fruits.txt", "w") as f:
    f.write("apple\nbanana\ncherry\n")

with open("fruits.txt") as f:
    print(f.read())`
    },
    {
      title: "[Appending] Append lines",
      problem: `<p>Create <code>log.txt</code> with one line "Start". Then append "Step 1" and "Step 2" using append mode, and print the file with line numbers.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Mode <code>"a"</code> appends. Use <code>enumerate(f, 1)</code> to number lines.</p>`,
      solution: String.raw`with open("log.txt", "w") as f:
    f.write("Start\n")

with open("log.txt", "a") as f:
    f.write("Step 1\n")
    f.write("Step 2\n")

with open("log.txt") as f:
    for i, line in enumerate(f, 1):
        print(i, line.strip())`
    },
    {
      title: "[readline] writelines and readline",
      problem: `<p>Use <code>writelines()</code> to write the numbers 1 to 5 (one per line) to <code>nums.txt</code>. Then read it using <code>readline()</code> in a loop (until empty string) and print the sum of the numbers.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Build the list with <code>[str(i) + "\\n" for i in range(1, 6)]</code>. In the loop <code>while True: line = f.readline(); if not line: break</code>.</p>`,
      solution: String.raw`with open("nums.txt", "w") as f:
    f.writelines([str(i) + "\n" for i in range(1, 6)])

total = 0
with open("nums.txt") as f:
    while True:
        line = f.readline()
        if not line:
            break
        total += int(line)
print("Sum:", total)`
    },
    {
      title: "[Text files] Count lines, words, characters",
      problem: `<p>Create a file with the text "the quick brown fox
jumps over
the lazy dog" and print the number of lines, words and characters (excluding newline characters).</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Use <code>readlines()</code>, <code>split()</code> and <code>len()</code>.</p>`,
      solution: String.raw`with open("fox.txt", "w") as f:
    f.write("the quick brown fox\njumps over\nthe lazy dog")

with open("fox.txt") as f:
    lines = f.read().splitlines()

words = sum(len(l.split()) for l in lines)
chars = sum(len(l) for l in lines)
print("Lines:", len(lines))
print("Words:", words)
print("Characters:", chars)`
    },
    {
      title: "[File position] Predict the output",
      problem: `<p>Work out the values of <code>a</code>, <code>b</code>, <code>pos</code> and <code>c</code> without running the code, then fill in <code>expected</code> and verify with <code>assert</code>.</p>`,
      starter: String.raw`with open("p.txt", "w") as f:
    f.write("ABCDEFGHIJ")

f = open("p.txt")
a = f.read(2)
f.seek(5)
b = f.read(3)
pos = f.tell()
f.seek(0)
c = f.readline()
f.close()

expected = ()          # fill in as a tuple: (a, b, pos, c)
print(a, b, pos, c)
`,
      hint: `<p>Positions count characters from 0: A=0, B=1, ... F=5. After reading 3 characters from position 5 the position is 8.</p>`,
      solution: String.raw`with open("p.txt", "w") as f:
    f.write("ABCDEFGHIJ")

f = open("p.txt")
a = f.read(2)
f.seek(5)
b = f.read(3)
pos = f.tell()
f.seek(0)
c = f.readline()
f.close()

expected = ("AB", "FGH", 8, "ABCDEFGHIJ")
assert (a, b, pos, c) == expected
print(a, b, pos, c)`
    },
    {
      title: "[Searching] Find lines containing a word",
      problem: `<p>Write a file with several lines about programming languages (at least 4 lines, some containing "Python"). Print only the lines that contain "Python" (case-insensitive) with their line numbers.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Compare <code>"python" in line.lower()</code> while enumerating the file.</p>`,
      solution: String.raw`lines = [
    "Python is great for beginners",
    "Java is widely used",
    "I love python programming",
    "C is a low-level language",
]
with open("langs.txt", "w") as f:
    f.write("\n".join(lines) + "\n")

with open("langs.txt") as f:
    for n, line in enumerate(f, 1):
        if "python" in line.lower():
            print(n, line.strip())`
    },
    {
      title: "[File errors] Safe file reader",
      problem: `<p>Write <code>read_file(name)</code> that returns the contents of a file, or prints "File not found: name" and returns an empty string if the file doesn't exist. Test with an existing file and with "missing.txt".</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Catch <code>FileNotFoundError</code> around the <code>open</code>.</p>`,
      solution: String.raw`def read_file(name):
    try:
        with open(name) as f:
            return f.read()
    except FileNotFoundError:
        print("File not found:", name)
        return ""

with open("exists.txt", "w") as f:
    f.write("I am here\n")

print(read_file("exists.txt"))
print(repr(read_file("missing.txt")))`
    },
    {
      title: "[Writing] Find the bug: file erased",
      problem: `<p>This program should add line numbers to <code>notes.txt</code> so that it contains <code>1: a</code>, <code>2: b</code>, <code>3: c</code>. Instead the file ends up empty. Find the bug and fix it.</p>`,
      starter: String.raw`with open("notes.txt", "w") as f:
    f.write("a\nb\nc\n")

with open("notes.txt", "w") as out:
    for i, line in enumerate(open("notes.txt"), 1):
        out.write(f"{i}: {line}")

print(open("notes.txt").read())
`,
      hint: `<p>Opening with <code>"w"</code> erases the file immediately. Read all lines first, then open it for writing.</p>`,
      solution: String.raw`with open("notes.txt", "w") as f:
    f.write("a\nb\nc\n")

with open("notes.txt") as src:
    lines = src.read().splitlines()

with open("notes.txt", "w") as out:
    for i, line in enumerate(lines, 1):
        out.write(f"{i}: {line}\n")

print(open("notes.txt").read())`
    },
    {
      title: "[pathlib] Create and filter files",
      problem: `<p>With <code>pathlib</code>: create a folder <code>reports</code>, write files <code>a.txt</code> ("one"), <code>b.txt</code> ("three") and <code>c.md</code> ("md"). Print the sorted names of the <code>.txt</code> files and the total number of characters in all three files. Then delete the files and the folder.</p>`,
      starter: String.raw`from pathlib import Path
# write your code here
`,
      hint: `<p>Use <code>mkdir(exist_ok=True)</code>, <code>write_text</code>, <code>glob("*.txt")</code>, <code>read_text</code> and <code>unlink</code>/<code>rmdir</code>.</p>`,
      solution: String.raw`from pathlib import Path

folder = Path("reports")
folder.mkdir(exist_ok=True)
contents = {"a.txt": "one", "b.txt": "three", "c.md": "md"}
for name, text in contents.items():
    (folder / name).write_text(text)

print(sorted(p.name for p in folder.glob("*.txt")))
print(sum(len(p.read_text()) for p in folder.iterdir()))

for p in folder.iterdir():
    p.unlink()
folder.rmdir()
print(folder.exists())`
    },
    {
      title: "[Directories] Count files by extension",
      problem: `<p>Create the folders <code>tree/a</code> and <code>tree/b/c</code> and put these empty files in them: <code>tree/x.py</code>, <code>tree/a/y.py</code>, <code>tree/a/z.txt</code>, <code>tree/b/c/w.py</code>. Using <code>os.walk</code>, count how many files exist per extension and print the counts sorted by extension (<code>.py 3</code>, <code>.txt 1</code>). Finally remove the whole tree with <code>shutil</code>.</p>`,
      starter: String.raw`import os, shutil
# write your code here
`,
      hint: `<p><code>os.path.splitext(name)[1]</code> gives the extension. Use a dictionary and <code>dict.get(ext, 0) + 1</code>.</p>`,
      solution: String.raw`import os, shutil

for d in ["tree/a", "tree/b/c"]:
    os.makedirs(d, exist_ok=True)
for p in ["tree/x.py", "tree/a/y.py", "tree/a/z.txt", "tree/b/c/w.py"]:
    open(p, "w").close()

counts = {}
for root, dirs, names in os.walk("tree"):
    for name in names:
        ext = os.path.splitext(name)[1]
        counts[ext] = counts.get(ext, 0) + 1

for ext in sorted(counts):
    print(ext, counts[ext])

shutil.rmtree("tree")
print(os.path.exists("tree"))`
    },
    {
      title: "[CSV] CSV average",
      problem: `<p>Write a CSV file <code>marks.csv</code> with header <code>name,maths,science</code> and three students. Read it with <code>csv.DictReader</code> and print each student's average mark and the class average of maths.</p>`,
      starter: String.raw`import csv
# write your code here
`,
      hint: `<p>Values read from CSV are strings - convert with <code>int()</code>.</p>`,
      solution: String.raw`import csv

rows = [
    ["name", "maths", "science"],
    ["Asha", 90, 80],
    ["Ben", 70, 65],
    ["Cara", 85, 95],
]
with open("marks.csv", "w", newline="") as f:
    csv.writer(f).writerows(rows)

maths_total = 0
count = 0
with open("marks.csv", newline="") as f:
    for r in csv.DictReader(f):
        m, s = int(r["maths"]), int(r["science"])
        print(r["name"], "average:", (m + s) / 2)
        maths_total += m
        count += 1
print("Class maths average:", round(maths_total / count, 2))`
    },
    {
      title: "[File errors] Load a JSON config safely",
      problem: `<p>Write <code>load_config(path, default)</code> that returns the dictionary stored in a JSON file. If the file does not exist return <code>default</code>; if the file contains invalid JSON print "Bad JSON in path" and return <code>default</code>. Test with a valid file, a missing file and a file containing <code>{oops</code>.</p>`,
      starter: String.raw`import json
# write your code here
`,
      hint: `<p>Catch <code>FileNotFoundError</code> and <code>json.JSONDecodeError</code> separately.</p>`,
      solution: String.raw`import json

def load_config(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default
    except json.JSONDecodeError:
        print("Bad JSON in", path)
        return default

with open("good.json", "w") as f:
    json.dump({"debug": True}, f)
with open("bad.json", "w") as f:
    f.write("{oops")

print(load_config("good.json", {}))
print(load_config("missing.json", {"debug": False}))
print(load_config("bad.json", {"debug": False}))`
    },
    {
      title: "[JSON] JSON contacts",
      problem: `<p>Create a list of three contact dictionaries (name, phone). Save it to <code>contacts.json</code>, load it back, add a new contact, save again, and print the names of all contacts.</p>`,
      starter: String.raw`import json
# write your code here
`,
      hint: `<p>Use <code>json.dump(data, f, indent=2)</code> and <code>json.load(f)</code>.</p>`,
      solution: String.raw`import json

contacts = [
    {"name": "Asha", "phone": "111"},
    {"name": "Ben", "phone": "222"},
    {"name": "Cara", "phone": "333"},
]
with open("contacts.json", "w") as f:
    json.dump(contacts, f, indent=2)

with open("contacts.json") as f:
    data = json.load(f)

data.append({"name": "Dev", "phone": "444"})
with open("contacts.json", "w") as f:
    json.dump(data, f, indent=2)

with open("contacts.json") as f:
    print([c["name"] for c in json.load(f)])`
    },
    {
      title: "[JSON options] Save a set and a date",
      problem: `<p>Save <code>{"name": "Asha", "joined": datetime.date(2024, 1, 15), "skills": {"sql", "python"}}</code> to <code>profile.json</code> using a <code>default</code> function (date &rarr; ISO string, set &rarr; sorted list), <code>indent=2</code> and <code>sort_keys=True</code>. Read it back and print the loaded <code>skills</code> and its type.</p>`,
      starter: String.raw`import json, datetime
# write your code here
`,
      hint: `<p><code>obj.isoformat()</code> converts the date; <code>sorted(obj)</code> the set. Pass <code>default=your_function</code> to <code>json.dump</code>.</p>`,
      solution: String.raw`import json, datetime

profile = {"name": "Asha", "joined": datetime.date(2024, 1, 15), "skills": {"sql", "python"}}

def encode(obj):
    if isinstance(obj, datetime.date):
        return obj.isoformat()
    if isinstance(obj, set):
        return sorted(obj)
    raise TypeError(type(obj).__name__)

with open("profile.json", "w") as f:
    json.dump(profile, f, default=encode, indent=2, sort_keys=True)

with open("profile.json") as f:
    loaded = json.load(f)
print(loaded["skills"], type(loaded["skills"]).__name__)
print(loaded["joined"])`
    },
    {
      title: "[Binary files] Binary copy and verify",
      problem: `<p>Write the bytes of the numbers 0 to 255 to <code>all.bin</code>. Copy it to <code>all_copy.bin</code> in 64-byte chunks, then verify that both files are identical and print the file size.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Use <code>bytes(range(256))</code>, modes <code>"rb"</code>/<code>"wb"</code>, and compare <code>read()</code> results.</p>`,
      solution: String.raw`with open("all.bin", "wb") as f:
    f.write(bytes(range(256)))

with open("all.bin", "rb") as src, open("all_copy.bin", "wb") as dst:
    while True:
        chunk = src.read(64)
        if not chunk:
            break
        dst.write(chunk)

a = open("all.bin", "rb").read()
b = open("all_copy.bin", "rb").read()
print("Identical:", a == b)
print("Size:", len(b), "bytes")`
    },
    {
      title: "[Mini project] CSV inventory manager",
      problem: `<p>Build a tiny inventory manager stored in <code>inventory.csv</code> with columns <code>name,qty,price</code>. Write functions: <code>load_items()</code> (returns a list of dicts with numeric qty/price; returns an empty list if the file does not exist), <code>save_items(items)</code>, <code>add_item(name, qty, price)</code> (increases qty if the item exists) and <code>total_value(items)</code>. Add pen (10 @ 1.5), book (3 @ 12.0), and pen again (5 @ 1.5); print the items and the total value.</p>`,
      starter: String.raw`import csv
# write your code here
`,
      hint: `<p>Use <code>csv.DictReader</code>/<code>DictWriter</code> with <code>newline=""</code>, convert with <code>int()</code>/<code>float()</code>, and wrap the open in <code>try/except FileNotFoundError</code>.</p>`,
      solution: String.raw`import csv

FILE = "inventory.csv"

def load_items():
    try:
        with open(FILE, newline="") as f:
            return [{"name": r["name"], "qty": int(r["qty"]), "price": float(r["price"])}
                    for r in csv.DictReader(f)]
    except FileNotFoundError:
        return []

def save_items(items):
    with open(FILE, "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["name", "qty", "price"])
        w.writeheader()
        w.writerows(items)

def add_item(name, qty, price):
    items = load_items()
    for item in items:
        if item["name"] == name:
            item["qty"] += qty
            break
    else:
        items.append({"name": name, "qty": qty, "price": price})
    save_items(items)

def total_value(items):
    return sum(i["qty"] * i["price"] for i in items)

add_item("pen", 10, 1.5)
add_item("book", 3, 12.0)
add_item("pen", 5, 1.5)
items = load_items()
for i in items:
    print(i)
print("Total value:", total_value(items))`
    }
  ]
});
