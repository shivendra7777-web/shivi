registerChapter({
  id: 7,
  title: "Python Data Structures",
  topics: [
    { title: "List: creation and indexing",
      theory: `<p>A <strong>list</strong> is an ordered, <strong>mutable</strong> collection written in square brackets. It can hold items of any type, including duplicates and other lists.</p>
<ul><li>Create: <code>nums = [1, 2, 3]</code>, <code>empty = []</code>, <code>list("abc")</code>, <code>list(range(5))</code>.</li>
<li>Indexing works like strings: first item is <code>0</code>, last is <code>-1</code>.</li>
<li>Because lists are mutable you can assign: <code>nums[0] = 10</code>.</li>
<li><code>len(nums)</code> gives the number of items.</li></ul>
<p><strong>How a list works:</strong> a list stores <em>references</em> to objects in order. Python keeps it as a resizable array, so reading by index is instant, and adding at the end is cheap. Lists are the default choice when you have a sequence of things that may grow, shrink or change.</p>
<table border="1" cellpadding="4"><tr><th>Operation</th><th>Example</th><th>Result</th></tr>
<tr><td>concatenate</td><td><code>[1, 2] + [3]</code></td><td><code>[1, 2, 3]</code></td></tr>
<tr><td>repeat</td><td><code>[0] * 3</code></td><td><code>[0, 0, 0]</code></td></tr>
<tr><td>membership</td><td><code>2 in [1, 2]</code></td><td>True</td></tr>
<tr><td>length, min, max, sum</td><td><code>len(x)</code>, <code>min(x)</code> ...</td><td>built-in functions</td></tr></table>
<p><strong>Pitfalls:</strong> <code>b = a</code> does not copy the list - both names refer to the same object; an index beyond the end raises <code>IndexError</code>; and <code>sum()</code> only works for numbers. Lists may hold different types, but keeping them uniform makes code simpler.</p>`,
      diagrams: [ { title: "The four built-in collections", code: String.raw`mindmap
  root((Data structures))
    List
      ordered
      mutable
      allows duplicates
    Tuple
      ordered
      immutable
      allows duplicates
    Set
      unordered
      unique items
      mutable
    Dictionary
      key value pairs
      unique keys
      mutable` } ],
      examples: [ { title: "Creating and indexing", code: String.raw`fruits = ["apple", "banana", "cherry"]
mixed = [1, "two", 3.0, True]
print(fruits[0], fruits[-1])
fruits[1] = "blueberry"
print(fruits)
print(len(mixed), list(range(4)))`, explanation: `<p>Prints <code>apple cherry</code>, then the changed list <code>['apple', 'blueberry', 'cherry']</code>, then <code>4 [0, 1, 2, 3]</code>.</p>` },
        { title: "Common mistake: aliasing instead of copying", code: String.raw`a = [1, 2, 3]
b = a
b.append(4)
print(a)
c = a.copy()
c.append(5)
print(a, c)
print(a is b, a is c)`, explanation: `<p><code>b = a</code> makes both names point to the same list, so changing b changes a: <code>[1, 2, 3, 4]</code>. <code>copy()</code> makes an independent list: <code>[1, 2, 3, 4] [1, 2, 3, 4, 5]</code>. Finally <code>True False</code>.</p>` },
        { title: "Looping over a list", code: String.raw`colors = ["red", "green", "blue"]
for c in colors:
    print(c)
for i, c in enumerate(colors, start=1):
    print(i, c)
print("green" in colors)`, explanation: `<p>The first loop prints each color. <code>enumerate</code> adds a counter: <code>1 red</code>, <code>2 green</code>, <code>3 blue</code>. The membership test prints <code>True</code>.</p>` } ] },

    { title: "List slicing",
      theory: `<p>Slicing uses <code>lst[start:stop:step]</code> and returns a <strong>new list</strong>. The stop index is excluded. <code>lst[::-1]</code> is a reversed copy and <code>lst[:]</code> is a shallow copy. You can also assign to a slice to replace several items at once.</p>
<p><strong>Things to remember:</strong> a slice is a <em>new</em> list (a shallow copy), so changing the slice does not change the original; slice assignment can change the list length (<code>n[1:3] = [7]</code> replaces two items by one); and <code>del n[1:3]</code> removes a range. Use slices for pagination, taking the first or last few items, rotating and reversing.</p>
<table border="1" cellpadding="4"><tr><th>Goal</th><th>Slice</th></tr>
<tr><td>copy the whole list</td><td><code>n[:]</code></td></tr>
<tr><td>first three / last three</td><td><code>n[:3]</code> / <code>n[-3:]</code></td></tr>
<tr><td>remove first and last</td><td><code>n[1:-1]</code></td></tr>
<tr><td>every other item</td><td><code>n[::2]</code></td></tr></table>`,
      examples: [ { title: "Slices", code: String.raw`n = [10, 20, 30, 40, 50, 60]
print(n[1:4])
print(n[:3])
print(n[-2:])
print(n[::2])
print(n[::-1])
n[1:3] = [21, 31]
print(n)`, explanation: `<p>Output: <code>[20, 30, 40]</code>, <code>[10, 20, 30]</code>, <code>[50, 60]</code>, <code>[10, 30, 50]</code>, <code>[60, 50, 40, 30, 20, 10]</code>, <code>[10, 21, 31, 40, 50, 60]</code>.</p>` },
        { title: "Practical: rotate and paginate", code: String.raw`items = list(range(1, 11))
page_size = 4
for start in range(0, len(items), page_size):
    print("Page:", items[start:start + page_size])
k = 3
print(items[k:] + items[:k])`, explanation: `<p>Slicing in steps of 4 gives pages <code>[1, 2, 3, 4]</code>, <code>[5, 6, 7, 8]</code>, <code>[9, 10]</code> (the last slice is just shorter). Rotating left by 3 prints <code>[4, 5, 6, 7, 8, 9, 10, 1, 2, 3]</code>.</p>` } ] },

    { title: "Adding and removing elements; list methods",
      theory: `<table border="1" cellpadding="4"><tr><th>Method</th><th>Purpose</th></tr>
<tr><td><code>append(x)</code></td><td>add x at the end</td></tr>
<tr><td><code>insert(i, x)</code></td><td>add x at position i</td></tr>
<tr><td><code>extend(iterable)</code></td><td>add all items of another iterable</td></tr>
<tr><td><code>remove(x)</code></td><td>delete first occurrence of x</td></tr>
<tr><td><code>pop(i)</code></td><td>remove and return item at i (default last)</td></tr>
<tr><td><code>del lst[i]</code></td><td>delete by index or slice</td></tr>
<tr><td><code>clear()</code></td><td>remove everything</td></tr>
<tr><td><code>index(x)</code>, <code>count(x)</code></td><td>position / number of occurrences</td></tr>
<tr><td><code>sort()</code>, <code>reverse()</code></td><td>change the list in place</td></tr>
<tr><td><code>sorted(lst)</code></td><td>returns a new sorted list</td></tr>
<tr><td><code>copy()</code></td><td>shallow copy</td></tr></table>
<p>Note that <code>sort()</code>, <code>append()</code> etc. return <code>None</code>: do not write <code>lst = lst.sort()</code>.</p>
<p><strong>Choosing the right method:</strong></p>
<ul><li><code>append(x)</code> adds one item; <code>extend(iterable)</code> adds each item of an iterable. <code>a.append([1, 2])</code> adds one nested list, while <code>a.extend([1, 2])</code> adds two numbers.</li>
<li><code>remove(x)</code> deletes by <em>value</em> (first match, ValueError if absent); <code>pop(i)</code> and <code>del</code> delete by <em>position</em>.</li>
<li>Inserting or deleting near the <em>start</em> of a long list is slow because all later items shift; use <code>collections.deque</code> for queues.</li>
<li>Check before removing: <code>if x in lst: lst.remove(x)</code>, or catch the ValueError.</li></ul>
<p><strong>Common mistakes:</strong> using <code>pop()</code> on an empty list (IndexError); modifying a list while looping over it; and expecting <code>sorted()</code> to change the original list.</p>`,
      examples: [
        { title: "Add and remove", code: String.raw`a = [1, 2, 3]
a.append(4)
a.insert(0, 0)
a.extend([5, 6])
print(a)
a.remove(3)
last = a.pop()
print(last, a)
del a[0]
print(a)`, explanation: `<p>After adding: <code>[0, 1, 2, 3, 4, 5, 6]</code>. After removing 3 and popping 6: <code>6 [0, 1, 2, 4, 5]</code>. After deleting index 0: <code>[1, 2, 4, 5]</code>.</p>` },
        { title: "Sorting and searching", code: String.raw`s = [5, 2, 9, 2, 7]
print(s.count(2), s.index(9))
s.sort()
print(s)
s.reverse()
print(s)
print(sorted(["b", "C", "a"], key=str.lower))
print(max(s), min(s), sum(s))`, explanation: `<p>Prints <code>2 2</code>, then <code>[2, 2, 5, 7, 9]</code>, then <code>[9, 7, 5, 2, 2]</code>, then <code>['a', 'b', 'C']</code>, then <code>9 2 25</code>.</p>` } ] },

    { title: "List comprehension and nested lists",
      theory: `<p>A <strong>list comprehension</strong> builds a list in one line: <code>[expression for item in iterable if condition]</code>. It is shorter than a loop with <code>append</code>.</p>
<ul><li>A lone <code>if</code> at the end <strong>filters</strong>: <code>[n for n in nums if n &gt; 0]</code>.</li>
<li>An <code>if-else</code> at the front <strong>chooses a value</strong>: <code>[n if n &gt; 0 else 0 for n in nums]</code>.</li>
<li>Several <code>for</code> clauses act as nested loops (the first is the outer loop).</li></ul>
<p>A <strong>nested list</strong> is a list that contains lists, e.g. a matrix. Access with two indexes: <code>m[row][col]</code>. Use nested loops to visit every element.</p>
<p><strong>Reading a comprehension:</strong> read it as "give me <em>expression</em> for each <em>item</em> in <em>iterable</em> if <em>condition</em>". With an if/else in the expression the condition moves to the front: <code>["even" if x % 2 == 0 else "odd" for x in nums]</code>. Comprehensions can be nested (<code>[[0] * 3 for _ in range(3)]</code> builds a 3x3 grid), but keep them short - if it needs more than one line, use a normal loop.</p>
<p><strong>Nested list pitfall:</strong> <code>[[0] * 3] * 3</code> repeats the <em>same</em> inner list three times, so changing one row changes all of them. Always build rows with a comprehension.</p>`,
      examples: [
        { title: "Comprehensions", code: String.raw`squares = [x * x for x in range(1, 6)]
evens = [x for x in range(10) if x % 2 == 0]
words = [w.upper() for w in ["a", "b"]]
print(squares)
print(evens)
print(words)`, explanation: `<p>Output: <code>[1, 4, 9, 16, 25]</code>, <code>[0, 2, 4, 6, 8]</code>, <code>['A', 'B']</code>.</p>` },
        { title: "Nested lists (matrix)", code: String.raw`m = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
print(m[1][2])
for row in m:
    print(row)
print([r[0] for r in m])
print(sum(sum(r) for r in m))`, explanation: `<p>Prints <code>6</code>, then each row, then the first column <code>[1, 4, 7]</code>, then the total <code>45</code>.</p>` },
        { title: "Comprehension vs the equivalent loop", code: String.raw`# Loop version
squares_loop = []
for x in range(1, 6):
    if x % 2 == 1:
        squares_loop.append(x * x)

# Comprehension version: [expression  for-clause  if-clause]
squares_comp = [x * x for x in range(1, 6) if x % 2 == 1]

print(squares_loop)
print(squares_comp)
print(squares_loop == squares_comp)`, explanation: `<p>Both build the squares of the odd numbers: <code>[1, 9, 25]</code>, and the last line prints <code>True</code>. Read a comprehension as: "give me <em>x * x</em> for each <em>x</em> in the range, but only if <em>x</em> is odd".</p>` },
        { title: "if vs if-else inside a comprehension", code: String.raw`nums = [1, 2, 3, 4, 5, 6]

# 'if' at the END filters items out
only_even = [n for n in nums if n % 2 == 0]

# 'if-else' at the FRONT chooses a value for every item
labels = ["even" if n % 2 == 0 else "odd" for n in nums]

# Replace negatives with 0
data = [5, -2, 7, -9, 3]
clean = [d if d >= 0 else 0 for d in data]

print(only_even)
print(labels)
print(clean)`, explanation: `<p>Prints <code>[2, 4, 6]</code>, <code>['odd', 'even', 'odd', 'even', 'odd', 'even']</code> and <code>[5, 0, 7, 0, 3]</code>. Rule of thumb: a lone <code>if</code> goes after the loop and <strong>removes</strong> items; an <code>if-else</code> goes before the <code>for</code> and <strong>transforms</strong> every item.</p>` },
        { title: "Nested loops and flattening a matrix", code: String.raw`matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

flat = [value for row in matrix for value in row]
print(flat)

# Transpose: rows become columns
transposed = [[row[i] for row in matrix] for i in range(3)]
print(transposed)

# All (colour, size) combinations
combos = [(c, s) for c in ["red", "blue"] for s in ["S", "M"]]
print(combos)`, explanation: `<p><code>flat</code> is <code>[1, 2, 3, 4, 5, 6, 7, 8, 9]</code>. The transpose is <code>[[1, 4, 7], [2, 5, 8], [3, 6, 9]]</code>. The combinations are <code>[('red', 'S'), ('red', 'M'), ('blue', 'S'), ('blue', 'M')]</code>. With two <code>for</code> clauses, the <strong>first one is the outer loop</strong>, written in the same order as normal nested loops.</p>` },
        { title: "Common mistake: building the matrix with repeated rows", code: String.raw`bad = [[0] * 3] * 3       # three references to the SAME row
bad[0][0] = 1
print(bad)

good = [[0] * 3 for _ in range(3)]   # a new row each time
good[0][0] = 1
print(good)`, explanation: `<p><code>bad</code> prints <code>[[1, 0, 0], [1, 0, 0], [1, 0, 0]]</code> because all three rows are one list. <code>good</code> prints <code>[[1, 0, 0], [0, 0, 0], [0, 0, 0]]</code>. A comprehension runs its expression again for every item, so each row is separate.</p>` } ] },

    { title: "Tuple: creation, indexing, slicing and methods",
      theory: `<p>A <strong>tuple</strong> is an ordered collection like a list but <strong>immutable</strong>: items cannot be changed, added or removed after creation. It is written with parentheses.</p>
<ul><li>Create: <code>t = (1, 2, 3)</code>; a one-item tuple needs a comma: <code>(5,)</code>.</li>
<li>Indexing and slicing work exactly as for lists.</li>
<li>Only two methods: <code>count(x)</code> and <code>index(x)</code>.</li>
<li>Tuples are faster, safe from accidental change, and can be used as dictionary keys.</li></ul>
<table border="1" cellpadding="4"><tr><th></th><th>List</th><th>Tuple</th></tr>
<tr><td>Brackets</td><td><code>[ ]</code></td><td><code>( )</code> (or none)</td></tr>
<tr><td>Changeable</td><td>yes</td><td>no</td></tr>
<tr><td>Methods</td><td>many</td><td>only <code>count</code>, <code>index</code></td></tr>
<tr><td>Typical meaning</td><td>a collection of similar items</td><td>a record: fixed fields (x, y), (name, age)</td></tr>
<tr><td>Hashable (dict key)</td><td>no</td><td>yes, if all items are hashable</td></tr></table>
<p><strong>Pitfalls:</strong> forgetting the comma in a one-item tuple; assuming a tuple is deeply immutable (it can hold a list that changes); and trying <code>t.append(x)</code> - build a new tuple with <code>t + (x,)</code> instead.</p>`,
      examples: [ { title: "Tuple basics", code: String.raw`t = (10, 20, 30, 20, 40)
print(t[0], t[-1], t[1:3])
print(t.count(20), t.index(30))
single = (5,)
print(type(single), type((5)))
try:
    t[0] = 99
except TypeError as e:
    print("Error:", e)`, explanation: `<p>Prints <code>10 40 (20, 30)</code>, <code>2 2</code>, then <code>&lt;class 'tuple'&gt; &lt;class 'int'&gt;</code> (without the comma it is just an int) and a TypeError message because tuples are immutable.</p>` },
        { title: "Practical: tuples as fixed records and keys", code: String.raw`locations = {(12.9, 77.6): "Bangalore", (19.1, 72.9): "Mumbai"}
print(locations[(19.1, 72.9)])
rgb = (255, 128, 0)
r, g, b = rgb
print(f"red={r} green={g} blue={b}")
print(tuple([1, 2, 3]), list((4, 5)))
print((1, 2) + (3,), (0,) * 3)`, explanation: `<p>Tuples are hashable so they can be dictionary keys: prints <code>Mumbai</code>. Then <code>red=255 green=128 blue=0</code>. Conversions give <code>(1, 2, 3) [4, 5]</code>. Tuples can be joined and repeated into new tuples: <code>(1, 2, 3) (0, 0, 0)</code>.</p>` } ] },

    { title: "Tuple packing, unpacking and immutability",
      theory: `<p><strong>Packing</strong> means putting several values into a tuple: <code>t = 1, 2, 3</code>. <strong>Unpacking</strong> assigns the items to variables: <code>a, b, c = t</code>. The number of variables must match, unless you use <code>*</code> to collect extras.</p>
<p>Unpacking gives the elegant swap <code>a, b = b, a</code>, and functions can "return multiple values" by returning a tuple.</p>
<p>Immutability is shallow: a tuple holding a list cannot change which list it holds, but the list itself can still be modified.</p>
<p><strong>Where you meet unpacking every day:</strong> <code>for key, value in d.items()</code>, <code>for i, x in enumerate(...)</code>, functions returning several values, swapping variables, and splitting data like <code>name, age = "Ann,20".split(",")</code>. Unpacking works with lists and any iterable, not only tuples. Use <code>_</code> for a value you do not need: <code>x, _, z = (1, 2, 3)</code>.</p>`,
      examples: [ { title: "Packing and unpacking", code: String.raw`point = 3, 4
x, y = point
print(x, y)
a, b = 1, 2
a, b = b, a
print(a, b)
first, *rest = (1, 2, 3, 4)
print(first, rest)

def min_max(nums):
    return min(nums), max(nums)

lo, hi = min_max([4, 1, 9])
print(lo, hi)

t = ([1, 2], 3)
t[0].append(99)
print(t)`, explanation: `<p>Prints <code>3 4</code>, the swapped <code>2 1</code>, <code>1 [2, 3, 4]</code>, <code>1 9</code>, and finally <code>([1, 2, 99], 3)</code> - the inner list changed even though the tuple is immutable.</p>` },
        { title: "Common mistake: wrong number of variables", code: String.raw`t = (1, 2, 3)
try:
    a, b = t
except ValueError as e:
    print("Error:", e)
a, *middle, c = (10, 20, 30, 40, 50)
print(a, middle, c)
for name, score in [("Ann", 90), ("Raj", 75)]:
    print(name, score)`, explanation: `<p>Two variables cannot hold three values, so a ValueError (<code>too many values to unpack</code>) is printed. A starred name absorbs the extra items: <code>10 [20, 30, 40] 50</code>. Unpacking in a for loop prints <code>Ann 90</code> and <code>Raj 75</code>.</p>` } ] },

    { title: "Set: creation, add and remove",
      theory: `<p>A <strong>set</strong> is an <em>unordered</em> collection of <strong>unique</strong> items, written with braces. It has no indexing. Duplicates are removed automatically, and membership tests (<code>x in s</code>) are very fast. Items must be hashable (numbers, strings, tuples - not lists).</p>
<ul><li>Create: <code>{1, 2, 3}</code> or <code>set([1, 2, 2])</code>. An empty set is <code>set()</code> because <code>{}</code> is an empty dictionary.</li>
<li><code>add(x)</code> adds one item; <code>update(iterable)</code> adds many.</li>
<li><code>remove(x)</code> raises KeyError if missing; <code>discard(x)</code> does not; <code>pop()</code> removes an arbitrary item; <code>clear()</code> empties it.</li></ul>
<p><strong>Why sets are fast:</strong> a set stores items in a hash table. To test <code>x in s</code> Python computes the hash of <code>x</code> and jumps straight to the right slot - about the same time for 10 items or 10 million. Searching a list, by contrast, checks items one by one.</p>
<p><strong>Typical uses:</strong> removing duplicates, fast membership tests, finding common or missing items between collections. <strong>Pitfalls:</strong> sets have no order and no indexing (<code>s[0]</code> is a TypeError), so never rely on the printed order; converting a list to a set loses duplicates and order (use <code>dict.fromkeys(lst)</code> to deduplicate while keeping order).</p>`,
      examples: [ { title: "Set basics", code: String.raw`s = {3, 1, 2, 3, 1}
print(len(s), 2 in s)
s.add(10)
s.update([20, 30])
s.remove(1)
s.discard(999)
print(sorted(s))
print(set("hello") == {"h", "e", "l", "o"})
print(list(set([1, 1, 2, 2, 3])))`, explanation: `<p>The set has 3 unique items so it prints <code>3 True</code>. After the changes the sorted view is <code>[2, 3, 10, 20, 30]</code>. Then <code>True</code> and the duplicate-free list <code>[1, 2, 3]</code>.</p>` },
        { title: "Common mistake: empty set and fast membership", code: String.raw`empty = {}
print(type(empty))
empty_set = set()
print(type(empty_set))
try:
    bad = {[1, 2], 3}
except TypeError as e:
    print("Error:", e)
emails = ["a@x.com", "b@x.com", "a@x.com"]
print(len(set(emails)), "unique emails")`, explanation: `<p><code>{}</code> is a dict: <code>&lt;class 'dict'&gt;</code>; use <code>set()</code> for an empty set: <code>&lt;class 'set'&gt;</code>. Lists are unhashable, so putting one in a set gives a TypeError. Last line prints <code>2 unique emails</code>.</p>` } ] },

    { title: "Set operations and frozen sets",
      theory: `<table border="1" cellpadding="4"><tr><th>Operation</th><th>Operator</th><th>Method</th></tr>
<tr><td>Union (all items)</td><td><code>a | b</code></td><td><code>a.union(b)</code></td></tr>
<tr><td>Intersection (common)</td><td><code>a &amp; b</code></td><td><code>a.intersection(b)</code></td></tr>
<tr><td>Difference (in a, not b)</td><td><code>a - b</code></td><td><code>a.difference(b)</code></td></tr>
<tr><td>Symmetric difference (in exactly one)</td><td><code>a ^ b</code></td><td><code>a.symmetric_difference(b)</code></td></tr></table>
<p>Also <code>a.issubset(b)</code>, <code>a.issuperset(b)</code> and <code>a.isdisjoint(b)</code>.</p>
<p>A <strong>frozenset</strong> is an immutable set made with <code>frozenset(iterable)</code>. It cannot be changed, but it can be a dictionary key or a member of another set.</p>
<p><strong>Operator versus method:</strong> operators need both sides to be sets; methods accept any iterable (<code>{1, 2}.union([3])</code> works, <code>{1, 2} | [3]</code> does not). The in-place forms (<code>|=</code>, <code>&amp;=</code>, <code>-=</code>, <code>^=</code>, or <code>update</code>, <code>intersection_update</code>) change the set instead of creating a new one.</p>
<table border="1" cellpadding="4"><tr><th>Real-world question</th><th>Operation</th></tr>
<tr><td>Which customers bought A or B?</td><td>union</td></tr>
<tr><td>Which bought both?</td><td>intersection</td></tr>
<tr><td>Which bought A but not B?</td><td>difference</td></tr>
<tr><td>Which bought exactly one?</td><td>symmetric difference</td></tr></table>`,
      examples: [
        { title: "Set algebra", code: String.raw`a = {1, 2, 3, 4}
b = {3, 4, 5, 6}
print(a | b)
print(a & b)
print(a - b)
print(b - a)
print(a ^ b)
print({1, 2}.issubset(a))`, explanation: `<p>Output: <code>{1, 2, 3, 4, 5, 6}</code>, <code>{3, 4}</code>, <code>{1, 2}</code>, <code>{5, 6}</code>, <code>{1, 2, 5, 6}</code>, <code>True</code>.</p>` },
        { title: "frozenset", code: String.raw`f = frozenset([1, 2, 3])
print(f)
try:
    f.add(4)
except AttributeError as e:
    print("Error:", e)
d = {f: "immutable key"}
print(d[frozenset([3, 2, 1])])`, explanation: `<p>Frozen sets have no <code>add</code>, so an AttributeError is caught. The frozenset works as a dictionary key; the lookup prints <code>immutable key</code> because set equality ignores order.</p>` } ] },

    { title: "Dictionary: creation, access and updating",
      theory: `<p>A <strong>dictionary</strong> stores <strong>key: value</strong> pairs in braces. Keys must be unique and immutable (strings, numbers, tuples). Values can be anything. Since Python 3.7 dictionaries remember insertion order.</p>
<ul><li>Create: <code>d = {"name": "Ann", "age": 20}</code>, <code>dict(a=1, b=2)</code>.</li>
<li>Access: <code>d["name"]</code> (KeyError if missing) or <code>d.get("x", default)</code> (safe).</li>
<li>Update/add: <code>d["age"] = 21</code> changes an existing key or creates a new one.</li></ul>
<p><strong>How a dictionary works:</strong> like a set, a dictionary uses a hash table, so looking up a key is very fast no matter how large the dictionary is. That is why dictionaries are the natural choice for "look up by name/id" problems: phone books, settings, counting, caching.</p>
<p><strong>Rules for keys:</strong> keys must be unique (a repeated key overwrites the earlier value) and hashable (strings, numbers, tuples of those; not lists, sets or dicts). <strong>Pitfalls:</strong> <code>d[key]</code> raises <code>KeyError</code> when the key is missing - use <code>get</code> or test with <code>in</code>; <code>key in d</code> checks <em>keys</em>, not values (use <code>value in d.values()</code>); and <code>{}</code> creates an empty dict, not a set.</p>`,
      examples: [ { title: "Access and update", code: String.raw`student = {"name": "Ann", "age": 20}
print(student["name"])
print(student.get("grade", "N/A"))
student["age"] = 21
student["grade"] = "A"
print(student)
print("name" in student, len(student))`, explanation: `<p>prints <code>Ann</code>, <code>N/A</code>, then <code>{'name': 'Ann', 'age': 21, 'grade': 'A'}</code>, then <code>True 3</code>.</p>` },
        { title: "Common mistake: KeyError", code: String.raw`prices = {"apple": 40, "milk": 25}
try:
    print(prices["bread"])
except KeyError as e:
    print("Missing key:", e)
print(prices.get("bread"))
print(prices.get("bread", 0))
if "milk" in prices:
    print("milk costs", prices["milk"])`, explanation: `<p>Direct lookup of a missing key raises KeyError: <code>Missing key: 'bread'</code>. <code>get</code> returns <code>None</code> or your default <code>0</code>. Last line: <code>milk costs 25</code>.</p>` },
        { title: "Looping over a dictionary", code: String.raw`marks = {"Ann": 90, "Raj": 72, "Mia": 85}
for name in marks:
    print(name)
for name, m in marks.items():
    print(f"{name} scored {m}")
print(sum(marks.values()) / len(marks))`, explanation: `<p>Looping directly yields keys: Ann, Raj, Mia. <code>items()</code> gives pairs: <code>Ann scored 90</code> etc. The average of the values is <code>82.33333333333333</code>.</p>` } ] },

    { title: "Adding, deleting and dictionary methods",
      theory: `<table border="1" cellpadding="4"><tr><th>Method</th><th>Purpose</th></tr>
<tr><td><code>keys()</code>, <code>values()</code>, <code>items()</code></td><td>views of keys, values, (key, value) pairs</td></tr>
<tr><td><code>get(k, default)</code></td><td>safe lookup</td></tr>
<tr><td><code>update(other)</code></td><td>merge another dict in</td></tr>
<tr><td><code>pop(k)</code></td><td>remove key and return its value</td></tr>
<tr><td><code>popitem()</code></td><td>remove the last inserted pair</td></tr>
<tr><td><code>setdefault(k, v)</code></td><td>get k, inserting v if missing</td></tr>
<tr><td><code>del d[k]</code></td><td>delete a key</td></tr>
<tr><td><code>clear()</code>, <code>copy()</code></td><td>empty / shallow copy</td></tr></table>
<p><strong>Notes:</strong> <code>keys()</code>, <code>values()</code> and <code>items()</code> return live <em>views</em> - they reflect later changes; wrap them in <code>list()</code> for a snapshot. <code>update</code> overwrites existing keys. <code>pop(k, default)</code> avoids a KeyError. From Python 3.9 you can merge with <code>a | b</code> (right side wins). Python 3.7+ keeps <strong>insertion order</strong>; updating an existing key keeps its position, deleting and re-adding moves it to the end.</p>`,
      examples: [ { title: "Methods in action", code: String.raw`d = {"a": 1, "b": 2}
d.update({"c": 3, "a": 10})
print(d)
print(list(d.keys()), list(d.values()))
for k, v in d.items():
    print(k, "->", v)
print(d.pop("b"))
del d["c"]
print(d)
d.setdefault("z", 0)
print(d)`, explanation: `<p>After update: <code>{'a': 10, 'b': 2, 'c': 3}</code>. Then keys and values lists, three <code>key -> value</code> lines, <code>2</code> from pop, <code>{'a': 10}</code> after deletion, and <code>{'a': 10, 'z': 0}</code>.</p>` },
        { title: "Practical: merge and invert inventory data", code: String.raw`stock = {"pen": 10, "book": 5}
new = {"book": 8, "bag": 2}
merged = {**stock, **new}
print(merged)
stock.update(new)
print(stock == merged)
cart = {}
for item in ["pen", "pen", "bag"]:
    cart[item] = cart.get(item, 0) + 1
print(cart)
print(sorted(merged.items(), key=lambda kv: kv[1]))`, explanation: `<p>Merging with <code>**</code> lets later values win: <code>{'pen': 10, 'book': 8, 'bag': 2}</code>. In-place <code>update</code> gives an equal dict: <code>True</code>. The counting loop prints <code>{'pen': 2, 'bag': 1}</code>. Sorting items by value gives <code>[('bag', 2), ('book', 8), ('pen', 10)]</code>.</p>` } ] },

    { title: "Nested dictionaries and dictionary comprehension",
      theory: `<p>Dictionary values can themselves be dictionaries (or lists), modelling structured data such as records. Access with chained keys: <code>d["Ann"]["age"]</code>.</p>
<p>A <strong>dictionary comprehension</strong> builds a dict in one expression: <code>{key_expr: value_expr for item in iterable if condition}</code>.</p>
<p><strong>Handling nested data safely:</strong> chained lookups such as <code>d["a"]["b"]</code> fail if any level is missing. Use <code>d.get("a", {}).get("b")</code> for optional data. Nested dictionaries are the same structure as JSON, so they are used to represent API responses and configuration files. Remember that copying a nested dictionary with <code>copy()</code> copies only the top level - use <code>copy.deepcopy</code> for a fully independent copy.</p>
<p>Set and list comprehensions follow the same pattern: <code>{x % 3 for x in range(10)}</code> builds a set.</p>`,
      examples: [
        { title: "Nested dictionary", code: String.raw`people = {
    "Ann": {"age": 20, "city": "Pune"},
    "Raj": {"age": 25, "city": "Delhi"},
}
print(people["Raj"]["city"])
people["Ann"]["age"] += 1
people["Mia"] = {"age": 22, "city": "Goa"}
for name, info in people.items():
    print(name, info["age"], info["city"])`, explanation: `<p>Prints <code>Delhi</code>, then one line for each person: <code>Ann 21 Pune</code>, <code>Raj 25 Delhi</code>, <code>Mia 22 Goa</code>.</p>` },
        { title: "Dictionary comprehension", code: String.raw`squares = {n: n * n for n in range(1, 6)}
print(squares)
words = ["apple", "kiwi", "banana"]
lengths = {w: len(w) for w in words}
print(lengths)
flipped = {v: k for k, v in lengths.items()}
print(flipped)
print({k: v for k, v in squares.items() if v > 5})`, explanation: `<p>Outputs <code>{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}</code>, <code>{'apple': 5, 'kiwi': 4, 'banana': 6}</code>, the flipped <code>{5: 'apple', 4: 'kiwi', 6: 'banana'}</code>, and the filtered <code>{3: 9, 4: 16, 5: 25}</code>.</p>` } ] }
,
    { title: "Choosing the right data structure",
      theory: `<p>Picking the right container makes code simpler and faster. Ask: <em>Is order important? Will it change? Do I need uniqueness? Do I look things up by a label?</em></p>
<table border="1" cellpadding="4"><tr><th></th><th>list</th><th>tuple</th><th>set</th><th>dict</th></tr>
<tr><td>Syntax</td><td><code>[1, 2]</code></td><td><code>(1, 2)</code></td><td><code>{1, 2}</code></td><td><code>{"a": 1}</code></td></tr>
<tr><td>Ordered</td><td>yes</td><td>yes</td><td>no</td><td>yes (insertion order)</td></tr>
<tr><td>Mutable</td><td>yes</td><td>no</td><td>yes</td><td>yes</td></tr>
<tr><td>Duplicates</td><td>allowed</td><td>allowed</td><td>no</td><td>keys unique</td></tr>
<tr><td>Indexing</td><td>by position</td><td>by position</td><td>none</td><td>by key</td></tr>
<tr><td>Membership test</td><td>slow (scans)</td><td>slow (scans)</td><td>fast</td><td>fast (keys)</td></tr>
<tr><td>Use for</td><td>sequences that change</td><td>fixed records, dict keys</td><td>unique items, set maths</td><td>lookup by name or id</td></tr></table>
<p><strong>Rules of thumb:</strong> a list of similar things &rarr; list; a fixed group of different fields &rarr; tuple (or a dataclass); "have I seen this before?" &rarr; set; "what is the value for this name?" &rarr; dict. Convert between them with <code>list()</code>, <code>tuple()</code>, <code>set()</code> and <code>dict()</code>.</p>`,
      examples: [
        { title: "One of each", code: String.raw`point = (3, 4)
cart = ["pen", "book"]
tags = {"python", "code"}
user = {"name": "Ann", "age": 20}
for obj in (point, cart, tags, user):
    print(type(obj).__name__, len(obj))
print(len(set(cart + ["pen"])))`, explanation: `<p>Each structure has two items, so the loop prints <code>tuple 2</code>, <code>list 2</code>, <code>set 2</code>, <code>dict 2</code>. Adding a duplicate "pen" and converting to a set still leaves <code>2</code> unique items.</p>` },
        { title: "Converting between structures", code: String.raw`data = [3, 1, 3, 2]
print(set(data), tuple(data), sorted(set(data)))
pairs = [("a", 1), ("b", 2)]
d = dict(pairs)
print(d, list(d), list(d.items()))
print(dict(zip(["x", "y"], [10, 20])))`, explanation: `<p>Line 1: <code>{1, 2, 3} (3, 1, 3, 2) [1, 2, 3]</code>. A list of pairs becomes a dictionary: <code>{'a': 1, 'b': 2} ['a', 'b'] [('a', 1), ('b', 2)]</code>. <code>zip</code> of keys and values gives <code>{'x': 10, 'y': 20}</code>.</p>` } ] },

    { title: "Sorting: sort() versus sorted()",
      theory: `<p>Sorting is one of the most common operations. Python gives two tools:</p>
<table border="1" cellpadding="4"><tr><th></th><th><code>lst.sort()</code></th><th><code>sorted(iterable)</code></th></tr>
<tr><td>Changes the original</td><td>yes (in place)</td><td>no</td></tr>
<tr><td>Returns</td><td><code>None</code></td><td>a new list</td></tr>
<tr><td>Works on</td><td>lists only</td><td>any iterable (tuple, set, dict keys, string)</td></tr></table>
<p>Both accept <code>reverse=True</code> and <code>key=function</code>. The <strong>key</strong> function is called once per item and the results are compared instead of the items themselves: <code>key=len</code>, <code>key=str.lower</code>, <code>key=lambda s: s[1]</code>.</p>
<p><strong>Stability:</strong> Python's sort is stable - items with equal keys keep their original relative order. That lets you sort by several fields: sort by the secondary key first, then by the primary key, or return a tuple key such as <code>(-score, name)</code> (minus for descending numbers).</p>
<p><strong>Pitfalls:</strong> <code>x = x.sort()</code> sets x to <code>None</code>; mixing incomparable types (<code>[1, "a"]</code>) raises TypeError; and sorting a dictionary gives only its keys unless you sort <code>d.items()</code>.</p>`,
      examples: [
        { title: "sort and sorted", code: String.raw`nums = [5, 2, 9, 1]
print(sorted(nums), nums)
r = nums.sort()
print(r, nums)
print(sorted(nums, reverse=True))
words = ["pear", "fig", "banana", "kiwi"]
print(sorted(words, key=len))`, explanation: `<p><code>sorted</code> leaves the list untouched: <code>[1, 2, 5, 9] [5, 2, 9, 1]</code>. <code>sort()</code> returns None but changes the list: <code>None [1, 2, 5, 9]</code>. Reverse: <code>[9, 5, 2, 1]</code>. By length (stable, so pear stays before kiwi): <code>['fig', 'pear', 'kiwi', 'banana']</code>.</p>` },
        { title: "Sorting records and dictionaries", code: String.raw`students = [("Raj", 90), ("Ann", 85), ("Mia", 90)]
print(sorted(students, key=lambda s: s[1], reverse=True))
print(sorted(students, key=lambda s: (-s[1], s[0])))
scores = {"Ann": 90, "Raj": 85, "Mia": 95}
print(sorted(scores, key=scores.get, reverse=True))
print(sorted(scores.items(), key=lambda kv: kv[1])[0])`, explanation: `<p>Highest score first, ties in original order: <code>[('Raj', 90), ('Mia', 90), ('Ann', 85)]</code>. With the tuple key, ties are sorted by name: <code>[('Mia', 90), ('Raj', 90), ('Ann', 85)]</code>. Dictionary keys by value: <code>['Mia', 'Ann', 'Raj']</code>. Lowest scoring item: <code>('Raj', 85)</code>.</p>` },
        { title: "Common mistakes", code: String.raw`nums = [3, 1, 2]
nums = nums.sort()
print(nums)
try:
    sorted([1, "a"])
except TypeError as e:
    print("Error:", e)`, explanation: `<p>The first print shows <code>None</code>, because <code>sort()</code> returns None and we overwrote the list. Mixed types cannot be ordered: <code>Error: '&lt;' not supported between instances of 'str' and 'int'</code>.</p>` } ] },

    { title: "Copying: shallow copy versus deepcopy",
      theory: `<p>Assignment never copies a list, set or dict: <code>b = a</code> makes a second <em>name</em> for the same object. To get an independent object you must copy.</p>
<table border="1" cellpadding="4"><tr><th>Way</th><th>What you get</th></tr>
<tr><td><code>b = a</code></td><td>same object (alias)</td></tr>
<tr><td><code>a.copy()</code>, <code>a[:]</code>, <code>list(a)</code>, <code>dict(d)</code></td><td><strong>shallow</strong> copy: new outer container, same inner objects</td></tr>
<tr><td><code>copy.deepcopy(a)</code></td><td><strong>deep</strong> copy: everything copied recursively</td></tr></table>
<p>A shallow copy is enough when the items are immutable (numbers, strings, tuples). If the items are themselves lists or dictionaries, the copy and the original <em>share</em> those inner objects, so changing an inner list shows up in both. Use <code>copy.deepcopy</code> there.</p>
<p><strong>Classic trap:</strong> <code>[[0] * 3] * 3</code> creates three references to the same row. Build grids with <code>[[0] * 3 for _ in range(3)]</code>. Also remember that function arguments are passed by object reference, so a function that modifies a list argument changes the caller's list.</p>`,
      examples: [
        { title: "Alias versus copy", code: String.raw`a = [1, 2, 3]
b = a
c = a.copy()
d = a[:]
a.append(4)
print(a, b, c, d)`, explanation: `<p><code>b</code> is the same list as <code>a</code>, so it sees the append. The copies do not. Output: <code>[1, 2, 3, 4] [1, 2, 3, 4] [1, 2, 3] [1, 2, 3]</code>.</p>` },
        { title: "Shallow versus deep", code: String.raw`import copy
orig = [[1, 2], [3, 4]]
shallow = orig.copy()
deep = copy.deepcopy(orig)
orig[0].append(99)
print(shallow)
print(deep)
print(shallow[0] is orig[0], deep[0] is orig[0])`, explanation: `<p>The shallow copy shares the inner lists, so it shows the 99: <code>[[1, 2, 99], [3, 4]]</code>. The deep copy is unaffected: <code>[[1, 2], [3, 4]]</code>. Last line: <code>True False</code>.</p>` },
        { title: "The repeated-row trap", code: String.raw`grid = [[0] * 3] * 3
grid[0][0] = 1
print(grid)
grid = [[0] * 3 for _ in range(3)]
grid[0][0] = 1
print(grid)`, explanation: `<p>With <code>*</code> all three rows are one list: <code>[[1, 0, 0], [1, 0, 0], [1, 0, 0]]</code>. The comprehension creates separate rows: <code>[[1, 0, 0], [0, 0, 0], [0, 0, 0]]</code>.</p>` } ] },

    { title: "The collections module: Counter, defaultdict and deque",
      theory: `<p>The standard library module <code>collections</code> offers specialised containers that remove a lot of boilerplate.</p>
<table border="1" cellpadding="4"><tr><th>Class</th><th>What it is</th><th>Typical use</th></tr>
<tr><td><code>Counter</code></td><td>dict that counts hashable items; missing items count as 0</td><td>word and letter frequency, <code>most_common(n)</code></td></tr>
<tr><td><code>defaultdict(factory)</code></td><td>dict that creates a default value for a missing key</td><td>grouping (<code>list</code>), counting (<code>int</code>)</td></tr>
<tr><td><code>deque</code></td><td>double-ended queue with fast add/remove at both ends</td><td>queues, sliding windows, undo history</td></tr></table>
<p><strong>Why deque?</strong> <code>list.pop(0)</code> and <code>list.insert(0, x)</code> are slow for large lists because every item shifts; <code>deque.popleft()</code> and <code>appendleft()</code> take constant time. <strong>Pitfall:</strong> a <code>defaultdict</code> creates the key even when you only read it (<code>d["x"]</code> inserts "x"), so test with <code>in</code> if that matters.</p>`,
      examples: [
        { title: "Counter, defaultdict and deque", code: String.raw`from collections import Counter, defaultdict, deque
c = Counter("banana")
print(c)
print(c.most_common(2))
print(Counter(["a", "b", "a"])["a"])
groups = defaultdict(list)
for w in ["ant", "bee", "ape"]:
    groups[w[0]].append(w)
print(dict(groups))
q = deque([1, 2, 3])
q.append(4)
q.appendleft(0)
print(q.popleft(), q.pop(), list(q))`, explanation: `<p><code>Counter({'a': 3, 'n': 2, 'b': 1})</code>, then the two most common <code>[('a', 3), ('n', 2)]</code>, then <code>2</code>. Grouping words by first letter: <code>{'a': ['ant', 'ape'], 'b': ['bee']}</code>. The deque becomes 0 1 2 3 4; removing both ends prints <code>0 4 [1, 2, 3]</code>.</p>` },
        { title: "defaultdict(int) and Counter arithmetic", code: String.raw`from collections import Counter, defaultdict
count = defaultdict(int)
for ch in "hello":
    count[ch] += 1
print(dict(count))
a = Counter("aab")
b = Counter("abc")
print(a + b, a - b)
print({}.get("x"), defaultdict(int)["x"])`, explanation: `<p>No <code>get</code> needed: <code>{'h': 1, 'e': 1, 'l': 2, 'o': 1}</code>. Counters can be added and subtracted (negative counts are dropped): <code>Counter({'a': 3, 'b': 2, 'c': 1}) Counter({'a': 1})</code>. A plain dict returns <code>None</code> for a missing key, a defaultdict(int) returns <code>0</code>: <code>None 0</code>.</p>` } ] },

    { title: "Hashability and dictionary ordering",
      theory: `<p>An object is <strong>hashable</strong> if it has a hash value that never changes during its life. Sets and dictionary keys must be hashable, because the hash decides where the item is stored.</p>
<table border="1" cellpadding="4"><tr><th>Hashable</th><th>Not hashable</th></tr>
<tr><td>int, float, str, bool, None</td><td>list</td></tr>
<tr><td>tuple (if its items are hashable)</td><td>set</td></tr>
<tr><td>frozenset</td><td>dict</td></tr></table>
<p><strong>Equal objects must have equal hashes</strong>, so <code>1</code>, <code>1.0</code> and <code>True</code> are the <em>same</em> key in a dictionary. Mutable containers are excluded because changing them would change their hash and the item could never be found again.</p>
<p><strong>Ordering:</strong> since Python 3.7 a dict remembers insertion order (a guaranteed feature); a set does not guarantee any order. Two dicts are equal when they have the same keys and values, regardless of order. Updating the value of an existing key keeps its position; deleting a key and adding it again moves it to the end.</p>`,
      examples: [
        { title: "Hashing and ordering", code: String.raw`print(hash("abc") == hash("abc"), hash((1, 2)) == hash((1, 2)))
try:
    hash([1, 2])
except TypeError as e:
    print("Error:", e)
d = {}
d["b"] = 1
d["a"] = 2
d["c"] = 3
print(list(d))
d["b"] = 10
print(list(d))
del d["b"]
d["b"] = 5
print(list(d))
print({1, 2} == {2, 1}, {"a": 1, "b": 2} == {"b": 2, "a": 1})`, explanation: `<p>Prints <code>True True</code>, then <code>Error: unhashable type: 'list'</code>. Insertion order <code>['b', 'a', 'c']</code> is kept after updating b. Deleting and re-adding b moves it to the end: <code>['a', 'c', 'b']</code>. Finally <code>True True</code> because equality ignores order.</p>` },
        { title: "Key collisions and tuple keys", code: String.raw`d = {1: "int", 1.0: "float", True: "bool"}
print(d)
seen = {(1, 2), (2, 1), (1, 2)}
print(len(seen))
try:
    bad = {[1, 2]: "list"}
except TypeError as e:
    print("Error:", e)`, explanation: `<p><code>1</code>, <code>1.0</code> and <code>True</code> are equal, so they are one key whose first spelling is kept and whose value is overwritten: <code>{1: 'bool'}</code>. Tuples are ordered, so <code>(1, 2)</code> and <code>(2, 1)</code> differ: <code>2</code>. A list key fails: <code>Error: unhashable type: 'list'</code>.</p>` } ] },

    { title: "Performance: a Big-O cheat table",
      theory: `<p><strong>Big-O</strong> describes how the running time grows as the data grows. <code>O(1)</code> means constant time (does not depend on size), <code>O(n)</code> grows in proportion to the number of items, and <code>O(n log n)</code> is typical for sorting.</p>
<table border="1" cellpadding="4"><tr><th>Operation</th><th>list</th><th>set</th><th>dict</th><th>deque</th></tr>
<tr><td>index / get by key</td><td>O(1)</td><td>-</td><td>O(1)</td><td>O(n) in the middle</td></tr>
<tr><td><code>x in</code> container</td><td>O(n)</td><td>O(1)</td><td>O(1)</td><td>O(n)</td></tr>
<tr><td>append / add</td><td>O(1)</td><td>O(1)</td><td>O(1)</td><td>O(1)</td></tr>
<tr><td>insert or delete at the front</td><td>O(n)</td><td>-</td><td>-</td><td>O(1)</td></tr>
<tr><td>insert or delete in the middle</td><td>O(n)</td><td>-</td><td>-</td><td>O(n)</td></tr>
<tr><td>sort</td><td>O(n log n)</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td>iterate over all</td><td>O(n)</td><td>O(n)</td><td>O(n)</td><td>O(n)</td></tr></table>
<p>The set and dict figures are <em>average</em> cases. <strong>Practical advice:</strong> if you test membership many times, convert the list to a set first; if you repeatedly remove from the front, use a deque; if the data is sorted, the <code>bisect</code> module finds items in O(log n). Do not optimize prematurely - write clear code first and measure.</p>`,
      examples: [
        { title: "Counting steps: linear scan versus hash lookup", code: String.raw`def linear_steps(lst, target):
    steps = 0
    for x in lst:
        steps += 1
        if x == target:
            break
    return steps

data = list(range(1000))
print(linear_steps(data, 999), linear_steps(data, 0))
s = set(data)
print(999 in s, 5000 in s)`, explanation: `<p>Finding the last item scans everything (<code>1000</code> steps); finding the first takes <code>1</code> step. A set answers with one hash lookup regardless of position: <code>True False</code>.</p>` },
        { title: "Binary search on sorted data", code: String.raw`import bisect
sorted_data = list(range(0, 1000, 2))
i = bisect.bisect_left(sorted_data, 500)
print(i, sorted_data[i])
bisect.insort(sorted_data, 501)
print(sorted_data[249:253])`, explanation: `<p><code>bisect_left</code> finds the position of 500 by halving the search range (about 10 steps for 500 items): <code>250 500</code>. <code>insort</code> inserts 501 while keeping the list sorted: <code>[498, 500, 501, 502]</code>.</p>` } ] }
  ],
  exercises: [
    { title: "[List] Sum and average", problem: `<p>For <code>marks = [72, 85, 90, 66, 78]</code> print the sum, the average, the highest and the lowest.</p>`, starter: String.raw`marks = [72, 85, 90, 66, 78]
# write your code here
`, hint: `Use <code>sum()</code>, <code>len()</code>, <code>max()</code>, <code>min()</code>.`, solution: String.raw`marks = [72, 85, 90, 66, 78]
print(sum(marks))
print(sum(marks) / len(marks))
print(max(marks))
print(min(marks))` },
    { title: "[List] Add and remove", problem: `<p>Start with <code>[1, 2, 3]</code>. Append 4, insert 0 at the front, remove 2, then print the list (<code>[0, 1, 3, 4]</code>).</p>`, starter: String.raw`a = [1, 2, 3]
# write your code here
`, hint: `Use <code>append</code>, <code>insert</code>, <code>remove</code>.`, solution: String.raw`a = [1, 2, 3]
a.append(4)
a.insert(0, 0)
a.remove(2)
print(a)` },
    { title: "[List] Slicing", problem: `<p>From <code>n = list(range(1, 11))</code> print: the first 3 items, the last 3 items, every second item, and the list reversed.</p>`, starter: String.raw`n = list(range(1, 11))
# write your code here
`, hint: `<code>n[:3]</code>, <code>n[-3:]</code>, <code>n[::2]</code>, <code>n[::-1]</code>.`, solution: String.raw`n = list(range(1, 11))
print(n[:3])
print(n[-3:])
print(n[::2])
print(n[::-1])` },
    { title: "[List - predict the output] Alias and slices", problem: `<p>Predict the output, then run to check:</p><pre>a = [1, 2, 3, 4, 5]
b = a
b[0] = 99
print(a[:2], a[-2:], a[::2])</pre>`, starter: String.raw`a = [1, 2, 3, 4, 5]
b = a
b[0] = 99
print(a[:2], a[-2:], a[::2])
# My prediction:
`, hint: `<code>b</code> is another name for the same list, so <code>a</code> also has 99 as its first item.`, solution: String.raw`a = [1, 2, 3, 4, 5]
b = a
b[0] = 99
print(a[:2], a[-2:], a[::2])
# Output: [99, 2] [4, 5] [99, 3, 5]` },
    { title: "[List] Comprehension", problem: `<p>Using list comprehensions, create (a) the cubes of 1..5 and (b) the numbers from 1..30 divisible by 3 or 5. Print both.</p>`, starter: String.raw`# write your code here
`, hint: `<code>[x**3 for x in range(1, 6)]</code> and add an <code>if</code> clause with <code>or</code>.`, solution: String.raw`cubes = [x ** 3 for x in range(1, 6)]
div = [x for x in range(1, 31) if x % 3 == 0 or x % 5 == 0]
print(cubes)
print(div)` },
    { title: "[Sorting - find the bug] sort() returns None", problem: `<p>The code should print the smallest number (1) but crashes. Fix it.</p>`, starter: String.raw`nums = [3, 1, 2]
nums = nums.sort()
print(nums[0])
`, hint: `<code>sort()</code> changes the list in place and returns <code>None</code>. Do not assign its result.`, solution: String.raw`nums = [3, 1, 2]
nums.sort()
print(nums[0])` },
    { title: "[List] Remove duplicates and second largest", problem: `<p>For <code>data = [4, 7, 4, 9, 7, 1, 9]</code> print the list with duplicates removed (keeping the first-seen order) and the second largest distinct value (7).</p>`, starter: String.raw`data = [4, 7, 4, 9, 7, 1, 9]
# write your code here
`, hint: `Loop and append only if not already in a result list; for the second largest sort the distinct values.`, solution: String.raw`data = [4, 7, 4, 9, 7, 1, 9]
uniq = []
for x in data:
    if x not in uniq:
        uniq.append(x)
print(uniq)
print(sorted(uniq)[-2])` },
    { title: "[Copying - find the bug] Shared rows", problem: `<p>The code should set only the centre cell of a 3x3 grid to 5, but it changes a whole column. Fix the way the grid is built so that <code>[[0, 0, 0], [0, 5, 0], [0, 0, 0]]</code> is printed.</p>`, starter: String.raw`grid = [[0] * 3] * 3
grid[1][1] = 5
print(grid)
`, hint: `Create each row separately with a list comprehension.`, solution: String.raw`grid = [[0] * 3 for _ in range(3)]
grid[1][1] = 5
print(grid)` },
    { title: "[Nested list] Matrix transpose", problem: `<p>Transpose <code>m = [[1, 2, 3], [4, 5, 6]]</code> into <code>[[1, 4], [2, 5], [3, 6]]</code> and print it.</p>`, starter: String.raw`m = [[1, 2, 3], [4, 5, 6]]
# write your code here
`, hint: `Build a new list with a nested comprehension: for each column index j, collect <code>row[j]</code> from every row.`, solution: String.raw`m = [[1, 2, 3], [4, 5, 6]]
t = [[row[j] for row in m] for j in range(len(m[0]))]
print(t)` },
    { title: "[Sorting] Rank students", problem: `<p>Given <code>students = [("Raj", 90), ("Ann", 85), ("Mia", 90)]</code>, print the names ordered by score (highest first); students with equal scores must be in alphabetical order. Expected: <code>['Mia', 'Raj', 'Ann']</code>.</p>`, starter: String.raw`students = [("Raj", 90), ("Ann", 85), ("Mia", 90)]
# write your code here
`, hint: `Use a tuple key <code>(-score, name)</code> with <code>sorted</code>, then a list comprehension for the names.`, solution: String.raw`students = [("Raj", 90), ("Ann", 85), ("Mia", 90)]
ranked = sorted(students, key=lambda s: (-s[1], s[0]))
print([name for name, score in ranked])` },
    { title: "[Tuple] Unpack and swap", problem: `<p>Given <code>info = ("Ann", 20, "Pune")</code> unpack into three variables and print a sentence. Then swap two numbers <code>x = 5, y = 9</code> using tuple assignment.</p>`, starter: String.raw`info = ("Ann", 20, "Pune")
x, y = 5, 9
# write your code here
`, hint: `<code>name, age, city = info</code> and <code>x, y = y, x</code>.`, solution: String.raw`info = ("Ann", 20, "Pune")
x, y = 5, 9
name, age, city = info
print(f"{name} is {age} and lives in {city}")
x, y = y, x
print(x, y)` },
    { title: "[Tuple] Min, max and statistics", problem: `<p>Write a function <code>stats(t)</code> that returns a tuple <code>(minimum, maximum, total)</code> for a tuple of numbers. Call it with <code>(4, 8, 15, 16, 23, 42)</code> and unpack the result into three variables to print them.</p>`, starter: String.raw`def stats(t):
    # write your code here
    pass

# call stats and print
`, hint: `Return <code>min(t), max(t), sum(t)</code>.`, solution: String.raw`def stats(t):
    return min(t), max(t), sum(t)

lo, hi, total = stats((4, 8, 15, 16, 23, 42))
print(lo, hi, total)` },
    { title: "[Set] Unique and common items", problem: `<p>Given <code>a = [1, 2, 2, 3, 4]</code> and <code>b = [3, 4, 4, 5]</code> print the unique items of a, the common items, and all items from both (each as a sorted list).</p>`, starter: String.raw`a = [1, 2, 2, 3, 4]
b = [3, 4, 4, 5]
# write your code here
`, hint: `Convert to sets and use <code>&amp;</code> and <code>|</code>; wrap in <code>sorted()</code>.`, solution: String.raw`a = [1, 2, 2, 3, 4]
b = [3, 4, 4, 5]
sa, sb = set(a), set(b)
print(sorted(sa))
print(sorted(sa & sb))
print(sorted(sa | sb))` },
    { title: "[Set] Difference operations", problem: `<p>Two clubs: <code>chess = {"Ann", "Raj", "Mia"}</code> and <code>music = {"Raj", "Sid", "Mia", "Tom"}</code>. Print (sorted) who is only in chess, who is in exactly one club, and whether the clubs are disjoint.</p>`, starter: String.raw`chess = {"Ann", "Raj", "Mia"}
music = {"Raj", "Sid", "Mia", "Tom"}
# write your code here
`, hint: `Difference <code>-</code>, symmetric difference <code>^</code>, and <code>isdisjoint()</code>.`, solution: String.raw`chess = {"Ann", "Raj", "Mia"}
music = {"Raj", "Sid", "Mia", "Tom"}
print(sorted(chess - music))
print(sorted(chess ^ music))
print(chess.isdisjoint(music))` },
    { title: "[Set] First repeated element", problem: `<p>For <code>nums = [3, 5, 1, 5, 3, 9]</code> find and print the first value that appears a second time while scanning left to right (5). Use a set of seen values.</p>`, starter: String.raw`nums = [3, 5, 1, 5, 3, 9]
# write your code here
`, hint: `For each number: if it is already in <code>seen</code> print it and <code>break</code>; otherwise add it.`, solution: String.raw`nums = [3, 5, 1, 5, 3, 9]
seen = set()
for n in nums:
    if n in seen:
        print(n)
        break
    seen.add(n)` },
    { title: "[Dict] Build and update", problem: `<p>Create a dictionary <code>car</code> with keys brand "Tata", year 2020. Add a key <code>color</code> = "red", change the year to 2023, delete the brand, and print the result.</p>`, starter: String.raw`# write your code here
`, hint: `Use assignment <code>car[key] = value</code> and <code>del car[key]</code>.`, solution: String.raw`car = {"brand": "Tata", "year": 2020}
car["color"] = "red"
car["year"] = 2023
del car["brand"]
print(car)` },
    { title: "[collections] Top words with Counter", problem: `<p>Use <code>collections.Counter</code> to print the two most common words of <code>"the cat and the hat and the bat"</code> as <code>the 3</code> and <code>and 2</code>.</p>`, starter: String.raw`from collections import Counter
text = "the cat and the hat and the bat"
# write your code here
`, hint: `<code>Counter(text.split()).most_common(2)</code> returns a list of (word, count) pairs.`, solution: String.raw`from collections import Counter
text = "the cat and the hat and the bat"
for word, n in Counter(text.split()).most_common(2):
    print(word, n)` },
    { title: "[Dict] Character counter", problem: `<p>Count how many times each character appears in <code>"banana"</code> and print the dictionary (<code>{'b': 1, 'a': 3, 'n': 2}</code>).</p>`, starter: String.raw`s = "banana"
# write your code here
`, hint: `<code>counts[ch] = counts.get(ch, 0) + 1</code>.`, solution: String.raw`s = "banana"
counts = {}
for ch in s:
    counts[ch] = counts.get(ch, 0) + 1
print(counts)` },
    { title: "[Dict] Nested student records", problem: `<p>Given <code>students = {"Ann": {"math": 90, "sci": 80}, "Raj": {"math": 70, "sci": 85}}</code> print each student's average mark as <code>Ann: 85.0</code>, and the name of the student with the highest average.</p>`, starter: String.raw`students = {"Ann": {"math": 90, "sci": 80}, "Raj": {"math": 70, "sci": 85}}
# write your code here
`, hint: `Use <code>sum(info.values()) / len(info)</code>, store averages in a new dict and use <code>max(avgs, key=avgs.get)</code>.`, solution: String.raw`students = {"Ann": {"math": 90, "sci": 80}, "Raj": {"math": 70, "sci": 85}}
avgs = {}
for name, marks in students.items():
    avgs[name] = sum(marks.values()) / len(marks)
    print(f"{name}: {avgs[name]}")
print("Top:", max(avgs, key=avgs.get))` },
    { title: "[Dict] Comprehension and grouping", problem: `<p>(a) Using a dict comprehension, map each word of <code>["tree", "sun", "river"]</code> to its length. (b) Group <code>["ant", "bee", "bat", "ape"]</code> by first letter into a dict of lists, e.g. <code>{'a': ['ant', 'ape'], 'b': ['bee', 'bat']}</code>.</p>`, starter: String.raw`words = ["tree", "sun", "river"]
animals = ["ant", "bee", "bat", "ape"]
# write your code here
`, hint: `For grouping use <code>groups.setdefault(w[0], []).append(w)</code>.`, solution: String.raw`words = ["tree", "sun", "river"]
animals = ["ant", "bee", "bat", "ape"]
print({w: len(w) for w in words})
groups = {}
for w in animals:
    groups.setdefault(w[0], []).append(w)
print(groups)` },
    { title: "[Mini project] Contact book", problem: `<p>Build a small contact book with a dictionary of dictionaries. Add Ann (phone 111, city Pune) and Raj (phone 222, city Delhi); change Ann's phone to 999; delete Raj; add Mia (phone 333, city Goa). Then print the contacts in alphabetical order as <code>Ann 999 Pune</code>, and finally print whether Raj is still in the book.</p>`, starter: String.raw`book = {}
# write your code here
`, hint: `Use <code>book[name] = {"phone": ..., "city": ...}</code>, <code>book["Ann"]["phone"] = "999"</code>, <code>del book["Raj"]</code>, and loop over <code>sorted(book)</code>.`, solution: String.raw`book = {}
book["Ann"] = {"phone": "111", "city": "Pune"}
book["Raj"] = {"phone": "222", "city": "Delhi"}
book["Ann"]["phone"] = "999"
del book["Raj"]
book["Mia"] = {"phone": "333", "city": "Goa"}
for name in sorted(book):
    print(name, book[name]["phone"], book[name]["city"])
print("Raj" in book)` }
  ]
});
