registerChapter({
  id: 5,
  title: "Loops and Control Statements",
  topics: [
    { title: "Introduction to loops",
      theory: `<p>A <strong>loop</strong> repeats a block of code many times so you do not have to write the same lines again and again. Imagine printing the numbers 1 to 1000: without a loop you would need 1000 <code>print</code> lines.</p>
<p>Python has two kinds of loops:</p>
<ul><li><strong>for loop</strong> - used when you know what to loop over (a range of numbers, the characters of a string, items of a list).</li>
<li><strong>while loop</strong> - used when you repeat <em>as long as a condition stays True</em>.</li></ul>
<p>The code that repeats is the <strong>loop body</strong>. It is indented (usually 4 spaces) under the line that ends with a colon. One pass through the body is called an <strong>iteration</strong>.</p>
<p><strong>Why loops exist:</strong> computers are good at repetition. Loops remove duplicated code, make programs shorter, and let the same code handle 3 items or 3 million items. Almost every real program (processing files, reading user input until it is valid, searching data, drawing patterns) uses loops.</p>
<p><strong>How Python runs a loop, step by step:</strong></p>
<ul><li>A <code>for</code> loop asks the sequence for its next item, stores it in the loop variable, runs the body, and repeats until the sequence is exhausted.</li>
<li>A <code>while</code> loop tests its condition, runs the body if True, then tests again. Nothing is fetched automatically - you manage the changing state yourself.</li></ul>
<table border="1" cellpadding="4"><tr><th></th><th>for</th><th>while</th></tr>
<tr><td>Use when</td><td>number of repetitions or the data is known</td><td>repeat until something happens</td></tr>
<tr><td>Typical sources</td><td>range, list, string, dict, file</td><td>user input, counters, flags, convergence</td></tr>
<tr><td>Risk</td><td>off-by-one errors</td><td>infinite loops</td></tr>
<tr><td>Loop variable</td><td>set automatically</td><td>you must update it</td></tr></table>
<p><strong>Rules and pitfalls:</strong> the body must be indented consistently; the line before it must end with a colon; do not use a loop when a built-in such as <code>sum()</code> or <code>max()</code> already does the job. Choose the simplest loop that expresses your intention.</p>`,
      examples: [ { title: "Why loops?", code: String.raw`# Without a loop
print("Hello")
print("Hello")
print("Hello")

# With a loop
for i in range(3):
    print("Hello again")`, explanation: `<p>The first three lines print the same text manually. The loop does the same job in two lines; <code>range(3)</code> makes the body run 3 times.</p><p>Output: three lines of <code>Hello</code> followed by three lines of <code>Hello again</code>.</p>` },
        { title: "Practical: shopping bill", code: String.raw`prices = [250, 99, 1200, 45]
total = 0
for p in prices:
    total += p
print("Items:", len(prices))
print("Total bill:", total)`, explanation: `<p>The loop visits each price and adds it to <code>total</code>. Output: <code>Items: 4</code> and <code>Total bill: 1594</code>.</p>` },
        { title: "Common mistake: the body must be indented", code: String.raw`for i in range(3):
    print("inside", i)
print("outside the loop")`, explanation: `<p>Only the indented line repeats. Output: <code>inside 0</code>, <code>inside 1</code>, <code>inside 2</code>, then <code>outside the loop</code> once. If the last line were indented too, it would print three times.</p>` } ] },

    { title: "The for loop and range()",
      theory: `<p>A <code>for</code> loop takes each item of a sequence one by one and puts it in a loop variable.</p>
<p><code>for variable in sequence:</code> then an indented body.</p>
<p>The function <code>range()</code> produces a sequence of integers:</p>
<table border="1" cellpadding="4"><tr><th>Call</th><th>Numbers produced</th></tr>
<tr><td><code>range(5)</code></td><td>0, 1, 2, 3, 4</td></tr>
<tr><td><code>range(2, 6)</code></td><td>2, 3, 4, 5</td></tr>
<tr><td><code>range(1, 10, 2)</code></td><td>1, 3, 5, 7, 9</td></tr>
<tr><td><code>range(5, 0, -1)</code></td><td>5, 4, 3, 2, 1</td></tr></table>
<p>The syntax is <code>range(start, stop, step)</code>. The <strong>stop</strong> value is never included. Start defaults to 0 and step defaults to 1.</p>
<p>You can also loop directly over a string or a list.</p>
<p><strong>Key facts about range():</strong></p>
<ul><li><code>range</code> is <em>lazy</em>: <code>range(1000000)</code> does not build a million numbers in memory; it produces them one at a time. Wrap it in <code>list()</code> to see all values.</li>
<li>It only accepts <strong>integers</strong>. <code>range(0, 1, 0.1)</code> is a TypeError; use a comprehension such as <code>[i / 10 for i in range(10)]</code> for decimal steps.</li>
<li>If start is not reachable from stop with the given step (e.g. <code>range(5, 1)</code>), it is simply empty - no error.</li>
<li>A negative step counts down, and then start must be larger than stop.</li>
<li><code>len(range(2, 10, 2))</code> is 4, and <code>x in range(...)</code> is a fast test.</li></ul>
<p><strong>Common mistakes:</strong> (1) off-by-one: to include 10 write <code>range(1, 11)</code>; (2) using <code>range(len(items))</code> when you only need the items - loop over <code>items</code> directly; (3) reassigning the loop variable inside the body does not change the next iteration, because the next value comes from the sequence, not from the variable.</p>
<p><strong>Best practice:</strong> name the loop variable meaningfully (<code>for student in students</code>) and use <code>_</code> when you do not need the value (<code>for _ in range(3)</code>).</p>`,
      diagrams: [ { title: "for loop flow", code: String.raw`flowchart TD
  A[Start for loop] --> B{Items left in sequence?}
  B -- Yes --> C[Assign next item to variable]
  C --> D[Run loop body]
  D --> B
  B -- No --> E[Exit loop]` } ],
      examples: [
        { title: "range() variations", code: String.raw`for i in range(5):
    print(i, end=" ")
print()
for i in range(2, 6):
    print(i, end=" ")
print()
for i in range(1, 10, 2):
    print(i, end=" ")
print()
for i in range(5, 0, -1):
    print(i, end=" ")
print()`, explanation: `<p><code>end=" "</code> keeps the output on one line. Output:</p><p><code>0 1 2 3 4</code><br><code>2 3 4 5</code><br><code>1 3 5 7 9</code><br><code>5 4 3 2 1</code></p>` },
        { title: "Looping over strings and lists", code: String.raw`for ch in "Python":
    print(ch)

total = 0
for n in [10, 20, 30]:
    total += n
print("Total:", total)`, explanation: `<p>The first loop prints each letter of "Python" on its own line (P, y, t, h, o, n). The second loop adds list items into <code>total</code>, printing <code>Total: 60</code>.</p>` } ] },

    { title: "The while loop and infinite loops",
      theory: `<p>A <code>while</code> loop repeats <strong>while its condition is True</strong>. The condition is checked before every iteration.</p>
<p>You must change something inside the loop so that the condition eventually becomes False. Otherwise you get an <strong>infinite loop</strong> that never ends (press Stop / interrupt to end it).</p>
<ul><li>Typical pattern: initialise a counter, test it, update it.</li>
<li>Forgetting the update (e.g. <code>i += 1</code>) is the most common cause of infinite loops.</li>
<li>Sometimes infinite loops are intentional: <code>while True:</code> combined with <code>break</code> to exit when something happens.</li></ul>
<p><strong>Common while patterns:</strong></p>
<table border="1" cellpadding="4"><tr><th>Pattern</th><th>Idea</th></tr>
<tr><td>Counter</td><td><code>i = 0; while i &lt; n: ...; i += 1</code></td></tr>
<tr><td>Accumulate until a limit</td><td>add values while <code>total &lt; limit</code></td></tr>
<tr><td>Sentinel</td><td>read values until a special value (like 0 or "quit") appears</td></tr>
<tr><td>Validation</td><td>keep asking until the input is valid</td></tr>
<tr><td>Flag</td><td>a boolean such as <code>running = True</code> that the body sets to False</td></tr></table>
<p><strong>Pitfalls:</strong> (1) forgetting to update the variable the condition depends on; (2) updating it in the wrong direction (<code>i -= 1</code> when counting up); (3) comparing floats with <code>==</code> in the condition (use <code>&lt;</code> or <code>&lt;=</code>); (4) putting the update after a <code>continue</code> so it is skipped - that causes an infinite loop.</p>
<p><strong>for or while?</strong> If you can write it as a <code>for</code> loop, prefer it - it is shorter and safer. Use <code>while</code> when the number of iterations depends on something that changes while running.</p>`,
      examples: [
        { title: "Counting with while", code: String.raw`i = 1
while i <= 5:
    print("i =", i)
    i += 1
print("Done")`, explanation: `<p>The loop runs while <code>i</code> is at most 5. Each pass adds 1. Output: <code>i = 1</code> ... <code>i = 5</code>, then <code>Done</code>.</p>` },
        { title: "Intentional infinite loop with break", code: String.raw`n = 1
while True:
    print(n)
    if n >= 4:
        break
    n += 1
print("Loop ended")`, explanation: `<p><code>while True</code> would never stop by itself, but <code>break</code> exits when <code>n</code> reaches 4. Output: 1 2 3 4 (each on a line), then <code>Loop ended</code>.</p>` } ] },

    { title: "break, continue and pass",
      theory: `<p>These statements change the normal flow of a loop.</p>
<ul><li><code>break</code> - leaves the loop immediately.</li>
<li><code>continue</code> - skips the rest of the current iteration and jumps to the next one.</li>
<li><code>pass</code> - does nothing. It is a placeholder where Python needs a statement but you have nothing to write yet.</li></ul>
<table border="1" cellpadding="4"><tr><th>Statement</th><th>Effect</th><th>Typical use</th></tr>
<tr><td><code>break</code></td><td>exit the innermost loop now</td><td>item found, invalid input limit reached, "quit" typed</td></tr>
<tr><td><code>continue</code></td><td>jump to the next iteration</td><td>skip bad or unwanted values</td></tr>
<tr><td><code>pass</code></td><td>no operation</td><td>empty function, class or branch placeholder</td></tr></table>
<p><strong>Important rules:</strong></p>
<ul><li><code>break</code> and <code>continue</code> affect only the <em>innermost</em> loop. To leave two nested loops, use a flag, put the loops in a function and <code>return</code>, or restructure the code.</li>
<li>In a <code>while</code> loop, <code>continue</code> jumps back to the condition test - make sure the counter was updated <em>before</em> the <code>continue</code>.</li>
<li><code>break</code> and <code>continue</code> outside a loop are a SyntaxError.</li>
<li>Use them sparingly: a simple <code>if</code> is often clearer than many <code>continue</code> statements.</li></ul>`,
      diagrams: [ { title: "break versus continue", code: String.raw`flowchart TD
  A{Next iteration?} -- Yes --> B[Start body]
  B --> C{break condition?}
  C -- Yes --> X[Leave loop completely]
  C -- No --> D{continue condition?}
  D -- Yes --> A
  D -- No --> E[Rest of body]
  E --> A
  A -- No --> X` } ],
      examples: [
        { title: "break and continue", code: String.raw`for i in range(1, 10):
    if i == 3:
        continue      # skip 3
    if i == 7:
        break         # stop at 7
    print(i, end=" ")
print()`, explanation: `<p>3 is skipped by <code>continue</code>; the loop stops when it reaches 7. Output: <code>1 2 4 5 6</code>.</p>` },
        { title: "pass placeholder", code: String.raw`for i in range(3):
    pass   # TODO: write this later

def todo():
    pass

print("No errors, nothing happened")`, explanation: `<p>Empty blocks are not allowed in Python, so <code>pass</code> fills them. The program prints only <code>No errors, nothing happened</code>.</p>` } ] },

    { title: "Loop with else",
      theory: `<p>In Python a loop may have an <code>else</code> block. It runs when the loop finishes <strong>normally</strong> (the condition became False or the sequence ended) and is <strong>skipped if the loop was ended by break</strong>.</p>
<p>This is handy for searching: if you never hit <code>break</code>, the item was not found.</p>
<p><strong>Use cases:</strong> searching (found or not found), prime testing (no divisor found), validating that every item passes a check, and retry logic (all attempts failed). The name is confusing; read the loop's <code>else</code> as "no break happened".</p>
<table border="1" cellpadding="4"><tr><th>How the loop ended</th><th>else runs?</th></tr>
<tr><td>Sequence exhausted / condition became False</td><td>Yes</td></tr>
<tr><td><code>break</code></td><td>No</td></tr>
<tr><td><code>return</code> inside a function / exception raised</td><td>No (loop is left entirely)</td></tr>
<tr><td>Loop never ran (empty sequence)</td><td>Yes</td></tr></table>
<p><strong>Common mistake:</strong> indenting <code>else</code> to match the <code>if</code> inside the loop instead of the <code>for</code>. That makes it an ordinary if/else that runs on every iteration - a very different program.</p>`,
      examples: [ { title: "Prime check with for-else", code: String.raw`n = 17
for d in range(2, n):
    if n % d == 0:
        print(n, "is not prime")
        break
else:
    print(n, "is prime")`, explanation: `<p>If any divisor is found, <code>break</code> prints "not prime" and the <code>else</code> is skipped. For 17 no divisor exists, so the loop ends normally and prints <code>17 is prime</code>.</p>` },
        { title: "Search a list with while-else", code: String.raw`names = ["Ann", "Raj", "Mia"]
target = "Sid"
i = 0
while i < len(names):
    if names[i] == target:
        print("Found at", i)
        break
    i += 1
else:
    print(target, "not in list")`, explanation: `<p>"Sid" is never found, so <code>break</code> never runs and the else block prints <code>Sid not in list</code>. Change target to "Raj" and it prints <code>Found at 1</code> instead.</p>` },
        { title: "Common mistake: forgetting to update the counter", code: String.raw`i = 0
while i < 3:
    print("tick", i)
    i += 1      # remove this line and the loop never ends!
print("finished")`, explanation: `<p>Output: <code>tick 0</code>, <code>tick 1</code>, <code>tick 2</code>, <code>finished</code>. Without <code>i += 1</code> the condition stays True forever (an infinite loop).</p>` } ] },

    { title: "Nested loops and pattern programming",
      theory: `<p>A loop inside another loop is a <strong>nested loop</strong>. For every iteration of the outer loop, the inner loop runs completely. If the outer runs 3 times and the inner 4 times, the inner body runs 12 times.</p>
<p>Nested loops are the key to <strong>pattern programming</strong>: the outer loop usually controls the <em>rows</em> and the inner loop controls the <em>columns</em> (what is printed on each row). Use <code>print(..., end="")</code> to stay on the same line and a plain <code>print()</code> to move to the next line.</p>
<p><strong>Reading a pattern problem:</strong> follow these steps.</p>
<ul><li>Count the rows - that is the outer loop.</li>
<li>For each row, find how many spaces and how many symbols are printed, as a formula of the row number <code>i</code> (for example stars = <code>i</code> or <code>2*i - 1</code>, spaces = <code>n - i</code>).</li>
<li>Print one row at a time and finish it with <code>print()</code>.</li></ul>
<table border="1" cellpadding="4"><tr><th>Pattern</th><th>Spaces in row i</th><th>Stars in row i</th></tr>
<tr><td>Right triangle</td><td>0</td><td><code>i</code></td></tr>
<tr><td>Inverted triangle</td><td>0</td><td><code>n - i + 1</code></td></tr>
<tr><td>Pyramid</td><td><code>n - i</code></td><td><code>2*i - 1</code></td></tr></table>
<p><strong>Pitfalls:</strong> using the same variable name (<code>i</code>) for both loops (the inner loop overwrites the outer one); forgetting the plain <code>print()</code> that ends a row; and nesting too deep - the work grows by multiplication (100 x 100 = 10,000 iterations), so avoid unnecessary nested loops on large data.</p>`,
      examples: [
        { title: "Multiplication table grid", code: String.raw`for i in range(1, 4):
    for j in range(1, 4):
        print(i * j, end="\t")
    print()`, explanation: `<p>Rows i = 1..3, columns j = 1..3. Output (tab separated):</p><p><code>1 2 3</code><br><code>2 4 6</code><br><code>3 6 9</code></p>` },
        { title: "Star triangle and pyramid", code: String.raw`rows = 4
for i in range(1, rows + 1):
    print("*" * i)

print()
for i in range(1, rows + 1):
    print(" " * (rows - i) + "*" * (2 * i - 1))`, explanation: `<p>First a right triangle (1 to 4 stars). Then a centered pyramid: spaces pad the left, and <code>2*i-1</code> stars (1, 3, 5, 7) are printed.</p>` } ] },

    { title: "Number-based programs",
      theory: `<p>Loops are used constantly for number problems. Useful tools: the remainder operator <code>%</code>, integer division <code>//</code> and accumulators (variables such as <code>total</code> or <code>result</code> that build up a value).</p>
<ul><li>Sum / factorial: accumulate with <code>+=</code> or <code>*=</code>.</li>
<li>Digits of a number: <code>n % 10</code> gives the last digit, <code>n // 10</code> removes it.</li>
<li>Even / odd: <code>n % 2 == 0</code>.</li></ul>
<table border="1" cellpadding="4"><tr><th>Task</th><th>Idea</th></tr>
<tr><td>Count digits</td><td>divide by 10 until the number is 0, counting each step</td></tr>
<tr><td>Reverse a number</td><td><code>rev = rev * 10 + digit</code></td></tr>
<tr><td>Palindrome number</td><td>number equals its reverse</td></tr>
<tr><td>Prime</td><td>no divisor from 2 up to the square root</td></tr>
<tr><td>Factorial</td><td>multiply 1 * 2 * ... * n</td></tr>
<tr><td>Fibonacci</td><td>each term is the sum of the previous two</td></tr></table>
<p><strong>Pitfalls:</strong> an accumulator for a product must start at 1 (not 0); the loop <code>while n &gt; 0</code> ignores negative numbers (take <code>abs(n)</code> first); and always test with edge cases such as 0, 1 and single-digit numbers.</p>`,
      examples: [
        { title: "Sum of digits and reverse", code: String.raw`n = 1234
total = 0
rev = 0
while n > 0:
    d = n % 10
    total += d
    rev = rev * 10 + d
    n //= 10
print("Digit sum:", total)
print("Reversed:", rev)`, explanation: `<p>Each pass peels off the last digit. Output: <code>Digit sum: 10</code> and <code>Reversed: 4321</code>.</p>` },
        { title: "Factorial and Fibonacci", code: String.raw`f = 1
for i in range(1, 6):
    f *= i
print("5! =", f)

a, b = 0, 1
for _ in range(8):
    print(a, end=" ")
    a, b = b, a + b
print()`, explanation: `<p>Prints <code>5! = 120</code> and then the first 8 Fibonacci numbers: <code>0 1 1 2 3 5 8 13</code>.</p>` } ] }
,
    { title: "enumerate, zip and looping over data",
      theory: `<p>Real programs loop over <em>data</em>, not just numbers. Python provides helpers that make such loops short and readable.</p>
<table border="1" cellpadding="4"><tr><th>Tool</th><th>What it gives you</th></tr>
<tr><td><code>enumerate(seq, start=0)</code></td><td>pairs of (counter, item)</td></tr>
<tr><td><code>zip(a, b, ...)</code></td><td>pairs (or triples) taken side by side; stops at the shortest input</td></tr>
<tr><td><code>d.items()</code></td><td>(key, value) pairs of a dictionary</td></tr>
<tr><td>looping over <code>d</code></td><td>only the keys</td></tr>
<tr><td><code>reversed(seq)</code></td><td>items from last to first</td></tr>
<tr><td><code>sorted(seq)</code></td><td>items in sorted order (the original is unchanged)</td></tr>
<tr><td>looping over a file</td><td>one line at a time, lazily - good for huge files</td></tr></table>
<p><strong>Why not range(len(x))?</strong> It works, but <code>enumerate</code> says what you mean and avoids index mistakes. Only use indexes when you really need to change <code>x[i]</code>.</p>
<p><strong>Pitfalls:</strong> <code>zip</code> silently drops extra items of the longer sequence (use <code>itertools.zip_longest</code> if you need them); an iterator such as <code>zip</code> or <code>enumerate</code> can be consumed only once; and strings are looped character by character, not word by word (use <code>split()</code> for words).</p>`,
      examples: [
        { title: "enumerate and zip", code: String.raw`names = ["Ann", "Raj", "Mia"]
scores = [90, 72, 85]
for i, n in enumerate(names, start=1):
    print(i, n)
for n, s in zip(names, scores):
    print(f"{n}: {s}")
print(list(zip("ab", [1, 2, 3])))`, explanation: `<p>The first loop numbers the names starting at 1: <code>1 Ann</code>, <code>2 Raj</code>, <code>3 Mia</code>. <code>zip</code> pairs names with scores: <code>Ann: 90</code>, <code>Raj: 72</code>, <code>Mia: 85</code>. The last line shows <code>zip</code> stopping at the shorter input: <code>[('a', 1), ('b', 2)]</code>.</p>` },
        { title: "Dictionaries, sorted and reversed", code: String.raw`stock = {"pen": 10, "book": 5}
for item, qty in stock.items():
    print(item, qty)
for k in sorted(stock):
    print(k)
for ch in reversed("abc"):
    print(ch, end="")
print()`, explanation: `<p><code>items()</code> gives <code>pen 10</code> and <code>book 5</code>. Looping over <code>sorted(stock)</code> visits keys alphabetically: <code>book</code> then <code>pen</code>. <code>reversed("abc")</code> prints <code>cba</code> on one line.</p>` },
        { title: "Looping over a file-like object", code: String.raw`import io
f = io.StringIO("line one\nline two\n")
for line in f:
    print(line.strip())`, explanation: `<p><code>io.StringIO</code> behaves like an open text file. Looping reads one line at a time; <code>strip()</code> removes the newline. Output: <code>line one</code> then <code>line two</code>. A real file opened with <code>open()</code> loops exactly the same way.</p>` } ] },

    { title: "Modifying a list while looping (pitfall)",
      theory: `<p>Changing a list while a <code>for</code> loop is walking over it is a classic bug. The loop keeps an internal position (index). If you remove an item, everything after it shifts one place to the left, and the loop <strong>skips</strong> the item that moved into the current position.</p>
<table border="1" cellpadding="4"><tr><th>Goal</th><th>Safe approach</th></tr>
<tr><td>Remove items that match a rule</td><td>build a new list with a comprehension</td></tr>
<tr><td>Modify the original in place</td><td>loop over a copy: <code>for x in lst[:]</code></td></tr>
<tr><td>Remove from a dict</td><td>loop over <code>list(d)</code> (a snapshot of keys)</td></tr>
<tr><td>Change item values</td><td>loop with the index, or rebuild the list</td></tr></table>
<p>Adding or removing keys while looping over a dictionary (or set) raises <code>RuntimeError: dictionary changed size during iteration</code>. Changing the <em>values</em> of existing keys is allowed.</p>
<p><strong>Best practice:</strong> prefer creating a new filtered list - it is shorter, faster and cannot skip items.</p>`,
      examples: [
        { title: "The skipping bug", code: String.raw`nums = [1, 2, 2, 3, 4]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)`, explanation: `<p>Expected <code>[1, 3]</code>, but the output is <code>[1, 2, 3]</code>. When the first 2 is removed, the second 2 slides into its position and the loop moves on without checking it.</p>` },
        { title: "Safe fixes", code: String.raw`nums = [1, 2, 2, 3, 4]
odds = [n for n in nums if n % 2 != 0]
print(odds)
for n in nums[:]:
    if n % 2 == 0:
        nums.remove(n)
print(nums)`, explanation: `<p>A comprehension builds a new list: <code>[1, 3]</code>. Looping over the copy <code>nums[:]</code> while removing from the original also gives <code>[1, 3]</code>.</p>` },
        { title: "Dictionaries", code: String.raw`d = {"a": 1}
try:
    for k in d:
        d["b"] = 2
except RuntimeError as e:
    print("Error:", e)

scores = {"Ann": 40, "Raj": 80, "Mia": 30}
for name in list(scores):
    if scores[name] < 50:
        del scores[name]
print(scores)`, explanation: `<p>Adding a key during iteration raises <code>Error: dictionary changed size during iteration</code>. Looping over <code>list(scores)</code> (a snapshot) allows safe deletion: <code>{'Raj': 80}</code>.</p>` } ] },

    { title: "Loop best practices and performance tips",
      theory: `<p>Python loops are convenient but slower than built-in functions that run in optimized C code. Writing good loops is mostly about choosing the right tool.</p>
<table border="1" cellpadding="4"><tr><th>Instead of...</th><th>Prefer...</th></tr>
<tr><td>loop that adds up numbers</td><td><code>sum(nums)</code></td></tr>
<tr><td>loop with a flag to test any/all</td><td><code>any(...)</code> / <code>all(...)</code></td></tr>
<tr><td>loop with <code>append</code> to filter or transform</td><td>list comprehension or generator expression</td></tr>
<tr><td><code>s += piece</code> in a loop to build text</td><td><code>"".join(pieces)</code></td></tr>
<tr><td><code>range(len(x))</code></td><td><code>enumerate(x)</code> or direct iteration</td></tr>
<tr><td>repeated membership tests in a list</td><td>convert to a <code>set</code> first</td></tr>
<tr><td>recomputing the same value in each iteration</td><td>compute once before the loop</td></tr></table>
<p><strong>Good habits:</strong> keep the loop body small, give variables clear names, avoid deep nesting (extract a function), stop early with <code>break</code> or <code>return</code> once the answer is known, and test with empty input.</p>
<p><strong>Gotcha:</strong> the loop variable is <em>not</em> local to the loop - it keeps its last value after the loop. If the loop never ran, the variable does not exist at all.</p>`,
      examples: [
        { title: "Built-ins instead of loops", code: String.raw`words = ["a", "b", "c"]
print(",".join(words))
nums = [3, 8, 11]
print(sum(nums), any(n > 10 for n in nums), all(n > 0 for n in nums))
print(max(nums, default=0), min([], default=0))`, explanation: `<p><code>join</code> prints <code>a,b,c</code>. Then <code>22 True True</code> (sum, some item above 10, all positive). Finally <code>11 0</code> - <code>default</code> avoids an error for an empty list.</p>` },
        { title: "Comprehension and generator expression", code: String.raw`data = list(range(1, 6))
squares = []
for x in data:
    squares.append(x * x)
squares2 = [x * x for x in data]
print(squares == squares2, squares2)
total = sum(x * x for x in data)
print(total)`, explanation: `<p>The loop and the comprehension produce equal lists: <code>True [1, 4, 9, 16, 25]</code>. The generator expression inside <code>sum</code> adds the squares without building a list: <code>55</code>.</p>` },
        { title: "Gotcha: the loop variable lingers", code: String.raw`for i in range(3):
    pass
print(i)
for j in range(0):
    pass
try:
    print(j)
except NameError:
    print("j was never created")`, explanation: `<p>After the first loop <code>i</code> still holds its last value, so <code>2</code> is printed. The second loop runs zero times, so <code>j</code> was never created and the NameError branch prints <code>j was never created</code>.</p>` } ] },

    { title: "More number programs: GCD, primes, palindromes, perfect numbers",
      theory: `<p>These classic programs appear in exams and interviews. Learn the idea behind each one.</p>
<ul><li><strong>GCD (greatest common divisor)</strong> - Euclid's algorithm: replace <code>(a, b)</code> by <code>(b, a % b)</code> until <code>b</code> is 0. The answer is <code>a</code>. LCM = <code>a * b // gcd</code>.</li>
<li><strong>Prime test</strong> - try divisors only up to the square root of n (<code>d * d &lt;= n</code>). This is much faster than testing up to n.</li>
<li><strong>Palindrome number</strong> - equals its own reverse (12321).</li>
<li><strong>Perfect number</strong> - equals the sum of its proper divisors (6 = 1 + 2 + 3).</li>
<li><strong>Armstrong number</strong> - equals the sum of its digits each raised to the number of digits.</li></ul>
<p><strong>Tips:</strong> wrap a test in a function that returns True/False so you can reuse it in comprehensions; handle edge cases (0, 1, negative numbers); the standard library also has <code>math.gcd</code>, but writing the loop yourself is the point of practice.</p>`,
      examples: [
        { title: "GCD with Euclid's algorithm", code: String.raw`a, b = 48, 18
while b != 0:
    a, b = b, a % b
print("GCD:", a)`, explanation: `<p>Steps: (48, 18) then (18, 12) then (12, 6) then (6, 0). Output: <code>GCD: 6</code>.</p>` },
        { title: "A reusable prime test", code: String.raw`def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

print([n for n in range(1, 31) if is_prime(n)])`, explanation: `<p>The function returns as soon as a divisor is found. The comprehension collects the primes below 31: <code>[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]</code>.</p>` },
        { title: "Palindrome and perfect numbers", code: String.raw`n = 12321
if str(n) == str(n)[::-1]:
    print(n, "is a palindrome")
for num in range(2, 500):
    if sum(d for d in range(1, num) if num % d == 0) == num:
        print("Perfect:", num)`, explanation: `<p>Converting to a string makes the reverse easy: <code>12321 is a palindrome</code>. The perfect-number scan below 500 prints <code>Perfect: 6</code>, <code>Perfect: 28</code> and <code>Perfect: 496</code>.</p>` } ] },

    { title: "More pattern programs",
      theory: `<p>Patterns train you to think about rows and columns. Besides the triangle and pyramid, common patterns are:</p>
<ul><li><strong>Hollow square</strong> - print the symbol only on the border: when the row is the first or last, or the column is the first or last.</li>
<li><strong>Diamond</strong> - a pyramid going up followed by an inverted pyramid going down (without repeating the widest row).</li>
<li><strong>Number triangles</strong> - print a running counter (Floyd's triangle) or the row number instead of stars.</li></ul>
<p>Tip: decide the condition for "print the symbol here" using <code>i</code> (row) and <code>j</code> (column), print a space otherwise, and call <code>print()</code> at the end of each row. Draw the pattern on paper with row and column numbers first.</p>`,
      examples: [
        { title: "Hollow square", code: String.raw`n = 4
for i in range(n):
    for j in range(n):
        if i in (0, n - 1) or j in (0, n - 1):
            print("*", end=" ")
        else:
            print(" ", end=" ")
    print()`, explanation: `<p>The border cells print <code>*</code> and the inside prints blanks, giving a 4 x 4 frame: a full row of stars, two rows with stars only at both ends, and another full row.</p>` },
        { title: "Diamond", code: String.raw`n = 3
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))
for i in range(n - 1, 0, -1):
    print(" " * (n - i) + "*" * (2 * i - 1))`, explanation: `<p>The top half has 1, 3, 5 stars; the bottom half repeats 3 and 1. The five lines are <code>  *</code>, <code> ***</code>, <code>*****</code>, <code> ***</code>, <code>  *</code>.</p>` },
        { title: "Floyd's triangle", code: String.raw`num = 1
for i in range(1, 5):
    for j in range(i):
        print(num, end=" ")
        num += 1
    print()`, explanation: `<p>A counter keeps growing across rows. Output rows: <code>1</code>, <code>2 3</code>, <code>4 5 6</code>, <code>7 8 9 10</code>.</p>` } ] }
  ],
  exercises: [
    { title: "[for loop] Print 1 to 10", problem: `<p>Use a <code>for</code> loop to print the numbers 1 to 10, each on its own line.</p>`, starter: String.raw`# write your code here
`, hint: `Use <code>range(1, 11)</code>.`, solution: String.raw`for i in range(1, 11):
    print(i)` },
    { title: "[Accumulator] Sum of 1 to 100", problem: `<p>Calculate and print the sum of all integers from 1 to 100 (expected 5050).</p>`, starter: String.raw`# write your code here
`, hint: `Start <code>total = 0</code> and add each number.`, solution: String.raw`total = 0
for i in range(1, 101):
    total += i
print(total)` },
    { title: "[range] Multiplication table", problem: `<p>Print the table of 7 up to 10 in the form <code>7 x 1 = 7</code>.</p>`, starter: String.raw`n = 7
# write your code here
`, hint: `Loop <code>i</code> over 1..10 and print using an f-string or commas.`, solution: String.raw`n = 7
for i in range(1, 11):
    print(n, "x", i, "=", n * i)` },
    { title: "[continue] Even numbers with continue", problem: `<p>Print numbers from 1 to 20 but skip the odd ones using <code>continue</code>.</p>`, starter: String.raw`# write your code here
`, hint: `If <code>i % 2 != 0</code> then <code>continue</code>.`, solution: String.raw`for i in range(1, 21):
    if i % 2 != 0:
        continue
    print(i, end=" ")
print()` },
    { title: "[while loop] Countdown with while", problem: `<p>Use a <code>while</code> loop to print 10 down to 1, then print <code>Liftoff!</code>.</p>`, starter: String.raw`# write your code here
`, hint: `Decrease the counter by 1 each time.`, solution: String.raw`n = 10
while n >= 1:
    print(n)
    n -= 1
print("Liftoff!")` },
    { title: "[Predict the output] Nested loop with continue", problem: `<p>Without running it first, predict what this prints. Then run it to check. Write your prediction as a comment.</p><pre>for i in range(3):
    for j in range(3):
        if j == 1:
            continue
        print(i, j)</pre>`, starter: String.raw`for i in range(3):
    for j in range(3):
        if j == 1:
            continue
        print(i, j)
# My prediction:
`, hint: `<code>continue</code> skips only the print for <code>j == 1</code>. The inner loop runs fully for every <code>i</code>.`, solution: String.raw`for i in range(3):
    for j in range(3):
        if j == 1:
            continue
        print(i, j)
# Output: 0 0, 0 2, 1 0, 1 2, 2 0, 2 2 (six lines)` },
    { title: "[Find the bug] Off-by-one", problem: `<p>This program should print the sum of 1 to 10 (55) but prints 45. Fix it.</p>`, starter: String.raw`total = 0
for i in range(1, 10):
    total += i
print(total)
`, hint: `The stop value of <code>range</code> is excluded.`, solution: String.raw`total = 0
for i in range(1, 11):
    total += i
print(total)` },
    { title: "[Factorial] Factorial", problem: `<p>Compute the factorial of 6 using a loop and print it (720).</p>`, starter: String.raw`n = 6
# write your code here
`, hint: `Multiply an accumulator starting at 1 by each number 1..n.`, solution: String.raw`n = 6
f = 1
for i in range(1, n + 1):
    f *= i
print(f)` },
    { title: "[enumerate/zip] Score report", problem: `<p>Given the two lists below, print lines like <code>1. Ann scored 90</code> using <code>enumerate</code> and <code>zip</code> together.</p>`, starter: String.raw`names = ["Ann", "Raj", "Mia"]
scores = [90, 72, 85]
# write your code here
`, hint: `<code>for i, (n, s) in enumerate(zip(names, scores), start=1):</code>`, solution: String.raw`names = ["Ann", "Raj", "Mia"]
scores = [90, 72, 85]
for i, (n, s) in enumerate(zip(names, scores), start=1):
    print(f"{i}. {n} scored {s}")` },
    { title: "[Modifying lists] Remove negatives safely", problem: `<p>From <code>nums = [3, -1, -2, 5, -4]</code> remove all negative numbers so that <code>[3, 5]</code> is printed. Do it without skipping items (use a copy or a comprehension).</p>`, starter: String.raw`nums = [3, -1, -2, 5, -4]
# write your code here
`, hint: `<code>[n for n in nums if n &gt;= 0]</code>, or loop over <code>nums[:]</code>.`, solution: String.raw`nums = [3, -1, -2, 5, -4]
nums = [n for n in nums if n >= 0]
print(nums)` },
    { title: "[Patterns] Right triangle pattern", problem: `<p>Print this pattern (5 rows):</p><pre>*
**
***
****
*****</pre>`, starter: String.raw`# write your code here
`, hint: `Row <code>i</code> has <code>i</code> stars; use nested loops or <code>"*" * i</code>.`, solution: String.raw`for i in range(1, 6):
    for j in range(i):
        print("*", end="")
    print()` },
    { title: "[Patterns] Number pyramid", problem: `<p>Print a centered pyramid of 4 rows where row i contains the digit i repeated i times separated by spaces:</p><pre>   1
  2 2
 3 3 3
4 4 4 4</pre>`, starter: String.raw`rows = 4
# write your code here
`, hint: `Print <code>rows - i</code> spaces then <code>" ".join</code> style or a nested loop.`, solution: String.raw`rows = 4
for i in range(1, rows + 1):
    print(" " * (rows - i), end="")
    for j in range(i):
        print(i, end=" " if j < i - 1 else "")
    print()` },
    { title: "[Loop else] Prime numbers up to 50", problem: `<p>Print all prime numbers from 2 to 50 on one line. Use a nested loop with <code>break</code> and loop-<code>else</code>.</p>`, starter: String.raw`# write your code here
`, hint: `For each n try divisors 2..n-1. If none divide, the <code>else</code> block of the inner loop runs.`, solution: String.raw`for n in range(2, 51):
    for d in range(2, n):
        if n % d == 0:
            break
    else:
        print(n, end=" ")
print()` },
    { title: "[Number programs] GCD and LCM", problem: `<p>For <code>a = 12</code> and <code>b = 18</code> compute the GCD with Euclid's algorithm (while loop) and then the LCM. Expected: <code>6</code> and <code>36</code>.</p>`, starter: String.raw`a, b = 12, 18
# write your code here
`, hint: `Keep the originals: copy them to <code>x, y</code> before the loop. LCM = <code>a * b // gcd</code>.`, solution: String.raw`a, b = 12, 18
x, y = a, b
while y != 0:
    x, y = y, x % y
print("GCD:", x)
print("LCM:", a * b // x)` },
    { title: "[Patterns] Diamond", problem: `<p>Print a diamond with 4 rows in the top half (widest row has 7 stars, 7 rows in total).</p>`, starter: String.raw`n = 4
# write your code here
`, hint: `Top half: <code>range(1, n + 1)</code>; bottom half: <code>range(n - 1, 0, -1)</code>; both print <code>" " * (n - i) + "*" * (2 * i - 1)</code>.`, solution: String.raw`n = 4
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))
for i in range(n - 1, 0, -1):
    print(" " * (n - i) + "*" * (2 * i - 1))` },
    { title: "[Number programs] Armstrong numbers", problem: `<p>An Armstrong number of 3 digits equals the sum of the cubes of its digits (e.g. 153 = 1 + 125 + 27). Print all of them between 100 and 999.</p>`, starter: String.raw`# write your code here
`, hint: `Extract digits with <code>% 10</code> and <code>// 10</code>, or convert to a string.`, solution: String.raw`for n in range(100, 1000):
    t = n
    s = 0
    while t > 0:
        s += (t % 10) ** 3
        t //= 10
    if s == n:
        print(n)` },
    { title: "[Mini project] Number guessing game", problem: `<p>Simulate a guessing game. The secret number is 34 and the player's guesses are <code>[50, 25, 37, 31, 34, 10]</code>. For each guess print <code>Too high</code> or <code>Too low</code>; when the guess is right print <code>Correct! Attempts: N</code> and stop (the remaining guesses are ignored). If the list ends without a correct guess print <code>Out of guesses</code> (use loop-else).</p>`, starter: String.raw`secret = 34
guesses = [50, 25, 37, 31, 34, 10]
# write your code here
`, hint: `Use <code>for attempt, g in enumerate(guesses, start=1)</code>, compare with the secret, <code>break</code> when equal, and attach <code>else</code> to the for loop.`, solution: String.raw`secret = 34
guesses = [50, 25, 37, 31, 34, 10]
for attempt, g in enumerate(guesses, start=1):
    if g == secret:
        print("Correct! Attempts:", attempt)
        break
    elif g > secret:
        print("Too high")
    else:
        print("Too low")
else:
    print("Out of guesses")` }
  ]
});
