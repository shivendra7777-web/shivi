registerChapter({
  id: 13,
  title: "Advanced Python Concepts",
  topics: [
    {
      title: "Iterables, iterators, and enumerate",
      theory: `<p>An <strong>iterable</strong> is an object you can loop over, such as a list, string, or range. Calling <code>iter()</code> asks it for an <strong>iterator</strong>. An iterator remembers its current position and produces one item at a time with <code>next()</code>; when it is finished, it raises <code>StopIteration</code>. A for loop performs this protocol for you, so you normally do not handle that exception yourself.</p><p><code>enumerate(iterable, start=0)</code> pairs each item with an increasing index. It is clearer and safer than maintaining a separate counter.</p><p>Some objects are iterable but not iterators: a list can create a fresh iterator each time, while a generator iterator carries its own progress. A for loop obtains an iterator, requests values, and stops cleanly at <code>StopIteration</code>. Thus <code>next(a_list)</code> fails but <code>next(iter(a_list))</code> works. <code>enumerate</code> avoids a manually maintained counter that can drift out of sync.</p><p>Dictionaries iterate over keys by default; use <code>items()</code> for key-value pairs. Avoid changing a collection while traversing it because removals can skip values. Build a filtered result or iterate over a snapshot. Iterator objects are often one-pass, so request a fresh iterator from a reusable iterable when you need another traversal.</p>`,
      diagrams: [
        { title: "The iterator protocol", code: String.raw`flowchart TD
  A[Iterable] --> B[iter]
  B --> C[Iterator]
  C --> D[next]
  D --> E{More values?}
  E -->|Yes| F[Return next value]
  F --> D
  E -->|No| G[StopIteration]` }
      ],
      examples: [
        { title: "Inspecting an iterator", code: String.raw`colors = ["red", "green", "blue"]
iterator = iter(colors)
print(next(iterator))
print(next(iterator))`, explanation: `The list is iterable, and <code>iter</code> creates a stateful iterator. Each <code>next</code> advances it once, so the output is <code>red</code> and then <code>green</code>.` },
        { title: "Numbering values", code: String.raw`for number, color in enumerate(["red", "green", "blue"], start=1):
    print(number, color)`, explanation: `Each loop receives an index and its matching value. Starting at one produces the lines <code>1 red</code>, <code>2 green</code>, and <code>3 blue</code>.` },
        { title: "Consume an iterator once", code: String.raw`values = iter([4, 5])
print(list(values))
print(list(values))`, explanation: "The first conversion consumes the iterator and prints <code>[4, 5]</code>. It is exhausted afterward, so the second conversion prints <code>[]</code>." },
      ]
    },
    {
      title: "Generators and yield",
      theory: `<p>A <strong>generator</strong> produces values gradually instead of building a complete collection in memory. A generator function contains <code>yield</code>; calling it returns a generator iterator, and each request resumes the function just after its previous yield. This is useful for large sequences, streams, or computations where only the next value is needed. A generator is usually consumed once.</p><p>Some objects are iterable but not iterators: a list can create a new iterator each time, while a generator iterator carries its own progress. A for loop effectively obtains an iterator, repeatedly requests the next item, and stops cleanly at <code>StopIteration</code>. This explains why calling <code>next</code> on a list raises <code>TypeError</code> but calling <code>next(iter(a_list))</code> works. If index and value are both needed, <code>enumerate</code> avoids manually maintaining a counter that can drift out of sync.</p><p>When transforming a mapping, remember that <code>for item in mapping</code> yields keys; use <code>mapping.items()</code> for pairs. Keep iteration separate from mutation: removing elements during a loop can skip values or invalidate assumptions. Build a new list with a comprehension or iterate over a snapshot instead. Lazy iterables save memory, but their values may be consumed only once.</p><p>Generator functions can delegate a sub-iteration with <code>yield from child</code>, which forwards values and completion cleanly. The less common <code>send(value)</code> resumes a suspended generator and makes the sent value become the result of the paused <code>yield</code>; the first resume must use <code>next</code> or <code>send(None)</code>. Most everyday pipelines need only ordinary <code>yield</code> and for loops.</p><p>A generator is not automatically faster: it reduces peak memory when the consumer can use values incrementally, but adds iterator overhead and cannot be indexed. Be careful to materialize once if you need multiple passes. Generator expressions are a good fit for a single operation such as <code>sum(n for n in values if n &gt; 0)</code>.</p>`,
      examples: [
        { title: "Generate squares on demand", code: String.raw`def squares(limit):
    for number in range(limit):
        yield number * number

for square in squares(4):
    print(square)`, explanation: `The generator suspends at each <code>yield</code> and resumes for the next square. The output is <code>0</code>, <code>1</code>, <code>4</code>, and <code>9</code>, each on its own line.` },
        { title: "Yield running totals", code: String.raw`def running_totals(values):
    total = 0
    for value in values:
        total += value
        yield total

print(list(running_totals([3, 7, 5])))`, explanation: `The generator remembers <code>total</code> between yields and produces a cumulative sum after each input. The output is <code>[3, 10, 15]</code>.` },
        { title: "Delegate values with yield from", code: String.raw`def combined(first, second):
    yield from first
    yield from second

print(list(combined([1, 2], [3, 4])))`, explanation: "Each <code>yield from</code> forwards values from one iterable, in order. The combined generator prints as <code>[1, 2, 3, 4]</code>." },
      ]
    },
    {
      title: "List, set, and dictionary comprehensions",
      theory: `<p>A comprehension is a compact way to create a collection from an iterable. The common shape is an expression followed by <code>for</code> and optional <code>if</code> filters. List comprehensions preserve order and duplicates, set comprehensions keep unique values, and dictionary comprehensions produce key and value pairs. Use a regular loop when the transformation is complex or hard to read.</p><p>A walrus assignment (<code>:=</code>) can bind a value inside a comprehension filter, avoiding duplicate work, but use it sparingly so the expression remains readable. For example, a parsed value can be computed once and included only when it passes a condition. Comprehension variables do not leak into the surrounding scope in Python 3; do not rely on the loop variable afterward.</p><p>Nested comprehensions follow the same left-to-right order as nested loops. If readers need to mentally reconstruct several levels, use explicit loops. Set and dictionary results require hashable keys or members. A duplicate dictionary key keeps the last value, while a set removes duplicates; neither behavior should be mistaken for preserving repeated records.</p>`,
      examples: [
        { title: "Build three collection types", code: String.raw`numbers = [1, 2, 2, 3, 4]
squares = [n * n for n in numbers if n % 2 == 0]
unique = {n for n in numbers}
labels = {n: "even" if n % 2 == 0 else "odd" for n in range(1, 4)}
print(squares)
print(unique)
print(labels)`, explanation: `The list comprehension prints <code>[4, 4, 16]</code>, including repeated values. The set removes duplicates and appears as <code>{1, 2, 3, 4}</code> in this CPython run (set display order is not a general guarantee). The dictionary prints <code>{1: 'odd', 2: 'even', 3: 'odd'}</code>.` },
        { title: "Normalize labels", code: String.raw`raw_names = [" Ada ", "Bo", " Cy "]
clean_names = [name.strip().lower() for name in raw_names]
lengths = {name: len(name) for name in clean_names}
print(clean_names)
print(lengths)`, explanation: `The list comprehension trims whitespace and lowercases each name, then the dictionary comprehension records the cleaned name length. The outputs are <code>['ada', 'bo', 'cy']</code> and <code>{'ada': 3, 'bo': 2, 'cy': 2}</code>.` },
        { title: "Use a walrus assignment for one calculation", code: String.raw`words = ["map", "comprehension", "zip"]
lengths = [length for word in words if (length := len(word)) >= 4]
print(lengths)`, explanation: "The assignment expression stores each word length once and the filter keeps lengths of at least four. Only <code>comprehension</code> qualifies, so the output is <code>[13]</code>." },
      ]
    },
    {
      title: "Closures and decorators in depth",
      theory: `<p>A <strong>closure</strong> is an inner function that remembers values from its enclosing function even after that outer function has returned. This lets you create functions with private remembered state or customize behavior without a class.</p><p>A <strong>decorator</strong> is a callable that receives a function and returns a replacement, often a wrapper. The <code>@decorator</code> syntax is shorthand for assigning the decorated function. A wrapper normally accepts <code>*args</code> and <code>**kwargs</code> so it can forward different calls. Use <code>functools.wraps</code> to preserve the original function's name and documentation. Decorators are useful for timing, logging, validation, and access checks.</p><p>F-strings support a debugging form such as <code>f"{total=}"</code>, which prints both the expression and its value; it is convenient while learning, but prefer polished messages in user-facing output. The general unpacking rules for <code>*args</code> and <code>**kwargs</code> also make decorators transparent to different function signatures. Use <code>wraps</code> in every general-purpose wrapper so tracebacks, help output, and introspection identify the original function.</p><p>Decorator order matters: stacked decorators are applied from the bottom upward. If a decorator accepts options, call the factory at definition time; the returned decorator wraps the function. Avoid mutable state shared accidentally by closures unless that shared state is intentional and documented.</p>`,
      examples: [
        { title: "A closure remembers a value", code: String.raw`def make_multiplier(factor):
    def multiply(value):
        return value * factor
    return multiply

double = make_multiplier(2)
print(double(6))`, explanation: `The inner function keeps access to <code>factor</code> after <code>make_multiplier</code> has finished. Calling the returned function with six prints <code>12</code>.` },
        { title: "A decorator adds behavior", code: String.raw`from functools import wraps

def announce(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        print("Starting")
        result = function(*args, **kwargs)
        print("Finished")
        return result
    return wrapper

@announce
def greet(name):
    return "Hello, " + name

print(greet("Mina"))`, explanation: `The decorator wraps the original call and returns its result. The output is <code>Starting</code>, <code>Finished</code>, then <code>Hello, Mina</code>. <code>wraps</code> keeps useful function metadata.` },
        { title: "Debug a computed value in an f-string", code: String.raw`prices = [3.5, 2.0]
total = sum(prices)
print(f"{total=}")`, explanation: "The f-string debug syntax includes the expression name and its value. The output is <code>total=5.5</code>." },
      ]
    },
    {
      title: "Recursion in depth",
      theory: `<p><strong>Recursion</strong> happens when a function solves a problem by calling itself on a smaller version of that problem. A correct recursive function needs a <strong>base case</strong> that stops, and a recursive step that moves toward it. Without a base case, calls continue until Python raises <code>RecursionError</code>. Recursion can make tree-shaped problems natural to express, but a loop is often simpler for long linear work because Python does not optimize tail calls.</p><p>Memoization is especially useful when recursive branches overlap, as in Fibonacci. A cached result changes the work from repeatedly solving the same subproblem to looking it up, at the cost of memory. <code>functools.lru_cache</code> can provide this automatically for functions with hashable arguments. Do not memoize functions whose answer depends on changing external state unless that state is part of the cache key.</p><p>For a recursive tree walk, define what one call handles (often a node), what the base case means (for example no children), and how recursive calls visit smaller child structures. Test empty and one-item inputs. Iterative solutions are usually preferred for a long linear chain because Python has no tail-call optimization.</p>`,
      examples: [
        { title: "Recursive factorial", code: String.raw`def factorial(number):
    if number < 0:
        raise ValueError("number must not be negative")
    if number <= 1:
        return 1
    return number * factorial(number - 1)

print(factorial(5))`, explanation: `Zero and one are base cases. Each other call multiplies by a smaller factorial. The result for five is <code>120</code>.` },
        { title: "Walk a nested list", code: String.raw`def total_nested(values):
    total = 0
    for value in values:
        if isinstance(value, list):
            total += total_nested(value)
        else:
            total += value
    return total

print(total_nested([1, [2, 3], [4, [5]]]))`, explanation: `When an item is itself a list, the function recursively totals that smaller list. The total is <code>15</code>.` },
        { title: "Use lru_cache for repeated subproblems", code: String.raw`from functools import lru_cache

@lru_cache(maxsize=None)
def fib(number):
    if number < 2:
        return number
    return fib(number - 1) + fib(number - 2)

print(fib(20))
print(fib.cache_info().hits > 0)`, explanation: "Memoization reuses completed Fibonacci values instead of recalculating each branch. The results are <code>6765</code> and <code>True</code>, confirming cache hits occurred." },
      ]
    },
    {
      title: "Shallow and deep copies",
      theory: `<p>Assignment creates another reference to the same object; it does not copy it. A <strong>shallow copy</strong> creates a new outer container but keeps references to nested objects. A <strong>deep copy</strong>, made with <code>copy.deepcopy</code>, recursively copies nested objects too. Choose shallow copies when sharing nested values is intended; deep copies are useful when independent nested structures are required. Deep copying may be expensive and is not appropriate for every object.</p><p>Copying is about object graphs, not just visible brackets. A shallow copy duplicates the outer object and reuses references to members. A deep copy walks nested members while tracking objects already seen, which also helps preserve shared references and handle cycles. Custom classes can implement copy behavior, and some external resources cannot meaningfully be copied.</p><p>Prefer constructing a new value explicitly when only a few fields should differ; this makes ownership clear and can avoid the cost and surprises of deep copying. For immutable objects, sharing is safe. When debugging a mutation, compare identity with <code>is</code> on nested members to see whether two containers share the same child.</p>`,
      examples: [
        { title: "Compare shallow and deep copies", code: String.raw`import copy

original = [[1, 2], [3, 4]]
shallow = copy.copy(original)
deep = copy.deepcopy(original)
original[0].append(99)
print(shallow)
print(deep)`, explanation: `The shallow copy shares the inner first list, so it displays <code>[[1, 2, 99], [3, 4]]</code>. The deep copy has independent inner lists and displays <code>[[1, 2], [3, 4]]</code>.` },
        { title: "See a shallow copy share nested data", code: String.raw`import copy

original = {"tags": ["new"]}
shallow = copy.copy(original)
shallow["tags"].append("reviewed")
print(original)
print(shallow)`, explanation: `A shallow copy duplicates the outer dictionary, but both dictionaries still point to the same nested list. Both printed lines are <code>{'tags': ['new', 'reviewed']}</code>.` },
        { title: "Build a modified copy explicitly", code: String.raw`original = {"name": "Ari", "score": 80}
updated = {**original, "score": 90}
print(original)
print(updated)`, explanation: "Dictionary unpacking creates a new outer dictionary and the later score replaces the old value only in that copy. The outputs are <code>{'name': 'Ari', 'score': 80}</code> and <code>{'name': 'Ari', 'score': 90}</code>." },
      ]
    },
    {
      title: "Context managers and the with statement",
      theory: `<p>A <strong>context manager</strong> sets up a resource before a block and reliably cleans it up afterward, including when an exception occurs. The <code>with</code> statement is commonly used with files, locks, and database transactions. A class can implement the protocol with <code>__enter__</code> and <code>__exit__</code>; <code>contextlib</code> also provides helpers such as <code>@contextmanager</code>. File contexts close the file automatically when the block exits.</p><p><code>contextlib</code> provides small utilities for common lifecycle patterns: <code>closing</code> closes an object, <code>suppress</code> intentionally ignores selected exception types, and <code>ExitStack</code> manages a dynamic number of contexts. Use <code>suppress</code> only when ignoring that exact error is truly safe; broad suppression can hide bugs.</p><p>A context manager's cleanup belongs in its exit behavior or a <code>finally</code> block so cleanup runs on both normal and exceptional exits. Do not assume every manager commits data or suppresses errors. Check the specific resource's documented semantics, especially for transactions and locks.</p>`,
      examples: [
        { title: "Use a context manager", code: String.raw`from contextlib import contextmanager

@contextmanager
def tag(name):
    print("begin", name)
    try:
        yield
    finally:
        print("end", name)

with tag("task"):
    print("working")`, explanation: `The context manager runs setup before yielding control to the block and cleanup afterward. The output is <code>begin task</code>, <code>working</code>, then <code>end task</code>, even if the block exits with an exception.` },
        { title: "A text stream closes automatically", code: String.raw`from io import StringIO

with StringIO("first line\nsecond line") as stream:
    first = stream.readline().strip()
    print(first)
print(stream.closed)`, explanation: `The context manager makes the stream available inside the block and closes it on exit. It prints <code>first line</code>, then <code>True</code> for the closed state.` },
        { title: "Suppress only an expected exception", code: String.raw`from contextlib import suppress

with suppress(ZeroDivisionError):
    1 / 0
print("continued")`, explanation: "The context suppresses only <code>ZeroDivisionError</code>, so execution continues and prints <code>continued</code>. Other exception types would still propagate." },
      ]
    },
    {
      title: "Regular expressions",
      theory: `<p>The <code>re</code> module matches text patterns. A pattern consisting of a digit class followed by a plus sign matches one or more digits; a word-character class followed by a plus sign matches one or more word characters. Common functions include <code>re.search</code> for a match anywhere, <code>re.fullmatch</code> for the whole string, and <code>re.findall</code> for all matching pieces. Raw strings preserve pattern backslashes for the regular-expression engine. Patterns are powerful, but simple string methods are often clearer for simple tasks.</p><p>Use named groups such as <code>(?P&lt;year&gt;\\d{4})</code> when extracting structured text; names make match results easier to understand than numeric group positions. <code>re.compile</code> is useful when reusing one pattern, and flags such as <code>re.IGNORECASE</code> modify matching behavior. Full-match validation is often safer than searching for a valid-looking substring within invalid input.</p><p>Regex engines can spend excessive time on ambiguous nested repetition. Keep validation patterns bounded and simple for untrusted text, and consider ordinary parsing code for complex formats. A regex is not a substitute for a standards-compliant parser when the input has a formal grammar.</p>`,
      examples: [
        { title: "Find numeric groups", code: String.raw`import re

text = "Order 42 contains 3 books"
numbers = re.findall(r"\d+", text)
print(numbers)
print(bool(re.fullmatch(r"\d{4}", "2026")))`, explanation: `The first pattern finds every run of digits, producing <code>['42', '3']</code>. The full match checks that all four characters are digits and prints <code>True</code>.` },
        { title: "Validate a simple product code", code: String.raw`import re

pattern = r"[A-Z]{2}-[0-9]{3}"
for code in ["AB-123", "ab-123", "ABC-12"]:
    print(code, bool(re.fullmatch(pattern, code)))`, explanation: `The full-match pattern accepts exactly two uppercase letters, a hyphen, and three digits. The results are <code>AB-123 True</code>, <code>ab-123 False</code>, and <code>ABC-12 False</code>.` },
        { title: "Extract fields with named groups", code: String.raw`import re

match = re.fullmatch(r"(?P<code>[A-Z]{2})-(?P<number>\d{3})", "AB-123")
print(match.group("code"), match.group("number"))`, explanation: "The pattern requires two uppercase letters and three digits separated by a hyphen. The named captures print as <code>AB 123</code>." },
      ]
    },
    {
      title: "zip, any, all, sorted, and key functions",
      theory: `<p><code>zip</code> combines items from iterables position by position and stops when the shortest input ends. <code>any</code> is true if at least one item is truthy; <code>all</code> is true only if every item is truthy (and is also true for an empty iterable). <code>sorted</code> returns a new sorted list, while <code>list.sort</code> changes a list in place. A <code>key</code> function computes the value used for comparison, such as a lowercase name or a tuple of fields.</p><p><code>any</code> and <code>all</code> short-circuit: they stop as soon as the answer is known. This makes them efficient with generators, but means later expressions may not run. Their empty-input results follow useful logic: <code>any([])</code> is false and <code>all([])</code> is true because no counterexample exists.</p><p>Sort keys should be consistent and comparable. Stable sorting lets you sort by a secondary key and then a primary key in separate passes, or return a tuple key. Use a normalized key such as <code>str.casefold</code> for case-insensitive names. Remember that <code>zip</code> truncates to the shortest input unless you explicitly choose a longest-zip tool.</p>`,
      examples: [
        { title: "Combine and evaluate values", code: String.raw`names = ["Ada", "Lin"]
scores = [90, 84]
print(list(zip(names, scores)))
print(any(score >= 90 for score in scores))
print(all(score >= 80 for score in scores))
print(sorted(["pear", "Apple", "fig"], key=str.lower))`, explanation: `The paired result is <code>[('Ada', 90), ('Lin', 84)]</code>. At least one score reaches 90, and all reach 80, so both checks print <code>True</code>. Sorting by lowercase spelling prints <code>['Apple', 'fig', 'pear']</code>.` },
        { title: "Pair inventory data", code: String.raw`items = ["pens", "notebooks", "folders"]
quantities = [12, 4, 7]
for item, quantity in zip(items, quantities):
    print(item, quantity)
print(any(quantity < 5 for quantity in quantities))`, explanation: `The paired lines are <code>pens 12</code>, <code>notebooks 4</code>, and <code>folders 7</code>. The final line is <code>True</code> because notebooks have fewer than five.` },
        { title: "Sort records by multiple fields", code: String.raw`people = [("Ari", 30), ("Bea", 25), ("Cy", 25)]
print(sorted(people, key=lambda person: (person[1], person[0])))`, explanation: "The tuple key sorts first by age and then by name, giving <code>[('Bea', 25), ('Cy', 25), ('Ari', 30)]</code>." },
      ]
    },
    {
      title: "Type hints and dataclasses",
      theory: `<p><strong>Type hints</strong> document the kinds of values a function expects and returns. They help people and static analysis tools, but Python does not normally enforce them at runtime. Modern annotations can use built-in types such as <code>list[str]</code> and <code>str | None</code>.</p><p>A <strong>dataclass</strong> is a convenient way to define a class mainly used to store data. The <code>@dataclass</code> decorator generates methods such as an initializer and readable representation from annotated fields. Add methods or validation where appropriate; a dataclass does not automatically validate annotations.</p><p>For older typing conventions, <code>Optional[T]</code> means <code>T | None</code>, and <code>Union[A, B]</code> means either type; <code>List[T]</code> and <code>Dict[K, V]</code> are older spellings of built-in generics. A <code>TypedDict</code> describes expected keys for a dictionary to static tools, and a <code>Protocol</code> describes a set of methods an object should provide without requiring a shared base class.</p><p>Dataclass ordering compares fields in declaration order when <code>order=True</code>; enable it only if that ordering makes domain sense. A frozen dataclass prevents regular attribute reassignment but does not make a mutable field deeply immutable. Use <code>field(default_factory=...)</code> for per-instance collections and <code>__post_init__</code> for checks that require initialized fields.</p>`,
      examples: [
        { title: "Describe and store a value", code: String.raw`from dataclasses import dataclass

def average(values: list[float]) -> float:
    return sum(values) / len(values)

@dataclass
class Student:
    name: str
    score: float

student = Student("Ari", 92.5)
print(student)
print(average([80.0, 100.0]))`, explanation: `The annotations describe the expected types. The dataclass creates a helpful representation such as <code>Student(name='Ari', score=92.5)</code>. The average is <code>90.0</code>.` },
        { title: "Create a validated dataclass record", code: String.raw`from dataclasses import dataclass

@dataclass
class Product:
    name: str
    price: float

def discounted_price(product: Product, rate: float = 0.1) -> float:
    return product.price * (1 - rate)

product = Product("Notebook", 20.0)
print(product.name, discounted_price(product))`, explanation: `The dataclass provides named fields, and the annotated function calculates a ten-percent discount. The output is <code>Notebook 18.0</code>; annotations document types but do not validate them at runtime.` },
        { title: "Validate a dataclass after initialization", code: String.raw`from dataclasses import dataclass

@dataclass(frozen=True)
class Product:
    name: str
    price: float

    def __post_init__(self):
        if self.price < 0:
            raise ValueError("price cannot be negative")

item = Product("pen", 1.5)
print(item)
print(item.__dataclass_params__.frozen)`, explanation: "The frozen dataclass generates a readable representation and disallows ordinary field reassignment. It prints <code>Product(name='pen', price=1.5)</code> and <code>True</code>." },
      ]
    },
    {
      title: "Introduction to asynchronous programming",
      theory: `<p>Asynchronous programming helps a program make progress on other work while waiting for operations such as timers or I/O. An <code>async def</code> function creates a coroutine, and <code>await</code> pauses that coroutine until another awaitable is ready. This is concurrency, not automatically parallel CPU execution. In this browser runner top-level await is supported, so examples finish with <code>await main()</code>. In a normal Python script, use <code>asyncio.run(main())</code> at the program entry point. The examples below use only the standard <code>asyncio</code> module and do not access the network.</p><p><code>asyncio.gather</code> is convenient when a set of awaitables should all finish and their results are needed in input order. <code>create_task</code> schedules work so the current coroutine can continue, but retain and await the task so errors are observed and work is not abandoned. Cancellation and exceptions are part of normal async control flow and should be handled deliberately.</p><p>Asyncio is cooperative: another task runs when a coroutine awaits. A CPU-heavy loop or blocking library call that does not yield freezes other tasks on that event loop. Threads can help integrate blocking I/O, while process-based parallelism may help CPU-bound work; multiprocessing is intentionally not used in the browser examples. Keep async functions composed of awaitable operations.</p>`,
      examples: [
        { title: "Await a short timer", code: String.raw`import asyncio

async def main():
    print("start")
    await asyncio.sleep(0)
    print("finish")

await main()`, explanation: `Calling <code>await main()</code> runs the coroutine. The zero-length sleep yields control to the event loop, and the output is <code>start</code> followed by <code>finish</code>. In a normal script, call <code>asyncio.run(main())</code> instead.` },
        { title: "Run independent coroutines", code: String.raw`import asyncio

async def label(name):
    await asyncio.sleep(0)
    return name.upper()

async def main():
    results = await asyncio.gather(label("one"), label("two"))
    print(results)

await main()`, explanation: `The two coroutines are scheduled together and their returned values are collected in input order. The output is <code>['ONE', 'TWO']</code>.` },
        { title: "Schedule two coroutines together", code: String.raw`import asyncio

async def label(name):
    await asyncio.sleep(0)
    return name.upper()

async def main():
    first = asyncio.create_task(label("alpha"))
    second = asyncio.create_task(label("beta"))
    print(await asyncio.gather(first, second))

await main()`, explanation: "Both tasks yield to the event loop and are awaited together. Gather returns results in the order supplied: <code>['ALPHA', 'BETA']</code>. In a normal script, use <code>asyncio.run(main())</code>." },
      ]
    },
    {
      title: "Useful itertools tools",
      theory: String.raw`<p><code>itertools</code> contains fast, memory-efficient building blocks that work with iterators. They help express common combinations without manually managing indexes or temporary lists. Many return lazy iterators, so values are produced only as consumed and can be used with large inputs.</p><table border="1" cellpadding="4"><tr><th>Tool</th><th>Purpose</th></tr><tr><td><code>chain</code></td><td>Iterate across several inputs in sequence</td></tr><tr><td><code>islice</code></td><td>Take a bounded slice from an iterator</td></tr><tr><td><code>product</code></td><td>Cartesian product of inputs</td></tr><tr><td><code>groupby</code></td><td>Group consecutive equal keys</td></tr></table><p><code>groupby</code> groups adjacent values, not every matching value globally; sort or otherwise prepare input when global grouping is intended. Infinite iterators must be bounded before converting to a list. Use these tools when they clarify iteration, and prefer a simple loop when that is more obvious.</p>`,
      examples: [
        { title: "Chain batches and take a slice", code: String.raw`from itertools import chain, islice

values = chain([10, 20], [30, 40, 50])
print(list(islice(values, 1, 4)))`, explanation: "The chained iterator behaves as one sequence; the slice skips the first item and takes three. The output is <code>[20, 30, 40]</code>." } ,
        { title: "Build combinations with product", code: String.raw`from itertools import product

for size, color in product(["small", "large"], ["red", "blue"]):
    print(size, color)`, explanation: "The Cartesian product visits every size-color pair in input order, producing four lines: <code>small red</code>, <code>small blue</code>, <code>large red</code>, and <code>large blue</code>." }
      ]
    },
    {
      title: "Advanced type hints and dataclass options",
      theory: String.raw`<p>Typing helpers describe richer interfaces to readers and static analysis tools. <code>Optional[T]</code> means <code>T | None</code>, while <code>Union[A, B]</code> accepts either type. Newer Python supports built-in generics such as <code>list[int]</code>; older projects often use <code>List[int]</code> and <code>Dict[str, int]</code>. <code>TypedDict</code> documents expected dictionary keys, and a <code>Protocol</code> describes behavior that any compatible object may provide.</p><p>Dataclass fields can use <code>field(default_factory=...)</code> for per-instance mutable values. <code>frozen=True</code> blocks ordinary reassignment, <code>order=True</code> enables ordering based on field order, and <code>__post_init__</code> runs after generated initialization for validation or derived values. These options do not perform automatic runtime type checking.</p><table border="1" cellpadding="4"><tr><th>Option</th><th>Effect</th><th>Caution</th></tr><tr><td><code>default_factory</code></td><td>Creates a fresh field value</td><td>Use for lists and dicts</td></tr><tr><td><code>frozen</code></td><td>Prevents normal field reassignment</td><td>Nested mutables can still change</td></tr><tr><td><code>order</code></td><td>Generates comparison methods</td><td>Only if field order is meaningful</td></tr></table><p>Keep hints accurate and use a normal class when custom invariants or complex behavior dominate.</p>`,
      examples: [
        { title: "Use a dataclass factory and validation", code: String.raw`from dataclasses import dataclass, field

@dataclass
class Playlist:
    name: str
    tracks: list[str] = field(default_factory=list)

    def __post_init__(self):
        if not self.name:
            raise ValueError("name is required")

first = Playlist("Focus")
second = Playlist("Walk")
first.tracks.append("Opening")
print(first.tracks)
print(second.tracks)`, explanation: "The factory gives each instance its own track list. Adding to the first playlist prints <code>['Opening']</code>; the second remains <code>[]</code>." } ,
        { title: "Show a structural Protocol", code: String.raw`from typing import Protocol

class HasLength(Protocol):
    def __len__(self) -> int: ...

def describe_size(value: HasLength) -> int:
    return len(value)

print(describe_size("hello"))
print(describe_size([1, 2, 3]))`, explanation: "Both strings and lists provide the required <code>__len__</code> behavior, so the structural type hint accepts either. The outputs are <code>5</code> and <code>3</code>." }
      ]
    },
    {
      title: "Concurrency choices: asyncio, threads, and processes",
      theory: String.raw`<p>Concurrency means making progress on multiple tasks during overlapping periods; parallelism means executing work at the same instant on multiple cores. In CPython, the Global Interpreter Lock (GIL) usually allows only one thread at a time to execute Python bytecode in a process. Threads can still be useful when tasks wait on I/O because the interpreter can switch while a thread is waiting. The GIL does not remove the need to protect shared mutable state.</p><table border="1" cellpadding="4"><tr><th>Approach</th><th>Best fit</th><th>Trade-off</th></tr><tr><td><code>asyncio</code></td><td>Many cooperative I/O tasks</td><td>Blocking calls stall the event loop</td></tr><tr><td>Threads</td><td>Blocking I/O and compatible libraries</td><td>Shared-state coordination</td></tr><tr><td>Processes</td><td>CPU-heavy parallel calculations</td><td>Startup and data-transfer overhead</td></tr></table><p>Choose the model based on the bottleneck, not because concurrency is fashionable. This browser lesson avoids launching threads or processes; those topics need runtime-specific care. CPU-bound pure Python code generally does not get faster with ordinary threads under the GIL.</p>`,
      examples: [
        { title: "Measure cooperative coroutine interleaving", code: String.raw`import asyncio

async def worker(name, events):
    events.append(name + " start")
    await asyncio.sleep(0)
    events.append(name + " end")

async def main():
    events = []
    await asyncio.gather(worker("A", events), worker("B", events))
    print(events)

await main()`, explanation: "Each worker records its start, yields to the event loop, and records completion after resuming. The output is <code>['A start', 'B start', 'A end', 'B end']</code>. A normal script would finish with <code>asyncio.run(main())</code>." } ,
        { title: "Use a task and await its result", code: String.raw`import asyncio

async def calculate():
    await asyncio.sleep(0)
    return 6 * 7

async def main():
    task = asyncio.create_task(calculate())
    print(await task)

await main()`, explanation: "Creating a task schedules the coroutine; awaiting the task retrieves its result and ensures completion. The output is <code>42</code>. In a normal script, call <code>asyncio.run(main())</code>." }
      ]
    },
  ],
  exercises: [
    { title: "[Iterators] Use enumerate", problem: `<p>Print each item in <code>colors</code> with a one-based number. The list is <code>["red", "green", "blue"]</code>.</p>`, starter: String.raw`colors = ["red", "green", "blue"]
# Print each one-based position and color
`, hint: `Use <code>enumerate(colors, start=1)</code> in a for loop.`, solution: String.raw`colors = ["red", "green", "blue"]
for position, color in enumerate(colors, start=1):
    print(position, color)
` },
    { title: "[Generators] Create a generator", problem: `<p>Write a generator named <code>countdown</code> that yields integers from <code>start</code> down to one. Print the values for a start value of four.</p>`, starter: String.raw`def countdown(start):
    # Yield values from start down to one
    pass

print(list(countdown(4)))
`, hint: `Use <code>range(start, 0, -1)</code> and yield each number.`, solution: String.raw`def countdown(start):
    for number in range(start, 0, -1):
        yield number

print(list(countdown(4)))
` },
    { title: "[Comprehensions] Filter with a comprehension", problem: `<p>Create a list of the squares of odd numbers from 1 through 9 and print it.</p>`, starter: String.raw`numbers = range(1, 10)
# Build and print the filtered list
`, hint: `Put the square expression before the for clause and add an odd-number condition.`, solution: String.raw`numbers = range(1, 10)
squares = [number * number for number in numbers if number % 2 == 1]
print(squares)
` },
    { title: "[Comprehensions] Build a word-length dictionary", problem: `<p>Use a dictionary comprehension to map each word in <code>["map", "comprehension", "loop"]</code> to its length.</p>`, starter: String.raw`words = ["map", "comprehension", "loop"]
# Create and print the dictionary
`, hint: `Use each word as the key and <code>len(word)</code> as the value.`, solution: String.raw`words = ["map", "comprehension", "loop"]
lengths = {word: len(word) for word in words}
print(lengths)
` },
    { title: "[Closures] Make a closure", problem: `<p>Write <code>make_adder(amount)</code> so that the returned function adds <code>amount</code> to its argument. Demonstrate an adder that adds five to seven.</p>`, starter: String.raw`def make_adder(amount):
    # Define and return an inner function
    pass

`, hint: `The inner function can read the enclosing function's <code>amount</code>.`, solution: String.raw`def make_adder(amount):
    def add(value):
        return value + amount
    return add

add_five = make_adder(5)
print(add_five(7))
` },
    { title: "[Decorators] Write a safe decorator", problem: `<p>Create a decorator called <code>twice</code> that calls a no-argument function twice, returning the second result. Apply it to a function that prints <code>hello</code>.</p>`, starter: String.raw`def twice(function):
    # Return a wrapper that calls function twice
    pass

`, hint: `The wrapper should call <code>function()</code> two times and return the latter result.`, solution: String.raw`def twice(function):
    def wrapper():
        function()
        return function()
    return wrapper

@twice
def greet():
    print("hello")

greet()
` },
    { title: "[Recursion] Recursive sum", problem: `<p>Write a recursive function <code>sum_to(n)</code> that returns the sum of integers from one through nonnegative <code>n</code>. Include a base case and print <code>sum_to(5)</code>.</p>`, starter: String.raw`def sum_to(n):
    # Add a base case and recursive step
    pass

`, hint: `The base case is zero; otherwise add <code>n</code> to <code>sum_to(n - 1)</code>.`, solution: String.raw`def sum_to(n):
    if n < 0:
        raise ValueError("n must be nonnegative")
    if n == 0:
        return 0
    return n + sum_to(n - 1)

print(sum_to(5))
` },
    { title: "[Copying] Copy nested data independently", problem: `<p>Deep-copy the nested list <code>[[1], [2]]</code>, append <code>9</code> to the first inner list of the original, and print both lists.</p>`, starter: String.raw`import copy
original = [[1], [2]]
# Make an independent nested copy and change original
`, hint: `Use <code>copy.deepcopy</code> before changing the original.`, solution: String.raw`import copy
original = [[1], [2]]
duplicate = copy.deepcopy(original)
original[0].append(9)
print(original)
print(duplicate)
` },
    { title: "[Sorting] Sort records by a key", problem: `<p>Sort the names <code>["zoe", "Ari", "bea"]</code> alphabetically without considering letter case, and print the result.</p>`, starter: String.raw`names = ["zoe", "Ari", "bea"]
# Sort without case sensitivity
`, hint: `Pass <code>str.lower</code> as the <code>key</code> to <code>sorted</code>.`, solution: String.raw`names = ["zoe", "Ari", "bea"]
print(sorted(names, key=str.lower))
` },
    { title: "[Async] Combine, validate, and await", problem: `<p>Pair names and scores using <code>zip</code>, then write an asynchronous <code>main</code> that prints whether every score is at least 70. Finish by awaiting <code>main()</code> for the provided scores.</p>`, starter: String.raw`import asyncio
names = ["Ari", "Bo", "Cy"]
scores = [80, 72, 91]

async def main():
    # Print paired values and whether all scores pass
    pass

await main()
`, hint: `Use <code>zip(names, scores)</code> for pairs and <code>all(score >= 70 for score in scores)</code> for the check.`, solution: String.raw`import asyncio
names = ["Ari", "Bo", "Cy"]
scores = [80, 72, 91]

async def main():
    for name, score in zip(names, scores):
        print(name, score)
    print(all(score >= 70 for score in scores))

await main()
` } ,
  
    { title: "[Iterators] Find the bug in repeated iteration", problem: "<p>This code expects to print its values twice, but the second pass is empty. Fix it by keeping a reusable iterable and creating a fresh iterator for each pass.</p>", starter: String.raw`values = iter([1, 2, 3])
for value in values:
    print(value)
for value in values:
    print(value)
`, hint: "An iterator is one-pass. Store the list, not the iterator, then loop over the list twice.", solution: String.raw`values = [1, 2, 3]
for value in values:
    print(value)
for value in values:
    print(value)
` },
    { title: "[Generators] Predict output after next", problem: "<p>Predict the output. Explain why the list contains only the remaining values after the first <code>next</code>.</p>", starter: String.raw`def values():
    yield "a"
    yield "b"
    yield "c"
items = values()
print(next(items))
print(list(items))
`, hint: "The first call advances the generator once; converting it to a list consumes the rest.", solution: String.raw`def values():
    yield "a"
    yield "b"
    yield "c"
items = values()
print(next(items))
print(list(items))
` },
    { title: "[itertools] Pair neighboring values", problem: "<p>Use <code>itertools.pairwise</code> to print adjacent pairs from <code>[2, 5, 9, 12]</code>.</p>", starter: String.raw`from itertools import pairwise
numbers = [2, 5, 9, 12]
`, hint: "Loop over <code>pairwise(numbers)</code>; it produces overlapping pairs.", solution: String.raw`from itertools import pairwise
numbers = [2, 5, 9, 12]
for pair in pairwise(numbers):
    print(pair)
` },
    { title: "[Dataclasses] Use a safe mutable field default", problem: "<p>Define a <code>TaskList</code> dataclass with a name and a list of tasks created independently for each instance. Add an item to one instance and print both lists.</p>", starter: String.raw`from dataclasses import dataclass, field
`, hint: "Use <code>field(default_factory=list)</code> rather than assigning a shared list.", solution: String.raw`from dataclasses import dataclass, field
@dataclass
class TaskList:
    name: str
    tasks: list[str] = field(default_factory=list)
first = TaskList("home")
second = TaskList("work")
first.tasks.append("clean")
print(first.tasks)
print(second.tasks)
` },
    { title: "[Async] Gather concurrent tasks", problem: "<p>Write asynchronous functions that return short labels after awaiting <code>asyncio.sleep(0)</code>. Gather two in <code>main</code> and print the ordered results.</p>", starter: String.raw`import asyncio
async def label(text):
    pass
async def main():
    pass
await main()
`, hint: "Use <code>await asyncio.gather(label(\"one\"), label(\"two\"))</code> inside main.", solution: String.raw`import asyncio
async def label(text):
    await asyncio.sleep(0)
    return text.upper()
async def main():
    print(await asyncio.gather(label("one"), label("two")))
await main()
` },
    { title: "[Mini-project] Build a lazy report pipeline", problem: "<p>From the events below, keep durations of at least five seconds with a generator expression, sort the selected names, and print the names and total duration.</p>", starter: String.raw`events = [{"name": "review", "seconds": 8}, {"name": "sync", "seconds": 3}, {"name": "build", "seconds": 6}]
`, hint: "Materialize matching events once if you need to sort and sum them more than once.", solution: String.raw`events = [{"name": "review", "seconds": 8}, {"name": "sync", "seconds": 3}, {"name": "build", "seconds": 6}]
selected = list(event for event in events if event["seconds"] >= 5)
print(sorted(event["name"] for event in selected))
print(sum(event["seconds"] for event in selected))
` },]
});

