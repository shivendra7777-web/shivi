registerChapter({
  id: 8,
  title: "Functions in Python",
  topics: [
    {
      title: "Introduction to Functions and Built-in Functions",
      theory: `<p>A <strong>function</strong> is a named, reusable unit of work. It lets you give a meaningful name to a sequence of operations, use that operation in multiple places, and test or change it in one place instead of maintaining copied code. A good function usually has one clear responsibility and communicates intent through its name.</p><p>Python provides built-ins such as <code>len</code>, <code>sum</code>, and <code>sorted</code>; these are available without imports. You define your own function with <code>def</code>. Python executes the definition to create a function object and bind its name; it does not run the body until a call supplies control to it. During a call, arguments are bound to parameters, the indented body executes, and a return value (or implicit <code>None</code>) goes back to the caller.</p><table border="1" cellpadding="4"><tr><th>Kind</th><th>Example</th><th>Use</th></tr><tr><td>Built-in</td><td><code>len(items)</code></td><td>Common general operation</td></tr><tr><td>User-defined</td><td><code>calculate_total(items)</code></td><td>Application-specific behavior</td></tr></table><p>Do not assign variables names such as <code>list</code>, <code>sum</code>, or <code>str</code>: doing so shadows the built-in in that scope and can make later calls fail. Prefer a small named helper over repeating a long expression, but avoid creating a function for a one-off expression that is already clear. Built-ins like <code>map</code> and <code>zip</code> can make code concise, though a direct loop is often easier for beginners to read.</p>`,
      examples: [
        {
          title: "Using common built-in functions",
          code: String.raw`nums = [4, 9, 1, 7]
print(len(nums))
print(sum(nums), min(nums), max(nums))
print(sorted(nums))
print(round(3.14159, 2), abs(-5), pow(2, 5))
print(type(nums))
print(any([0, 0, 1]), all([1, 1, 0]))
for i, v in enumerate(["a", "b"]):
    print(i, v)`,
          explanation: `<p>Output: <code>4</code>, then <code>21 1 9</code>, then <code>[1, 4, 7, 9]</code>, then <code>3.14 5 32</code>, then <code>&lt;class 'list'&gt;</code>, then <code>True False</code>, then <code>0 a</code> and <code>1 b</code>. Every function here is built in - no import is needed.</p>`
        },
        {
          title: "zip, sorted with key and type conversion",
          code: String.raw`names = ["Asha", "Ravi", "Meera"]
ages = [30, 22, 27]
for n, a in zip(names, ages):
    print(n, a)
print(sorted(["pear", "fig", "banana"], key=len))
print(int("42") + 1, float("2.5"), str(7) + "!", list("abc"))
print(list(reversed(range(1, 4))))`,
          explanation: `<p><code>zip</code> pairs items: <code>Asha 30</code>, <code>Ravi 22</code>, <code>Meera 27</code>. Sorting by length gives <code>['fig', 'pear', 'banana']</code>. Conversions print <code>43 2.5 7! ['a', 'b', 'c']</code>. Finally <code>[3, 2, 1]</code>.</p>`
        },
        {
          title: "Common mistake: shadowing a built-in",
          code: String.raw`list = [1, 2, 3]          # oops: hides the built-in list()
try:
    print(list("abc"))
except TypeError as e:
    print("Error:", e)
del list                   # remove our variable; built-in is visible again
print(list("abc"))`,
          explanation: `<p>Assigning to the name <code>list</code> hides the built-in, so calling it fails: <code>Error: 'list' object is not callable</code>. After <code>del list</code> the built-in works again: <code>['a', 'b', 'c']</code>. Avoid naming variables <code>list</code>, <code>sum</code>, <code>max</code>, or <code>str</code>.</p>`
                  }
      ]
    },
    {
      title: "User-defined Functions: Definition and Calling",
      theory: `<p>A user-defined function packages a responsibility behind a reusable name. Write <code>def name(parameters):</code>, then indent the body consistently (four spaces is the convention). Python executes the definition when it reaches it and binds the resulting function object to <code>name</code>; the body runs later, only when code calls <code>name(arguments)</code>. Consequently, a function must be defined before a call is reached during execution, but its body can refer to globals that are bound before the function is called.</p><p>The function header describes its interface: parameters receive input values, and <code>return</code> sends a result to the caller. A function that only prints is useful for display, but its return value is still <code>None</code>; printing and returning are different operations. Use a docstring as the first statement to document purpose, parameters, return value, and important assumptions. Python stores it in <code>function.__doc__</code>, and tools can display it with <code>help(function)</code>.</p><table border="1" cellpadding="4"><tr><th>Do</th><th>Why</th></tr><tr><td>Use a verb phrase such as <code>format_invoice</code></td><td>Names make call sites readable</td></tr><tr><td>Keep one responsibility per function</td><td>Small units are easier to test</td></tr><tr><td>Return calculated results</td><td>Callers can reuse them in other work</td></tr></table><p>Common mistakes include forgetting the colon, misindenting the body, calling the function without parentheses, and expecting a definition to print something. Keep side effects such as printing separate from calculations when practical; pure functions that return values are easier to reuse and verify.</p>`,
      examples: [
        {
          title: "Define and call",
          code: String.raw`def greet():
    """Print a greeting."""
    print("Hello, welcome to Python!")

greet()
greet()
print(greet.__doc__)`,
          explanation: `<p><code>def greet()</code> only stores the function. Each <code>greet()</code> call runs the body, so the greeting prints twice. Last line prints the docstring: <code>Print a greeting.</code></p>`
        },
        {
          title: "Common mistakes: calling too early, forgetting parentheses",
          code: String.raw`try:
    later()
except NameError as e:
    print("Error:", e)

def later():
    print("later runs")

later()
ref = later
print(type(ref).__name__)
ref()`,
          explanation: `<p>At the first line <code>def later</code> has not run yet: <code>Error: name 'later' is not defined</code>. After the definition the call prints <code>later runs</code>. <code>ref = later</code> (no parentheses) only gives the function a second name, so <code>type(ref).__name__</code> is <code>function</code>, and <code>ref()</code> prints <code>later runs</code> again.</p>`
        },
        {
          title: "Function with a parameter",
          code: String.raw`def square(n):
    print(n, "squared is", n * n)

square(4)
square(12)`,
          explanation: `<p><code>n</code> is a parameter that receives the value passed in. Output: <code>4 squared is 16</code> and <code>12 squared is 144</code>.</p>`
        }
      ]
    },
    {
      title: "Parameters and Arguments: Positional, Keyword, Default",
      theory: `<p>A parameter is a name in a function definition; an argument is the value supplied at a call. Python binds positional arguments from left to right, then matches keyword arguments by parameter name. Keyword calls can make intent clearer and avoid accidental argument order mistakes. A parameter with a default uses that value only when the caller omits it; required parameters must appear before defaulted parameters in the definition.</p><p>Python passes object references by assignment: parameters are local names bound to the supplied objects. Rebinding a parameter does not rebind the caller name, but mutating a shared list can be visible to the caller. This is why mutable defaults are risky.</p><p>Arguments may combine positional and keyword forms, but positional values must come before keyword arguments at a call site, and the same parameter cannot be supplied twice. Unknown keywords and missing required parameters raise <code>TypeError</code>. Defaults are evaluated once, when Python executes the <code>def</code> statement, not afresh on every call. This is why a mutable default list or dictionary is shared by calls. Use <code>None</code> as a sentinel and create a fresh collection inside the function if independent state is intended.</p><table border="1" cellpadding="4"><tr><th>Call style</th><th>Example</th><th>Best for</th></tr><tr><td>Positional</td><td><code>power(2, 3)</code></td><td>Short, obvious values</td></tr><tr><td>Keyword</td><td><code>power(base=2, exp=3)</code></td><td>Optional settings or clarity</td></tr><tr><td>Default</td><td><code>greet("Ari")</code></td><td>Common behavior with overrides</td></tr></table><p>Prefer immutable defaults such as numbers, strings, or tuples. Validate inputs at the boundary when the function has a clear contract. Avoid defaults that silently hide missing required data; a default should represent a sensible, documented behavior.</p>`,
      examples: [
        {
          title: "Positional, keyword and default",
          code: String.raw`def describe(name, age, city="Pune"):
    print(name, "is", age, "years old and lives in", city)

describe("Asha", 30)                  # positional + default
describe("Ravi", 25, "Delhi")         # all positional
describe(age=22, name="Meera")        # keyword, any order
describe("Tom", city="Goa", age=40)   # mixed`,
          explanation: `<p>Output lines: <code>Asha is 30 years old and lives in Pune</code>, <code>Ravi is 25 years old and lives in Delhi</code>, <code>Meera is 22 years old and lives in Pune</code>, <code>Tom is 40 years old and lives in Goa</code>.</p>`
        },
        {
          title: "Common argument errors and their messages",
          code: String.raw`def f(a, b=2):
    return a + b

invalid_calls = [
    ("missing argument", lambda: f()),
    ("too many arguments", lambda: f(1, 2, 3)),
    ("unknown keyword", lambda: f(1, c=3)),
    ("duplicate value", lambda: f(1, a=2)),
]
for label, call in invalid_calls:
    try:
        call()
    except TypeError as e:
        print(label, "->", e)
print(f(1), f(1, 5), f(b=1, a=0))`,
          explanation: `<p>Each wrong call raises <code>TypeError</code>:</p><ul><li><code>missing argument -&gt; f() missing 1 required positional argument: 'a'</code></li><li><code>too many arguments -&gt; f() takes from 1 to 2 positional arguments but 3 were given</code></li><li><code>unknown keyword -&gt; f() got an unexpected keyword argument 'c'</code></li><li><code>duplicate value -&gt; f() got multiple values for argument 'a'</code></li></ul><p>The last line shows valid calls: <code>3 6 1</code>.</p>`
        },
        {
          title: "The mutable default trap",
          code: String.raw`def bad(x, items=[]):
    items.append(x)
    return items

def good(x, items=None):
    if items is None:
        items = []
    items.append(x)
    return items

print(bad(1), bad(2))
print(good(1), good(2))`,
          explanation: `<p><code>bad</code> reuses one list so the second call shows <code>[1, 2]</code> (both prints show the same list, so the first line is <code>[1, 2] [1, 2]</code>). <code>good</code> creates a fresh list each call: <code>[1] [2]</code>.</p>`
        }
      ]
    },
    {
      title: "Variable-length Arguments: *args and **kwargs",
      theory: `<p>Use variable-length parameters when a function intentionally accepts a flexible number of inputs, such as a sum helper or a wrapper forwarding arguments. In a definition, <code>*args</code> collects extra positional arguments into a tuple, while <code>**kwargs</code> collects extra named arguments into a dictionary. The names are conventional; the asterisks control the behavior. Required positional parameters come before these collectors, keyword-only parameters may follow <code>*args</code>, and <code>**kwargs</code> comes last.</p><p>The same markers unpack values at a call site: <code>function(*values)</code> supplies each iterable item as a positional argument, and <code>function(**options)</code> supplies mapping entries by keyword. A mapping's keys must be valid parameter names and match the called function's interface. A common error is passing a list without <code>*</code>, which gives one list argument rather than several values. Another is collecting arbitrary options when a fixed, explicit signature would be clearer.</p><table border="1" cellpadding="4"><tr><th>Syntax</th><th>Direction</th><th>Collected or expanded form</th></tr><tr><td><code>*args</code></td><td>Definition</td><td>Tuple of extra positional values</td></tr><tr><td><code>**kwargs</code></td><td>Definition</td><td>Dictionary of extra named values</td></tr><tr><td><code>*items</code></td><td>Call</td><td>Iterable expands into positional values</td></tr><tr><td><code>**settings</code></td><td>Call</td><td>Mapping expands into keyword values</td></tr></table><p>Use these features to build genuinely flexible APIs or transparent wrappers. Otherwise, named parameters document the contract better and let Python detect mistakes early.</p>`,
      examples: [
        {
          title: "*args and **kwargs",
          code: String.raw`def total(*args):
    print("args =", args)
    return sum(args)

def show(**kwargs):
    for key, value in kwargs.items():
        print(key, "->", value)

print(total(1, 2, 3, 4))
show(name="Asha", age=30)

def mix(a, *args, **kwargs):
    print(a, args, kwargs)

mix(1, 2, 3, x=10, y=20)`,
          explanation: `<p>Prints <code>args = (1, 2, 3, 4)</code> then <code>10</code>; then <code>name -&gt; Asha</code>, <code>age -&gt; 30</code>; finally <code>1 (2, 3) {'x': 10, 'y': 20}</code>.</p>`
        },
        {
          title: "Forwarding **kwargs to build a string",
          code: String.raw`def make_tag(name, **attrs):
    parts = [f"{k}={v}" for k, v in attrs.items()]
    return name + "[" + ", ".join(parts) + "]"

def logged(func, *args, **kwargs):
    print("calling with", args, kwargs)
    return func(*args, **kwargs)

print(make_tag("a", href="x.com", id="link"))
print(make_tag("br"))
print(logged(max, 3, 9, 4))
print(logged(make_tag, "img", src="p.png"))`,
          explanation: `<p><code>make_tag</code> output: <code>a[href=x.com, id=link]</code>, then <code>br[]</code> (empty kwargs). <code>logged</code> prints <code>calling with (3, 9, 4) {}</code> and then the result <code>9</code>; the last call prints <code>calling with ('img',) {'src': 'p.png'}</code> then <code>img[src=p.png]</code>. This forward-everything pattern is exactly what decorators use.</p>`
        },
        {
          title: "Unpacking when calling",
          code: String.raw`def add3(a, b, c):
    return a + b + c

nums = [1, 2, 3]
print(add3(*nums))
d = {"a": 10, "b": 20, "c": 30}
print(add3(**d))`,
          explanation: `<p><code>*nums</code> expands to <code>1, 2, 3</code> giving <code>6</code>; <code>**d</code> expands to <code>a=10, b=20, c=30</code> giving <code>60</code>.</p>`
        }
      ]
    },
    {
      title: "The return Statement",
      theory: `<p><code>return</code> ends the current function call immediately and sends a value back to the caller. The caller can store, print, combine, or pass that value onward. In contrast, <code>print</code> writes text to output and does not provide a reusable result. A function reaches its end without an explicit return when there is no return statement on the executed path; in that case Python returns <code>None</code>.</p><p>A bare <code>return</code> also returns <code>None</code>. Multiple return statements are useful for early exits and decision branches, but every branch should follow the same clear contract. Returning several comma-separated values creates a tuple, which can be unpacked by the caller. Return values are ordinary Python objects; the function does not automatically display them.</p><table border="1" cellpadding="4"><tr><th>Code</th><th>Effect</th></tr><tr><td><code>print(value)</code></td><td>Displays a value; does not return it</td></tr><tr><td><code>return value</code></td><td>Ends function and gives value to caller</td></tr><tr><td>No return reached</td><td>Function result is <code>None</code></td></tr></table><p>Common mistakes are computing an expression and forgetting to return it, printing a result and then attempting arithmetic with the function call, and placing important code after a return that can never execute. Make empty or invalid cases explicit when a caller needs to distinguish them; use a documented sentinel or raise a suitable exception rather than relying on confusing mixed return types.</p>`,
      examples: [
        {
          title: "Returning values",
          code: String.raw`def divide(a, b):
    if b == 0:
        return None          # early return
    return a / b

def min_max(items):
    return min(items), max(items)

print(divide(10, 4))
print(divide(1, 0))
low, high = min_max([5, 2, 9])
print(low, high)
print(min_max([5, 2, 9]))

def hello():
    print("hi")
print(hello())`,
          explanation: `<p>Output: <code>2.5</code>, <code>None</code>, <code>2 9</code>, <code>(2, 9)</code>, then <code>hi</code> followed by <code>None</code> (hello prints but returns None).</p>`
        },
        {
          title: "Common mistake: forgetting return",
          code: String.raw`def add_bad(a, b):
    a + b                 # value computed then thrown away

def add_good(a, b):
    return a + b

r = add_bad(2, 3)
print(r)
print(add_good(2, 3) + 10)`,
          explanation: `<p><code>add_bad</code> has no <code>return</code>, so <code>r</code> is <code>None</code> (first line prints <code>None</code>). <code>add_good</code> returns 5, so the second line prints <code>15</code>.</p>`
        },
        {
          title: "Several return paths",
          code: String.raw`def grade(marks):
    if marks < 0 or marks > 100:
        return "invalid"
    if marks >= 90:
        return "A"
    if marks >= 60:
        return "B"
    return "C"

print([grade(m) for m in (95, 72, 10, 120)])`,
          explanation: `<p>The first matching <code>return</code> ends the function. Output: <code>['A', 'B', 'C', 'invalid']</code>.</p>`
                  }
      ]
    },
    {
      title: "Scope: Local, Global, LEGB, global and nonlocal",
      diagrams: [
        { title: "LEGB name lookup order", code: String.raw`flowchart LR
  A["Name used in a function"] --> L["Local"]
  L -->|not found| E["Enclosing functions"]
  E -->|not found| G["Global (module)"]
  G -->|not found| B["Built-in"]
  B -->|not found| N["NameError"]` }
      ],
      theory: `<p><strong>Scope</strong> describes where a name can be accessed. When Python evaluates a name inside a function, it searches the LEGB scopes: Local (the current function), Enclosing (an outer function), Global (the current module), then Built-in. It stops at the first matching binding. If no name is found, Python raises <code>NameError</code>.</p><p>Assignment inside a function normally makes that name local for the entire function body. Consequently, trying to read a global variable before assigning to a same-named local can raise <code>UnboundLocalError</code>. The <code>global</code> declaration tells Python that assignment should rebind the module-level name; <code>nonlocal</code> tells it to rebind a name in an enclosing function. A nested function can read enclosing values without either declaration.</p><p>Local variables keep function behavior easier to reason about and test. Prefer parameters and return values over shared mutable global state. Use <code>global</code> or <code>nonlocal</code> only when rebinding is the clear design choice, such as a small closure-based counter. A variable existing in a module is not automatically visible as a local name in every function if that function assigns to it.</p>`,
      examples: [
        {
          title: "Local vs global",
          code: String.raw`x = "global"

def show():
    x = "local"
    print("inside:", x)

def read_only():
    print("reading:", x)

show()
read_only()
print("outside:", x)

count = 0
def increment():
    global count
    count += 1

increment(); increment()
print(count)`,
          explanation: `<p><code>inside: local</code>, <code>reading: global</code>, <code>outside: global</code> - the local x did not change the global one. With <code>global count</code>, two calls make it <code>2</code>.</p>`
        },
        {
          title: "Gotcha: UnboundLocalError and mutating a global list",
          code: String.raw`count = 0
log = []

def broken():
    count += 1

def fixed():
    global count
    count += 1

def record(msg):
    log.append(msg)

try:
    broken()
except UnboundLocalError as e:
    print("Error:", e)
fixed()
record("hello")
print(count, log)
for i in range(3):
    pass
print(i)`,
          explanation: `<p><code>count += 1</code> assigns, so <code>count</code> is local in <code>broken</code> and is read before it has a value: <code>Error: cannot access local variable 'count' where it is not associated with a value</code>. <code>fixed()</code> uses <code>global</code>; <code>record</code> only mutates the list so no keyword is needed. Prints <code>1 ['hello']</code>. The loop variable survives the loop (no block scope): <code>2</code>.</p>`
        },
        {
          title: "LEGB and nonlocal",
          code: String.raw`x = "global"

def outer():
    x = "enclosing"
    def inner():
        print("inner sees:", x)
    inner()

    def counter():
        n = 0
        def add():
            nonlocal n
            n += 1
            return n
        return add
    c = counter()
    print(c(), c(), c())

outer()
print(len("abc"))   # Built-in scope`,
          explanation: `<p><code>inner</code> finds <code>x</code> in the enclosing scope: <code>inner sees: enclosing</code>. <code>nonlocal n</code> lets <code>add</code> modify the enclosing <code>n</code>, so it prints <code>1 2 3</code>. Finally <code>3</code>.</p>`
        }
      ]
    },
    {
      title: "Lambda (Anonymous) Functions",
      theory: `<p>A <code>lambda</code> expression creates a small anonymous function. Its syntax is <code>lambda parameters: expression</code>; the expression is evaluated and returned each time it is called. A lambda can accept parameters, defaults, and variable arguments, but its body must be one expression, not a sequence of statements.</p><p>Lambdas are most useful as short callbacks passed directly to tools such as <code>sorted</code>, <code>min</code>, or <code>max</code>. For example, a key function can select the age field from a record. If behavior needs a descriptive name, multiple steps, documentation, or tests of its own, define it with <code>def</code> instead. This improves readability and follows common Python style.</p><p>Be careful with variables captured from loops: closures look up a free variable when called, so several lambdas may all observe its final value. Binding the current value as a default parameter avoids this late-binding behavior. Avoid deeply nested lambda expressions and lambdas with side effects; they are difficult to inspect and debug.</p><p>For a lambda passed to <code>sorted</code>, remember that the key function is called for each item and its result is what gets compared; the original items are returned in sorted order. Prefer a named helper if the key logic becomes difficult to read.</p>`,
      examples: [
        {
          title: "Lambda basics",
          code: String.raw`square = lambda x: x * x
add = lambda a, b: a + b
parity = lambda n: "even" if n % 2 == 0 else "odd"
print(square(6), add(2, 3), parity(7))

people = [("Asha", 30), ("Ravi", 22), ("Meera", 27)]
people.sort(key=lambda p: p[1])
print(people)
print(max(people, key=lambda p: p[1]))`,
          explanation: `<p>First line: <code>36 5 odd</code>. Sorting by age with a lambda key gives <code>[('Ravi', 22), ('Meera', 27), ('Asha', 30)]</code> and the oldest is <code>('Asha', 30)</code>.</p>`
        },
        {
          title: "Lambda with sorted, map and filter",
          code: String.raw`words = ["banana", "kiwi", "apple", "fig"]
print(sorted(words, key=lambda w: len(w)))
print(sorted(words, key=lambda w: w[-1]))
print(list(map(lambda w: w.capitalize(), words)))
print(list(filter(lambda w: len(w) > 4, words)))`,
          explanation: `<p>By length: <code>['fig', 'kiwi', 'apple', 'banana']</code>. By last letter: <code>['banana', 'apple', 'fig', 'kiwi']</code>. Capitalised: <code>['Banana', 'Kiwi', 'Apple', 'Fig']</code>. Longer than 4 letters: <code>['banana', 'apple']</code>.</p>`
        },
        {
          title: "Common mistake: lambda in a loop",
          code: String.raw`funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])

funcs = [lambda i=i: i for i in range(3)]   # default captures current value
print([f() for f in funcs])`,
          explanation: `<p>A lambda looks up <code>i</code> when it is <em>called</em>, after the loop ended with i = 2, so the first line is <code>[2, 2, 2]</code>. Binding <code>i=i</code> as a default captures each value: <code>[0, 1, 2]</code>.</p>`
                  },
        {
          title: "Lambda with default values, *args and **kwargs",
          code: String.raw`# Default argument
power = lambda base, exp=2: base ** exp
print(power(5), power(2, 10))

# *args collects extra positional arguments into a tuple
total = lambda *args: sum(args)
print(total(1, 2, 3, 4))

# **kwargs collects extra keyword arguments into a dict
describe = lambda **kwargs: ", ".join(f"{k}={v}" for k, v in kwargs.items())
print(describe(name="Asha", age=30))

# Mixing all of them
show = lambda a, *args, sep="-", **kwargs: sep.join(map(str, (a, *args))) + f" | {kwargs}"
print(show(1, 2, 3, sep=":", debug=True))

# Keyword arguments work with lambdas too
area = lambda length, width: length * width
print(area(width=3, length=7))`,
          explanation: `<p>Prints <code>25 1024</code>, then <code>10</code>, then <code>name=Asha, age=30</code>, then <code>1:2:3 | {'debug': True}</code>, then <code>21</code>. A lambda accepts exactly the same parameter kinds as a <code>def</code>: defaults, <code>*args</code>, keyword-only parameters and <code>**kwargs</code>. The only restriction is that the body must be a single expression.</p>`
                  },

      ]
    },
        {
          title: "Recursive Functions",
      theory: `<p>A recursive function calls itself with a smaller or simpler version of the same problem. Each call waits for its nested call to finish, so Python keeps those calls on the call stack. A correct recursive design needs a base case that returns without another recursive call and a recursive case that makes measurable progress toward that base case.</p><p>For factorial, the base case can be 0 or 1, and the recursive step reduces n by one. For a tree-shaped problem, recursion can match the shape of the data. If a call does not approach a base case, it may continue until Python raises <code>RecursionError</code>. Python's recursion limit is configurable but should not be raised casually; deep recursion can exhaust the process stack.</p><p>Simple recursion may repeat work. Naive Fibonacci recomputes the same values many times, making it slow as n grows. Memoization stores completed results, reducing repeated work. For a linear calculation, a loop is often faster and uses less call-stack memory. Validate assumptions such as non-negative input, and keep both the base case and progress rule explicit.</p><p>Trace a small input by hand to check the call sequence and base case. For algorithms with overlapping subproblems, memoization can avoid repeated calls; for straightforward counting or accumulation, a loop is usually simpler and avoids stack growth.</p>`,
      examples: [
        {
          title: "Factorial and Fibonacci",
          code: String.raw`def factorial(n):
    if n <= 1:          # base case
        return 1
    return n * factorial(n - 1)

def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(factorial(5))
print([fib(i) for i in range(10)])`,
          explanation: `<p><code>factorial(5)</code> = 5*4*3*2*1 = <code>120</code>. The Fibonacci list is <code>[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]</code>.</p>`
        },
        {
          title: "Sum of digits",
          code: String.raw`def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(2468))`,
          explanation: `<p>8 + digit_sum(246) = 8 + 6 + 4 + 2 = <code>20</code>.</p>`
        }
      ]
    },
    {
      title: "Higher-order Functions: map(), filter(), reduce()",
      theory: `<p>Functions are first-class objects in Python: they can be stored in variables, passed to other functions, and returned from functions. A higher-order function takes a function as an argument or returns one. This enables reusable operations such as applying a conversion or selecting matching values.</p><p><code>map(function, iterable)</code> produces transformed items, and <code>filter(predicate, iterable)</code> keeps items whose predicate is true. Both return lazy iterators in Python 3, so work happens as values are consumed; wrap in <code>list</code> when you need to inspect all results. <code>functools.reduce</code> combines values cumulatively, often into one result. For many sums and products, built-ins such as <code>sum</code> and <code>math.prod</code> are clearer than reduce.</p><table border="1" cellpadding="4"><tr><th>Tool</th><th>Purpose</th><th>Common alternative</th></tr><tr><td><code>map</code></td><td>Transform every item</td><td>Comprehension</td></tr><tr><td><code>filter</code></td><td>Keep matching items</td><td>Conditional comprehension</td></tr><tr><td><code>reduce</code></td><td>Combine items into one value</td><td><code>sum</code>, <code>min</code>, or a loop</td></tr></table><p>Choose the form that makes the transformation easiest to understand. Iterators can be consumed only once; if a result seems empty on a second pass, create a fresh iterator or materialize it. Keep callback functions small and avoid side effects.</p>`,
      examples: [
        {
          title: "map, filter, reduce",
          code: String.raw`from functools import reduce

nums = [1, 2, 3, 4, 5, 6]
print(list(map(lambda x: x * 2, nums)))
print(list(filter(lambda x: x % 2 == 0, nums)))
print(reduce(lambda a, b: a + b, nums))
print(reduce(lambda a, b: a * b, nums))
print(list(map(str.upper, ["a", "b"])))`,
          explanation: `<p>Outputs: <code>[2, 4, 6, 8, 10, 12]</code>, <code>[2, 4, 6]</code>, <code>21</code>, <code>720</code>, <code>['A', 'B']</code>. reduce works like ((((1+2)+3)+4)+5)+6.</p>`
        },
        {
          title: "Passing and returning functions",
          code: String.raw`def apply(func, value):
    return func(value)

def make_multiplier(n):
    return lambda x: x * n

print(apply(len, "hello"))
double = make_multiplier(2)
triple = make_multiplier(3)
print(double(10), triple(10))`,
          explanation: `<p><code>apply</code> receives a function; <code>make_multiplier</code> returns one (a closure remembering <code>n</code>). Output: <code>5</code> and <code>20 30</code>.</p>`
        }
      ]
    },
    {
      title: "Decorators (Introduction)",
      theory: `<p>A decorator is a callable that receives a function and returns a replacement, often a wrapper that adds behavior before or after calling the original. The <code>@decorator</code> syntax above a definition is equivalent to defining the function and then assigning the result of <code>decorator(function)</code> back to its name.</p><p>A wrapper commonly accepts <code>*args</code> and <code>**kwargs</code>, forwards them to the original function, stores its result, and returns it. If the wrapper forgets to return the result, the decorated function will appear to return <code>None</code>. Use <code>functools.wraps</code> on the wrapper to preserve metadata such as the original function's name, docstring, and annotations; without it introspection often shows the wrapper instead.</p><p>Decorators are useful for cross-cutting behavior such as logging, validation, caching, and timing. Apply them only when their added abstraction improves clarity. Decorator expressions run when the function is defined, while wrapper code runs on each call. If a decorator needs configuration, a decorator factory returns the actual decorator. Preserve exceptions rather than silently swallowing them, and avoid timing examples that claim a fixed elapsed time because execution speed varies.</p>`,
      examples: [
        {
          title: "A simple logging decorator",
          code: String.raw`from functools import wraps

def log_call(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("Calling", func.__name__, "with", args, kwargs)
        result = func(*args, **kwargs)
        print("Returned", result)
        return result
    return wrapper

@log_call
def add(a, b):
    return a + b

add(3, 4)
print(add.__name__)`,
          explanation: `<p>Output: <code>Calling add with (3, 4) {}</code>, <code>Returned 7</code>, then <code>add</code> (thanks to <code>wraps</code>).</p>`
        },
        {
          title: "Timing decorator",
          code: String.raw`import time

def timer(func):
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print("took", elapsed >= 0, "seconds-check")
        return result
    return wrapper

@timer
def work(n):
    return sum(range(n))

print(work(100000))`,
          explanation: `<p>The wrapper measures time around the call and prints <code>took True seconds-check</code>, then the result <code>4999950000</code>.</p>`
        },
        {
          title: "A memoize decorator (caching results)",
          code: String.raw`from functools import wraps

def memoize(func):
    cache = {}
    @wraps(func)
    def wrapper(n):
        if n not in cache:
            cache[n] = func(n)
        return cache[n]
    return wrapper

@memoize
def square(n):
    print("computing", n)
    return n * n

print(square(4))
print(square(4))
print(square(5))`,
          explanation: `<p>The first call computes: <code>computing 4</code> then <code>16</code>. The second call finds 4 in <code>cache</code>, so nothing is recomputed and only <code>16</code> prints. Then <code>computing 5</code> and <code>25</code>. The <code>cache</code> dictionary lives in the closure of <code>wrapper</code>.</p>`
        }
      ]
    },
    {
      title: "Docstrings, Annotations and Type Hints",
      theory: `<p>Good functions explain themselves. Python gives you two built-in ways: <strong>docstrings</strong> (human documentation) and <strong>annotations</strong> (type hints).</p>
<ul>
<li><strong>Docstring</strong>: a string literal as the very first statement of the function. Tools, editors and <code>help(f)</code> read it from <code>f.__doc__</code>. Describe what the function does, its parameters and what it returns. Use triple quotes even for one line.</li>
<li><strong>Annotations</strong>: <code>def area(w: float, h: float = 1.0) -&gt; float:</code>. The part after <code>:</code> is the expected type of a parameter, and <code>-&gt;</code> gives the return type. They are stored in <code>f.__annotations__</code>.</li>
</ul>
<p><strong>Key rule:</strong> Python does <em>not</em> enforce type hints at run time. They are documentation for humans and for tools such as editors and type checkers (mypy, Pylance). Passing the wrong type still runs (and may or may not fail).</p>
<table border="1" cellpadding="4">
<tr><th>Hint</th><th>Meaning</th></tr>
<tr><td><code>int</code>, <code>str</code>, <code>float</code>, <code>bool</code></td><td>basic types</td></tr>
<tr><td><code>list[int]</code>, <code>dict[str, int]</code>, <code>tuple[int, str]</code></td><td>containers with item types (Python 3.9+)</td></tr>
<tr><td><code>int | None</code> (or <code>Optional[int]</code>)</td><td>an int or None</td></tr>
<tr><td><code>-&gt; None</code></td><td>the function returns nothing useful</td></tr>
</table>
<p><strong>Best practices:</strong> write a one-line summary first; add hints on public functions; do not repeat in the docstring what the hint already says; keep them accurate - a wrong hint is worse than none.</p>`,
      examples: [
        {
          title: "Docstring and annotations",
          code: String.raw`def area(w: float, h: float = 1.0) -> float:
    """Return the area of a rectangle.

    w is the width, h the height (default 1.0).
    """
    return w * h

print(area.__doc__.splitlines()[0])
print(area.__annotations__)
print(area(3, 4))`,
          explanation: `<p>The first docstring line prints: <code>Return the area of a rectangle.</code> The annotations dictionary prints as <code>{'w': &lt;class 'float'&gt;, 'h': &lt;class 'float'&gt;, 'return': &lt;class 'float'&gt;}</code>. Finally <code>12</code> (3 * 4 with ints, because the hints did not convert anything).</p>`
        },
        {
          title: "Gotcha: hints are not enforced",
          code: String.raw`def double(n: int) -> int:
    return n * 2

print(double(4))
print(double("ab"))
print(double([1, 2]))`,
          explanation: `<p>Python ignores the hints: <code>8</code>, then <code>abab</code> (string repetition) and <code>[1, 2, 1, 2]</code>. A type checker would warn, but the program runs. If you need real checking, test with <code>isinstance</code> and raise <code>TypeError</code> yourself.</p>`
        },
        {
          title: "Optional values and container hints",
          code: String.raw`def first(items: list[int]) -> int | None:
    """Return the first item or None if the list is empty."""
    return items[0] if items else None

def count_words(text: str) -> dict[str, int]:
    counts: dict[str, int] = {}
    for w in text.split():
        counts[w] = counts.get(w, 0) + 1
    return counts

print(first([7, 8]), first([]))
print(count_words("to be or not to be"))`,
          explanation: `<p><code>first([7, 8])</code> gives <code>7</code> and the empty list gives <code>None</code>, so the line is <code>7 None</code>. The word count prints <code>{'to': 2, 'be': 2, 'or': 1, 'not': 1}</code>.</p>`
        }
      ]
    },
    {
      title: "Positional-only, Keyword-only Parameters and Unpacking",
      theory: `<p>Two special markers in a parameter list control <em>how</em> callers may pass arguments:</p>
<table border="1" cellpadding="4">
<tr><th>Marker</th><th>Meaning</th><th>Example</th></tr>
<tr><td><code>/</code></td><td>everything <em>before</em> it is <strong>positional-only</strong></td><td><code>def f(a, b, /, c)</code></td></tr>
<tr><td><code>*</code> (or <code>*args</code>)</td><td>everything <em>after</em> it is <strong>keyword-only</strong></td><td><code>def f(a, *, key)</code></td></tr>
</table>
<p>The full order in a definition is: positional-only, <code>/</code>, normal, <code>*args</code> or <code>*</code>, keyword-only, <code>**kwargs</code>.</p>
<p><strong>Why use them?</strong> Keyword-only parameters force readable calls such as <code>connect(host, port=80, secure=True)</code> instead of the cryptic <code>connect(host, 80, True)</code>. Positional-only parameters let you rename a parameter later without breaking callers (many built-ins like <code>len(obj, /)</code> work this way).</p>
<p><strong>Unpacking</strong> with stars works outside function calls too:</p>
<ul>
<li><code>first, *rest = [1, 2, 3, 4]</code> gives first=1, rest=[2, 3, 4].</li>
<li><code>[*a, *b]</code> joins lists; <code>{**d1, **d2}</code> merges dictionaries (later keys win).</li>
<li><code>print(*items, sep="-")</code> spreads a list into separate arguments.</li>
</ul>
<p>Passing an argument in the wrong style raises <code>TypeError</code>.</p>`,
      examples: [
        {
          title: "The / and * markers",
          code: String.raw`def f(a, b, /, c, *, d):
    return (a, b, c, d)

print(f(1, 2, 3, d=4))
print(f(1, 2, c=3, d=4))
try:
    f(a=1, b=2, c=3, d=4)
except TypeError as e:
    print("TypeError 1")
try:
    f(1, 2, 3, 4)
except TypeError as e:
    print("TypeError 2")`,
          explanation: `<p>The first two calls are legal and both print <code>(1, 2, 3, 4)</code> (<code>c</code> may be positional or keyword). Passing <code>a</code> and <code>b</code> by name fails because they are positional-only: <code>TypeError 1</code>. Passing <code>d</code> positionally fails because it is keyword-only: <code>TypeError 2</code>.</p>`
        },
        {
          title: "Realistic: keyword-only options",
          code: String.raw`def connect(host, *, port=80, secure=False):
    scheme = "https" if secure else "http"
    return f"{scheme}://{host}:{port}"

print(connect("example.com"))
print(connect("example.com", port=8080, secure=True))
try:
    connect("example.com", 8080)
except TypeError:
    print("options must be named")`,
          explanation: `<p>Output: <code>http://example.com:80</code>, <code>https://example.com:8080</code>, then <code>options must be named</code> because <code>8080</code> was passed positionally.</p>`
        },
        {
          title: "Star unpacking everywhere",
          code: String.raw`first, *rest = [1, 2, 3, 4]
print(first, rest)

a = {"x": 1, "y": 2}
b = {"y": 3, "z": 4}
print({**a, **b})
print([*range(3), *"ab"])
print(*[1, 2, 3], sep="-")`,
          explanation: `<p><code>1 [2, 3, 4]</code>. Merging dictionaries keeps the later <code>y</code>: <code>{'x': 1, 'y': 3, 'z': 4}</code>. The joined list is <code>[0, 1, 2, 'a', 'b']</code>. The last line spreads three arguments: <code>1-2-3</code>.</p>`
        }
      ]
    },
{
      title: "Closures: Functions that Remember",
      theory: `<p>A <strong>closure</strong> is an inner function that <em>remembers</em> variables from the enclosing function even after the outer function has finished. It is the "E" (Enclosing) of LEGB in action.</p>
<p>You get a closure when three things are true: (1) a function is defined inside another function, (2) the inner function uses a variable of the outer one, and (3) the outer function returns the inner function.</p>
<ul>
<li>The remembered variables are called <strong>free variables</strong>; Python stores them in "cells" (<code>f.__closure__</code>, names in <code>f.__code__.co_freevars</code>).</li>
<li>Every call of the outer function creates a <em>new, independent</em> set of remembered variables.</li>
<li>To <em>reassign</em> a remembered variable inside the inner function you must declare it <code>nonlocal</code>; just reading it needs nothing.</li>
</ul>
<p><strong>Why they matter:</strong> closures give you function factories (<code>make_adder(5)</code>), private state without a class, and they are the foundation of decorators.</p>
<p><strong>Pitfall (late binding):</strong> closures remember the <em>variable</em>, not its value at creation time. Functions created in a loop all see the loop variable's final value. Fix it by binding the value as a default argument: <code>lambda x, i=i: x * i</code>.</p>
<p><strong>When not to use:</strong> if the state grows complicated (several values, many operations), a class is clearer.</p>`,
      examples: [
        {
          title: "A counter with private state",
          code: String.raw`def make_counter():
    count = 0
    def counter():
        nonlocal count
        count += 1
        return count
    return counter

c1 = make_counter()
c2 = make_counter()
print(c1(), c1(), c1())
print(c2())`,
          explanation: `<p>Each counter has its own <code>count</code>. Output: <code>1 2 3</code> for <code>c1</code>, then <code>1</code> for the independent <code>c2</code>.</p>`
        },
        {
          title: "Function factory with a discount",
          code: String.raw`def make_discount(percent):
    def apply(price):
        return price * (100 - percent) / 100
    return apply

ten = make_discount(10)
twenty = make_discount(20)
print(ten(200), twenty(200))
print(ten.__code__.co_freevars)
print(ten.__closure__[0].cell_contents)`,
          explanation: `<p><code>ten(200)</code> is 180.0 and <code>twenty(200)</code> is 160.0, so <code>180.0 160.0</code>. The free variable's name is shown as <code>('percent',)</code> and its remembered value is <code>10</code>.</p>`
        },
        {
          title: "Gotcha: late binding in loops",
          code: String.raw`def make_multipliers():
    return [lambda x: x * i for i in range(3)]

def make_multipliers_fixed():
    return [lambda x, i=i: x * i for i in range(3)]

print([m(10) for m in make_multipliers()])
print([m(10) for m in make_multipliers_fixed()])`,
          explanation: `<p>All lambdas share one <code>i</code>, which ends at 2, so the first line is <code>[20, 20, 20]</code>. With <code>i=i</code> each lambda stores its own value: <code>[0, 10, 20]</code>.</p>`
        }
      ]
    },
    {
      title: "Decorators with Arguments and functools.wraps",
      theory: `<p>A basic decorator takes the function. What if the decorator itself needs settings, like <code>@repeat(3)</code>? Then you need <strong>three layers</strong>:</p>
<ol>
<li>the <em>decorator factory</em> <code>repeat(times)</code> receives the settings and returns the real decorator;</li>
<li>the <em>decorator</em> <code>decorator(func)</code> receives the function and returns the wrapper;</li>
<li>the <em>wrapper</em> <code>wrapper(*args, **kwargs)</code> runs on each call.</li>
</ol>
<p><code>@repeat(3)</code> means <code>f = repeat(3)(f)</code>. A plain <code>@decorator</code> (no parentheses) means <code>f = decorator(f)</code>. Forgetting the parentheses on a factory is a classic bug.</p>
<table border="1" cellpadding="4">
<tr><th>Without <code>@wraps(func)</code></th><th>With <code>@wraps(func)</code></th></tr>
<tr><td><code>f.__name__</code> is <code>wrapper</code></td><td>keeps the original name</td></tr>
<tr><td>docstring lost, <code>help()</code> misleading</td><td>docstring and attributes copied</td></tr>
<tr><td>harder debugging, tracebacks, tools confused</td><td>behaves like the original function</td></tr>
</table>
<p><strong>Stacking:</strong> decorators apply bottom-up. With <code>@a</code> above <code>@b</code> above <code>def f</code>, the result is <code>a(b(f))</code>; at call time <code>a</code>'s wrapper runs first. <strong>Best practice:</strong> always use <code>@wraps</code>, accept <code>*args, **kwargs</code>, and return the original function's result.</p>`,
      examples: [
        {
          title: "A decorator that takes an argument",
          code: String.raw`from functools import wraps

def repeat(times):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            result = None
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def hello(name):
    print("Hi", name)

hello("Asha")`,
          explanation: `<p><code>@repeat(3)</code> first calls <code>repeat(3)</code>, which returns <code>decorator</code>, which wraps <code>hello</code>. The call runs the original three times: <code>Hi Asha</code> printed on three lines.</p>`
        },
        {
          title: "Why @wraps matters",
          code: String.raw`from functools import wraps

def plain(f):
    def wrapper(*a, **k):
        return f(*a, **k)
    return wrapper

def good(f):
    @wraps(f)
    def wrapper(*a, **k):
        return f(*a, **k)
    return wrapper

@plain
def a():
    """doc a"""
    return 1

@good
def b():
    """doc b"""
    return 2

print(a.__name__, a.__doc__)
print(b.__name__, b.__doc__)`,
          explanation: `<p>Without <code>wraps</code> the metadata is lost: <code>wrapper None</code>. With it: <code>b doc b</code>.</p>`
        },
        {
          title: "Validation decorator and stacking order",
          code: String.raw`from functools import wraps

def require_positive(func):
    @wraps(func)
    def wrapper(n):
        if n <= 0:
            raise ValueError(f"{func.__name__} needs a positive number, got {n}")
        return func(n)
    return wrapper

@require_positive
def int_sqrt(n):
    return int(n ** 0.5)

print(int_sqrt(50))
try:
    int_sqrt(-4)
except ValueError as e:
    print(e)

def brackets(f):
    return lambda: "[" + f() + "]"

def parens(f):
    return lambda: "(" + f() + ")"

@brackets
@parens
def word():
    return "hi"

print(word())`,
          explanation: `<p><code>int_sqrt(50)</code> prints <code>7</code>. The invalid call prints <code>int_sqrt needs a positive number, got -4</code>. For stacked decorators the bottom one wraps first, giving <code>brackets(parens(word))</code>, so the output is <code>[(hi)]</code>.</p>`
        }
      ]
    },
    {
      title: "functools: lru_cache, partial and reduce",
      theory: `<p>The standard-library module <code>functools</code> contains ready-made tools for working with functions.</p>
<table border="1" cellpadding="4">
<tr><th>Tool</th><th>What it does</th><th>Typical use</th></tr>
<tr><td><code>@lru_cache(maxsize=None)</code></td><td>remembers results per arguments (memoization)</td><td>recursive Fibonacci, slow pure functions</td></tr>
<tr><td><code>partial(f, ...)</code></td><td>makes a new function with some arguments pre-filled</td><td>specialised helpers, callbacks</td></tr>
<tr><td><code>reduce(f, items, start)</code></td><td>folds a sequence into one value</td><td>product, flattening, merging</td></tr>
<tr><td><code>@wraps(f)</code></td><td>copies metadata into a wrapper</td><td>writing decorators</td></tr>
</table>
<ul>
<li><strong>lru_cache</strong> needs <strong>hashable</strong> arguments (numbers, strings, tuples - not lists or dicts) and only suits <em>pure</em> functions (same input always gives the same output, no side effects). <code>f.cache_info()</code> reports hits and misses; <code>f.cache_clear()</code> empties it.</li>
<li><strong>partial</strong> saves you from writing a tiny wrapper function or lambda.</li>
<li><strong>reduce</strong> needs an import (<code>from functools import reduce</code>). For sums and products prefer <code>sum()</code> and <code>math.prod()</code>; for readability a plain loop is often better.</li>
</ul>
<p>The <code>operator</code> module (<code>operator.add</code>, <code>operator.mul</code>) offers function versions of operators, handy with <code>reduce</code> and <code>map</code>.</p>`,
      examples: [
        {
          title: "lru_cache turns slow recursion into fast code",
          code: String.raw`from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))
print(fib.cache_info())`,
          explanation: `<p>Without caching <code>fib(80)</code> would take longer than a lifetime; with it the answer <code>23416728348467685</code> is instant. <code>cache_info()</code> shows the cache statistics: <code>CacheInfo(hits=78, misses=81, maxsize=None, currsize=81)</code> - each of the 81 values (0..80) was computed once, and 78 repeated requests were answered from the cache.</p>`
        },
        {
          title: "partial: pre-filling arguments",
          code: String.raw`from functools import partial

def power(base, exp):
    return base ** exp

square = partial(power, exp=2)
cube = partial(power, exp=3)
print(square(5), cube(2))
binary_to_int = partial(int, base=2)
print(binary_to_int("1010"))`,
          explanation: `<p><code>square(5)</code> is 25 and <code>cube(2)</code> is 8: <code>25 8</code>. <code>int("1010", base=2)</code> reads a binary string: <code>10</code>.</p>`
        },
        {
          title: "reduce with an initial value",
          code: String.raw`from functools import reduce
import operator

print(reduce(operator.mul, [1, 2, 3, 4, 5]))
words = ["python", "is", "fun"]
print(reduce(lambda acc, w: acc + len(w), words, 0))
print(reduce(operator.add, [[1], [2, 3], [4]], []))`,
          explanation: `<p>The product is <code>120</code>. Starting at 0 and adding word lengths (6 + 2 + 3) gives <code>11</code>. Adding lists concatenates them: <code>[1, 2, 3, 4]</code>.</p>`
        },
        {
          title: "Gotcha: lru_cache needs hashable arguments",
          code: String.raw`from functools import lru_cache

@lru_cache(maxsize=None)
def total(items):
    return sum(items)

print(total((1, 2, 3)))
try:
    total([1, 2, 3])
except TypeError as e:
    print("Error:", e)`,
          explanation: `<p>A tuple is hashable so <code>6</code> prints. A list is not: <code>Error: unhashable type: 'list'</code>. Convert with <code>tuple(items)</code> before calling.</p>`
        }
      ]
    },
    {
      title: "Generators (Preview): yield and Lazy Evaluation",
      theory: `<p>A normal function computes everything and returns once. A <strong>generator function</strong> contains <code>yield</code>; calling it returns a <strong>generator object</strong> that produces values <em>one at a time, on demand</em>, pausing after each <code>yield</code> and resuming where it stopped.</p>
<table border="1" cellpadding="4">
<tr><th></th><th>Normal function with a list</th><th>Generator</th></tr>
<tr><td>Keyword</td><td><code>return</code></td><td><code>yield</code></td></tr>
<tr><td>Memory</td><td>holds all results at once</td><td>holds one value at a time</td></tr>
<tr><td>Start-up</td><td>must finish first</td><td>first value is available immediately</td></tr>
<tr><td>Reuse</td><td>list can be re-read</td><td>can be consumed <strong>only once</strong></td></tr>
<tr><td>Infinite sequences</td><td>impossible</td><td>possible (<code>while True</code>)</td></tr>
</table>
<ul>
<li><code>next(g)</code> asks for the next value; when finished it raises <code>StopIteration</code>. A <code>for</code> loop handles that for you.</li>
<li>A <strong>generator expression</strong> <code>(x * x for x in range(5))</code> is the lazy version of a list comprehension (round brackets instead of square).</li>
<li>Generators are <em>iterators</em>: once used up they stay empty - a very common source of "my list became empty" bugs.</li>
</ul>
<p>Use generators for big files, streams, pipelines and infinite sequences; use lists when you need indexing, length or several passes. (Generators are covered fully in a later chapter.)</p>`,
      examples: [
        {
          title: "A countdown generator",
          code: String.raw`def countdown(n):
    while n > 0:
        yield n
        n -= 1

g = countdown(3)
print(next(g), next(g))
print(list(g))
print(list(g))`,
          explanation: `<p>Two <code>next</code> calls give <code>3 2</code>. <code>list(g)</code> collects what is left: <code>[1]</code>. The generator is now exhausted, so the last line prints <code>[]</code>.</p>`
        },
        {
          title: "Generator expression saves memory",
          code: String.raw`import sys

total = sum(i * i for i in range(1000000))
print(total)
big_list = [i for i in range(100000)]
gen = (i for i in range(100000))
print(sys.getsizeof(gen) < sys.getsizeof(big_list))`,
          explanation: `<p>The sum of squares is computed without building a million-item list: <code>333332833333500000</code>. The generator object is tiny compared with the list, so <code>True</code>.</p>`
        },
        {
          title: "Infinite Fibonacci generator",
          code: String.raw`from itertools import islice

def fibs():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

print(list(islice(fibs(), 10)))`,
          explanation: `<p>The generator never ends, so <code>islice</code> takes just the first 10 values: <code>[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]</code>.</p>`
        }
      ]
    }
  ],
  exercises: [
    {
      title: "[Functions] Greeting function",
      problem: `<p>Write a function <code>greet(name)</code> that prints <code>Hello, &lt;name&gt;!</code>. Call it with "Python".</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Use <code>def greet(name):</code> and an f-string or concatenation.`,
      solution: String.raw`def greet(name):
    print(f"Hello, {name}!")

greet("Python")`
    },
    {
      title: "[Return values] Rectangle area",
      problem: `<p>Write <code>area(length, width=1)</code> that <strong>returns</strong> length * width. Print <code>area(5, 3)</code> and <code>area(7)</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Give <code>width</code> a default of 1 and use <code>return</code>.`,
      solution: String.raw`def area(length, width=1):
    return length * width

print(area(5, 3))
print(area(7))`
    },
    {
      title: "[Functions] Find the bug in an even-number predicate",
      problem: `<p>This function is meant to return <code>True</code> for even numbers and <code>False</code> for odd numbers, but its result is reversed. Find and fix the bug, then print the results for 1 and 2.</p>`,
      starter: String.raw`def is_even(number):
    return number % 2

print(is_even(1), is_even(2))
`,
      hint: `A remainder of zero means even. Compare the remainder with zero instead of returning the remainder itself.`,
      solution: String.raw`def is_even(number):
    return number % 2 == 0

print(is_even(1), is_even(2))
`
    },
    {
      title: "[*args] Sum of any numbers",
      problem: `<p>Write <code>add_all(*numbers)</code> that returns the sum of all arguments (0 if none). Test with <code>add_all(1,2,3)</code> and <code>add_all()</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<code>*numbers</code> is a tuple; loop over it or use <code>sum</code>.`,
      solution: String.raw`def add_all(*numbers):
    total = 0
    for n in numbers:
        total += n
    return total

print(add_all(1, 2, 3))
print(add_all())`
    },
    {
      title: "[Return values] Predict a tuple-return result",
      problem: `<p>Predict the output before running this code. Explain why <code>stats</code> can return three values and how the caller receives them.</p>`,
      starter: String.raw`def stats(numbers):
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

low, high, average = stats([4, 8, 15, 16, 23, 42])
print(low, high, average)
`,
      hint: `Comma-separated return expressions form a tuple, which can be unpacked into three names.`,
      solution: String.raw`def stats(numbers):
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

low, high, average = stats([4, 8, 15, 16, 23, 42])
print(low, high, average)
# Output: 4 42 18.0
`
    },
    {
      title: "[**kwargs] Print profile with **kwargs",
      problem: `<p>Write <code>profile(**info)</code> that prints each pair as <code>key: value</code>. Call it with <code>name="Asha", age=30, city="Pune"</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Loop over <code>info.items()</code>.`,
      solution: String.raw`def profile(**info):
    for key, value in info.items():
        print(f"{key}: {value}")

profile(name="Asha", age=30, city="Pune")`
    },
    {
      title: "[Scope] Counter with global",
      problem: `<p>Create a global <code>calls = 0</code> and a function <code>track()</code> that increments it using <code>global</code>. Call it 3 times and print <code>calls</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Declare <code>global calls</code> inside the function before changing it.`,
      solution: String.raw`calls = 0

def track():
    global calls
    calls += 1

track()
track()
track()
print(calls)`
    },
    {
      title: "[Recursion] Recursive power",
      problem: `<p>Write a recursive <code>power(base, exp)</code> (exp &gt;= 0, no <code>**</code>). Print <code>power(2, 10)</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Base case: exp == 0 returns 1. Otherwise <code>base * power(base, exp - 1)</code>.`,
      solution: String.raw`def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)

print(power(2, 10))`
    },
    {
      title: "[Higher-order functions] Map, filter and reduce together",
      problem: `<p>Given <code>nums = [1,2,3,4,5,6,7,8,9,10]</code>, use <code>filter</code> to keep the even numbers, <code>map</code> to square them, and <code>reduce</code> to add them up. Print the total.</p>`,
      starter: String.raw`from functools import reduce
nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
# write your code here
`,
      hint: `Chain: <code>reduce(add, map(square, filter(is_even, nums)))</code> using lambdas.`,
      solution: String.raw`from functools import reduce
nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens = filter(lambda x: x % 2 == 0, nums)
squares = map(lambda x: x * x, evens)
total = reduce(lambda a, b: a + b, squares)
print(total)`
    },
    {
      title: "[Closures] Function factory (closure)",
      problem: `<p>Write <code>make_counter()</code> that returns a function. Each call to the returned function gives the next number 1, 2, 3, ... (use <code>nonlocal</code>). Call it three times.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Keep <code>count = 0</code> in the outer function; the inner one uses <code>nonlocal count</code>.`,
      solution: String.raw`def make_counter():
    count = 0
    def next_value():
        nonlocal count
        count += 1
        return count
    return next_value

c = make_counter()
print(c(), c(), c())`
    },
    {
      title: "[Decorators] Write a decorator",
      problem: `<p>Write a decorator <code>shout</code> that converts the string returned by a function to uppercase. Apply it to a function <code>greet(name)</code> returning <code>"hello " + name</code> and print the result.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `The wrapper calls the original, then returns <code>result.upper()</code>. Use <code>*args, **kwargs</code>.`,
      solution: String.raw`def shout(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs).upper()
    return wrapper

@shout
def greet(name):
    return "hello " + name

print(greet("asha"))`
    },
    {
      title: "[Memoization] Memoized Fibonacci",
      problem: `<p>Write a recursive <code>fib(n)</code> that uses a dictionary <code>memo</code> as a cache (default-argument <code>None</code> trick) so that <code>fib(50)</code> returns instantly. Print <code>fib(50)</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Check if <code>n</code> is in <code>memo</code> first; store results before returning.`,
      solution: String.raw`def fib(n, memo=None):
    if memo is None:
        memo = {}
    if n < 2:
        return n
    if n in memo:
        return memo[n]
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print(fib(50))`
    },
    {
      title: "[Documentation] Document and annotate a conversion function",
      problem: `<p>Write <code>to_minutes</code> with a docstring and <code>float</code> type annotations. It receives hours and returns the total minutes. Print the result for 1.5 hours and print the docstring.</p>`,
      starter: String.raw`# define the documented function
`,
      hint: `Multiply hours by 60; annotations describe intent but do not convert the value.`,
      solution: String.raw`def to_minutes(hours: float) -> float:
    """Convert hours to minutes."""
    return hours * 60

print(to_minutes(1.5))
print(to_minutes.__doc__)`
    },
    {
      title: "[Parameters] Use positional-only and keyword-only arguments",
      problem: `<p>Define <code>format_score(score, /, *, label="Score")</code> so it returns a label followed by the score. Call it with the default and with a custom keyword label.</p>`,
      starter: String.raw`# define and call format_score
`,
      hint: `The slash follows the positional-only parameter; the star makes following parameters keyword-only.`,
      solution: String.raw`def format_score(score, /, *, label="Score"):
    return f"{label}: {score}"

print(format_score(90))
print(format_score(75, label="Final"))`
    },
    {
      title: "[Generators] Yield only matching values",
      problem: `<p>Write a generator <code>positive_values(numbers)</code> that yields only values greater than zero. Use it with <code>[-2, 0, 3, 5]</code> and print the generated values as a list.</p>`,
      starter: String.raw`# write the generator and test it
`,
      hint: `Use a for loop and yield each value that passes the condition.`,
      solution: String.raw`def positive_values(numbers):
    for number in numbers:
        if number > 0:
            yield number

print(list(positive_values([-2, 0, 3, 5])))`
    },
    {
      title: "[functools] Build a cached sequence function",
      problem: `<p>Use <code>functools.lru_cache</code> to define a recursive factorial function and print <code>factorial(6)</code>. The function may assume its input is a non-negative integer.</p>`,
      starter: String.raw`from functools import lru_cache
# define and call the cached function
`,
      hint: `Place <code>@lru_cache(maxsize=None)</code> above the function definition.`,
      solution: String.raw`from functools import lru_cache

@lru_cache(maxsize=None)
def factorial(n):
    if n < 2:
        return 1
    return n * factorial(n - 1)

print(factorial(6))`
    },
    {
      title: "[Decorators] Write a configurable decorator",
      problem: `<p>Write a decorator factory <code>prefix(text)</code> that adds the chosen prefix to a function's returned text. Apply it with prefix <code>"Hello, "</code> to a function returning a name. Preserve the function name with <code>functools.wraps</code>.</p>`,
      starter: String.raw`from functools import wraps
# write the decorator factory and decorated function
`,
      hint: `The outer function remembers the prefix; its inner decorator receives the function.`,
      solution: String.raw`from functools import wraps

def prefix(text):
    def decorate(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            return text + func(*args, **kwargs)
        return wrapper
    return decorate

@prefix("Hello, ")
def get_name():
    return "Asha"

print(get_name())
print(get_name.__name__)`
    },
    {
      title: "[Mini-project] Create a reusable invoice summary",
      problem: `<p>Build a small invoice calculator. Define one function that returns a line total, another that computes tax, and a third that returns subtotal, tax, and grand total. Use prices <code>[12.50, 7.50]</code> and rate <code>0.10</code>; print a formatted summary with two decimal places.</p>`,
      starter: String.raw`# define small reusable invoice functions
# calculate and print the summary
`,
      hint: `Return values from helpers so the summary can combine results; avoid global variables.`,
      solution: String.raw`def line_total(price, quantity=1):
    return price * quantity

def tax_amount(subtotal, rate):
    return subtotal * rate

def invoice_summary(prices, rate):
    subtotal = sum(line_total(price) for price in prices)
    tax = tax_amount(subtotal, rate)
    return subtotal, tax, subtotal + tax

subtotal, tax, total = invoice_summary([12.50, 7.50], 0.10)
print("Subtotal:", format(subtotal, ".2f"))
print("Tax:", format(tax, ".2f"))
print("Total:", format(total, ".2f"))`
    }
  ]
});



