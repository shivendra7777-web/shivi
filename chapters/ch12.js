registerChapter({
  id: 12,
  title: "Modules, Packages and Libraries",
  topics: [
    {
      title: "What are Modules? Creating and Importing Them",
      theory: `<p>A <strong>module</strong> is simply a Python file (<code>.py</code>) containing definitions &ndash; functions, classes and variables &ndash; that you can reuse in other programs. Modules help you organize code, avoid repetition, and share work. The file <code>mymod.py</code> is the module named <code>mymod</code>.</p>
<p><strong>Importing</strong> a module executes it once and makes its names available:</p>
<ul>
<li><code>import mymod</code> &ndash; use names with the module prefix: <code>mymod.greet()</code>.</li>
<li><code>from mymod import greet, PI</code> &ndash; bring specific names in directly: <code>greet()</code>.</li>
<li><code>from mymod import *</code> &ndash; imports all public names (discouraged: pollutes your namespace).</li>
<li><code>import mymod as mm</code> / <code>from mymod import greet as hello</code> &ndash; the <strong><code>as</code> keyword</strong> gives an alias (e.g. <code>import numpy as np</code>).</li>
</ul>
<p>Python finds modules by searching the current directory, then the folders listed in <code>sys.path</code>. A module is loaded only once per program; repeated imports reuse it (cached in <code>sys.modules</code>). Use <code>dir(module)</code> to list its names.</p>
<p>In the browser the examples create the module file from code first. In a real project you would just save <code>mymod.py</code> in an editor next to your main script.</p><h4>What really happens on <code>import</code></h4>
<ol>
<li>Python looks in the cache <code>sys.modules</code>. If the module is already there, it is reused &ndash; the file is <strong>not</strong> run again.</li>
<li>Otherwise it searches the folders in <code>sys.path</code> (see the next topic) for <code>name.py</code> or a package folder.</li>
<li>It runs the file top to bottom <strong>once</strong>, creating a module object whose variables, functions and classes become attributes.</li>
<li>It stores the module in <code>sys.modules</code> and binds a name in your namespace.</li>
</ol>
<table>
<tr><th>Form</th><th>What you get</th><th>Use when</th></tr>
<tr><td><code>import math</code></td><td>the name <code>math</code>; use <code>math.sqrt</code></td><td>default, clearest origin</td></tr>
<tr><td><code>from math import sqrt</code></td><td>just <code>sqrt</code></td><td>few names used often</td></tr>
<tr><td><code>import numpy as np</code></td><td>short alias</td><td>long names, community conventions</td></tr>
<tr><td><code>from math import *</code></td><td>every public name</td><td>avoid &ndash; pollutes your namespace</td></tr>
</table>
<h4>Common mistakes</h4>
<ul>
<li>Naming your own file like a standard module (<code>random.py</code>, <code>math.py</code>): it hides the real one and causes confusing errors.</li>
<li>Expecting top-level code in a module to run on every import &ndash; it runs only the first time.</li>
<li>Using <code>from x import *</code> in real programs: you can no longer tell where a name came from, and later imports may overwrite earlier ones.</li>
</ul>`,
      diagrams: [
        { title: "What happens on import", code: String.raw`flowchart TD
  A["import mymod"] --> B{"Already in sys.modules?"}
  B -->|Yes| C[Reuse the loaded module]
  B -->|No| D["Search current folder and sys.path"]
  D --> E{Found?}
  E -->|No| F[ModuleNotFoundError]
  E -->|Yes| G[Run the module code once]
  G --> H[Save it in sys.modules]
  H --> C` }
      ],
      examples: [
        {
          title: "Create a custom module and import it",
          code: String.raw`import importlib, sys

module_source = '''
PI = 3.14159

def circle_area(r):
    return PI * r * r

def greet(name):
    return "Hello, " + name + "!"

print("mymod is being loaded")
'''
with open("mymod.py", "w") as f:
    f.write(module_source)
importlib.invalidate_caches()

import mymod
print(mymod.greet("Asha"))
print(round(mymod.circle_area(2), 2))

import mymod            # second import: not executed again
print("mymod" in sys.modules)
print([n for n in dir(mymod) if not n.startswith("__")])`,
          explanation: `<p>We write <code>mymod.py</code> from the program, then import it. "mymod is being loaded" prints only once, even though we import twice. Output also shows <code>Hello, Asha!</code>, <code>12.57</code>, <code>True</code>, and the module's public names: <code>['PI', 'circle_area', 'greet']</code>.</p>`
        },
        {
          title: "import vs from-import vs as",
          code: String.raw`import importlib
with open("shapes.py", "w") as f:
    f.write("def square(x):\n    return x * x\n\ndef cube(x):\n    return x ** 3\n")
importlib.invalidate_caches()

import shapes
print(shapes.square(4))

from shapes import cube
print(cube(3))

import shapes as sh
print(sh.square(5))

from shapes import square as sq, cube as cb
print(sq(6), cb(2))

from math import sqrt, pi
print(sqrt(81), round(pi, 3))`,
          explanation: `<p>Prints 16, 27, 25, then <code>36 8</code>, and finally <code>9.0 3.142</code>. Notice how each import style changes how you call the function: with prefix, directly, with alias.</p>`
        }
      ]
    },
    {
      title: "Module Search Path, sys.modules, reload and importlib",
      theory: `<p>When you write <code>import mytools</code>, Python must find <code>mytools.py</code> somewhere. It checks, in order:</p>
<ol>
<li><code>sys.modules</code> &ndash; the cache of modules already imported.</li>
<li>Built-in modules compiled into the interpreter.</li>
<li>Every folder listed in <code>sys.path</code>, in order: the script's own folder (or the current folder in the REPL), folders from the <code>PYTHONPATH</code> environment variable, the standard library, and <code>site-packages</code> (where pip installs).</li>
</ol>
<p><code>sys.path</code> is an ordinary list, so you can <code>append</code> or <code>insert</code> a folder at run time. The first match wins, which is why a local <code>random.py</code> shadows the real one.</p>
<table>
<tr><th>Tool</th><th>Purpose</th></tr>
<tr><td><code>sys.modules</code></td><td>dict of loaded modules; deleting an entry forces a fresh import</td></tr>
<tr><td><code>importlib.reload(mod)</code></td><td>re-run a module's file after you changed it</td></tr>
<tr><td><code>importlib.import_module("name")</code></td><td>import using a string (plugins, configurable code)</td></tr>
<tr><td><code>importlib.util.find_spec("name")</code></td><td>check if a module exists without importing it</td></tr>
<tr><td><code>importlib.invalidate_caches()</code></td><td>tell Python that new files appeared on disk</td></tr>
</table>
<h4>Pitfalls</h4>
<ul>
<li><code>reload</code> updates the existing module object, but names you imported with <code>from mod import x</code> keep pointing to the old object.</li>
<li>If you create a module file while the program runs, call <code>importlib.invalidate_caches()</code> before importing it.</li>
<li>Modifying <code>sys.path</code> is fine for experiments; for real projects install your code as a package instead.</li>
</ul>`,
      examples: [
        {
          title: "Import cache and ModuleNotFoundError",
          code: String.raw`import sys, os, importlib

sys.dont_write_bytecode = True
sys.modules.pop("mytools", None)      # allow re-running this example
os.makedirs("libs", exist_ok=True)
with open("libs/mytools.py", "w") as f:
    f.write('VERSION = "1.0"\n\ndef hi():\n    return "hi from mytools"\n')

try:
    import mytools                     # libs/ is not on sys.path yet
except ModuleNotFoundError as e:
    print("Error:", e)

sys.path.insert(0, os.path.abspath("libs"))
importlib.invalidate_caches()
import mytools
print(mytools.hi(), mytools.VERSION)
print("mytools" in sys.modules)`,
          explanation: `<p>The first import fails with <code>Error: No module named 'mytools'</code> because the <code>libs</code> folder is not searched. After inserting it at the front of <code>sys.path</code> the import works and prints <code>hi from tools 1.0</code>, then <code>True</code> because the module is now cached in <code>sys.modules</code>.</p>`
        },
        {
          title: "Reload after editing a module",
          code: String.raw`import sys, os, importlib

sys.dont_write_bytecode = True
sys.modules.pop("settings", None)   # allow re-running this example
sys.path.insert(0, os.getcwd())

def write(text):
    with open("settings.py", "w") as f:
        f.write(text)

write("LEVEL = 1\n")
importlib.invalidate_caches()
import settings
print("first import:", settings.LEVEL)

write("LEVEL = 20\n")
import settings                      # cached: file is NOT read again
print("second import:", settings.LEVEL)

importlib.reload(settings)           # forces the file to run again
print("after reload:", settings.LEVEL)`,
          explanation: `<p>Output: <code>first import: 1</code>, then <code>second import: 1</code> (a repeated <code>import</code> just returns the cached module, even though the file changed), and finally <code>after reload: 20</code> because <code>reload</code> re-executes the file.</p>`
        },
        {
          title: "importlib: dynamic imports and checking availability",
          code: String.raw`import importlib
import importlib.util

name = "json"
mod = importlib.import_module(name)     # same as: import json
print(mod.dumps({"a": 1}))

print(importlib.util.find_spec("math") is not None)
print(importlib.util.find_spec("no_such_pkg_xyz"))

for lib in ["math", "no_such_pkg_xyz"]:
    status = "available" if importlib.util.find_spec(lib) else "missing"
    print(lib, "->", status)`,
          explanation: `<p><code>import_module</code> takes the module name as a string, so the name can come from configuration. Output: <code>{"a": 1}</code>, <code>True</code>, <code>None</code> (<code>find_spec</code> returns <code>None</code> for a module that does not exist), then <code>math -&gt; available</code> and <code>no_such_pkg_xyz -&gt; missing</code>.</p>`
        }
      ]
    },
    {
      title: "Built-in Modules: math, random, datetime",
      theory: `<p>Python ships with a huge library of ready-made modules. No installation needed &ndash; just <code>import</code>.</p>
<p><strong>math</strong>: <code>sqrt</code>, <code>pow</code>, <code>floor</code>, <code>ceil</code>, <code>factorial</code>, <code>gcd</code>, <code>pi</code>, <code>e</code>, <code>sin</code>, <code>cos</code>, <code>log</code>, <code>isclose</code>.</p>
<p><strong>random</strong>: <code>random()</code> (0&le;x&lt;1), <code>randint(a, b)</code> (inclusive), <code>choice(seq)</code>, <code>choices</code>, <code>sample(seq, k)</code>, <code>shuffle(list)</code>, <code>uniform(a, b)</code>, <code>seed(n)</code> to make results repeatable.</p>
<p><strong>datetime</strong>: classes <code>date</code>, <code>time</code>, <code>datetime</code>, <code>timedelta</code>. Use <code>datetime.now()</code>, <code>strftime(format)</code> to format, <code>strptime(text, format)</code> to parse, and subtract dates to get a <code>timedelta</code>. Common format codes: <code>%Y</code> year, <code>%m</code> month, <code>%d</code> day, <code>%H</code> hour, <code>%M</code> minute, <code>%S</code> second, <code>%A</code> weekday name, <code>%B</code> month name.</p><h4>Choosing the right tool</h4>
<table>
<tr><th>Need</th><th>Use</th></tr>
<tr><td>Square root, powers, trig, logs, rounding up/down</td><td><code>math</code> (<code>sqrt, pow, ceil, floor, log, pi</code>)</td></tr>
<tr><td>Games, sampling, shuffling</td><td><code>random</code> (<code>randint, choice, sample, shuffle, seed</code>)</td></tr>
<tr><td>Passwords, tokens, anything security related</td><td><code>secrets</code> &ndash; <code>random</code> is predictable and <strong>not</strong> secure</td></tr>
<tr><td>Dates and times</td><td><code>datetime</code> (<code>date, time, datetime, timedelta</code>)</td></tr>
</table>
<ul>
<li><code>random.seed(42)</code> makes results repeatable &ndash; handy for tests and teaching.</li>
<li><code>random.randint(a, b)</code> includes <strong>both</strong> ends; <code>random.randrange(a, b)</code> excludes <code>b</code>.</li>
<li>Subtracting two dates gives a <code>timedelta</code>; add or subtract a <code>timedelta</code> to move a date.</li>
<li><code>strftime</code> formats a date as text (<code>"%d-%m-%Y"</code>); <code>strptime</code> parses text into a date. The letter codes (<code>%Y %m %d %H %M %S</code>) are case sensitive.</li>
<li><code>math.ceil</code> and <code>math.floor</code> return integers; <code>round()</code> uses banker's rounding (<code>round(2.5)</code> is 2).</li>
</ul>`,
      examples: [
        {
          title: "math and random",
          code: String.raw`import math, random

print(math.sqrt(144), math.pow(2, 10), math.factorial(5))
print(math.floor(3.7), math.ceil(3.2), math.gcd(12, 18))
print(round(math.pi, 4), round(math.e, 4))
print(round(math.sin(math.radians(30)), 2), math.log10(1000))

random.seed(42)          # makes results repeatable
n = random.randint(1, 6)
print("Dice roll between 1 and 6:", 1 <= n <= 6)
colors = ["red", "green", "blue"]
print(random.choice(colors) in colors)
deck = list(range(1, 6))
random.shuffle(deck)
print(sorted(deck), len(random.sample(range(100), 3)))
print(0 <= random.random() < 1)`,
          explanation: `<p>Prints <code>12.0 1024.0 120</code>, then <code>3 4 6</code>, <code>3.1416 2.7183</code>, <code>0.5 3.0</code>. The random section uses checks that are always <code>True</code>, since actual values change from run to run: the shuffled list is still [1, 2, 3, 4, 5] once sorted, and <code>sample</code> returns 3 items.</p>`
        },
        {
          title: "datetime",
          code: String.raw`from datetime import datetime, date, timedelta

d = date(2024, 3, 15)
print(d, d.year, d.month, d.day, d.strftime("%A, %d %B %Y"))

dt = datetime(2024, 3, 15, 14, 30, 5)
print(dt.strftime("%Y-%m-%d %H:%M:%S"))

later = d + timedelta(days=30)
print("30 days later:", later)

diff = date(2025, 1, 1) - d
print("Days until 2025:", diff.days)

parsed = datetime.strptime("25/12/2024 08:15", "%d/%m/%Y %H:%M")
print(parsed, parsed.weekday())

now = datetime.now()
print(type(now).__name__, now.year >= 2024)`,
          explanation: `<p>Prints <code>2024-03-15 2024 3 15 Friday, 15 March 2024</code>, then <code>2024-03-15 14:30:05</code>, <code>30 days later: 2024-04-14</code>, <code>Days until 2025: 292</code>, the parsed value <code>2024-12-25 08:15:00</code> with weekday number 2 (Wednesday; Monday is 0), and finally <code>datetime True</code>.</p>`
        }
      ]
    },
    {
      title: "Built-in Modules: os, sys, time",
      theory: `<p><strong>os</strong> talks to the operating system: <code>os.getcwd()</code>, <code>os.listdir(path)</code>, <code>os.mkdir()</code>, <code>os.makedirs()</code>, <code>os.remove(file)</code>, <code>os.rename()</code>, <code>os.rmdir()</code>, <code>os.getenv(name)</code>. Submodule <code>os.path</code> has <code>join</code>, <code>exists</code>, <code>isfile</code>, <code>isdir</code>, <code>splitext</code>, <code>basename</code>, <code>getsize</code>. Use <code>os.path.join</code> to build paths that work on every OS.</p>
<p><strong>sys</strong> gives access to the interpreter: <code>sys.version</code>, <code>sys.platform</code>, <code>sys.path</code> (module search path), <code>sys.argv</code> (command-line arguments list), <code>sys.exit()</code>, <code>sys.getsizeof(obj)</code>, <code>sys.modules</code>.</p>
<p><strong>time</strong>: <code>time.time()</code> (seconds since 1970, great for timing), <code>time.sleep(seconds)</code>, <code>time.perf_counter()</code> (precise timer), <code>time.strftime()</code>, <code>time.localtime()</code>.</p><h4>What each module is for</h4>
<table>
<tr><th>Module</th><th>Talks to</th><th>Typical calls</th></tr>
<tr><td><code>os</code></td><td>the operating system</td><td><code>getcwd, listdir, mkdir, remove, rename, environ, path.join</code></td></tr>
<tr><td><code>sys</code></td><td>the Python interpreter</td><td><code>argv, path, version, platform, exit, modules</code></td></tr>
<tr><td><code>time</code></td><td>the clock</td><td><code>time, sleep, perf_counter, strftime</code></td></tr>
</table>
<ul>
<li>Build file paths with <code>os.path.join</code> (or <code>pathlib</code>) instead of gluing strings with slashes.</li>
<li>Use <code>time.perf_counter()</code> to measure how long code takes; <code>time.time()</code> is the wall-clock time and can jump.</li>
<li><code>sys.argv</code> holds the command-line arguments; <code>argv[0]</code> is the script name. <code>sys.exit(1)</code> ends the program with an error code.</li>
<li><code>os.environ.get("NAME", "default")</code> reads environment variables safely &ndash; a good place for settings and secrets instead of hard-coding them.</li>
<li>In the browser version of Python, some OS features (real processes, sleeping for long periods) behave differently from your computer.</li>
</ul>`,
      examples: [
        {
          title: "os and os.path",
          code: String.raw`import os

os.makedirs("project/data", exist_ok=True)
path = os.path.join("project", "data", "report.txt")
with open(path, "w") as f:
    f.write("hello")

print("Exists:", os.path.exists(path), "| isfile:", os.path.isfile(path), "| isdir:", os.path.isdir("project"))
print("Size:", os.path.getsize(path), "bytes")
print(os.listdir("project/data"))
print(os.path.basename(path), os.path.splitext(path)[1])

os.rename(path, os.path.join("project", "data", "final.txt"))
print(os.listdir("project/data"))
os.remove(os.path.join("project", "data", "final.txt"))
os.rmdir("project/data")
os.rmdir("project")
print("Cleaned up:", not os.path.exists("project"))
print(type(os.getcwd()).__name__)`,
          explanation: `<p>Creates a nested folder, writes a 5-byte file, and prints the checks (<code>True True True</code>, <code>Size: 5 bytes</code>), the listing <code>['report.txt']</code>, the base name and extension (<code>report.txt .txt</code>), the renamed listing <code>['final.txt']</code>, then removes everything and prints <code>Cleaned up: True</code>.</p>`
        },
        {
          title: "sys and time",
          code: String.raw`import sys, time

print(sys.version_info.major, sys.version_info.minor >= 8)
print(type(sys.argv).__name__, type(sys.path).__name__)
print("Size of an int in bytes:", sys.getsizeof(1) > 0)

start = time.time()
time.sleep(0.2)
elapsed = time.time() - start
print("Slept about 0.2s:", 0.15 < elapsed < 1)

t0 = time.perf_counter()
total = sum(i * i for i in range(100000))
t1 = time.perf_counter()
print(total, "computed; took less than 5s:", (t1 - t0) < 5)
print(time.strftime("%Y", time.localtime()) >= "2024")`,
          explanation: `<p>Prints <code>3 True</code>, <code>list list</code>, then confirms the sleep lasted roughly 0.2 seconds. The sum of squares is <code>333328333350000</code>. Results of timing vary by machine, so we print booleans instead of exact numbers.</p>`
        }
      ]
    },
    {
      title: "Built-in Modules: collections and re",
      theory: `<p><strong>collections</strong> provides specialised containers:</p>
<ul>
<li><code>Counter</code> &ndash; counts items: <code>Counter("hello")</code>, <code>.most_common(n)</code>.</li>
<li><code>defaultdict</code> &ndash; a dict that creates missing values automatically (<code>defaultdict(list)</code>).</li>
<li><code>namedtuple</code> &ndash; tuple with named fields: <code>Point = namedtuple("Point", "x y")</code>.</li>
<li><code>deque</code> &ndash; double-ended queue with fast <code>append</code>/<code>appendleft</code>/<code>pop</code>/<code>popleft</code>.</li>
<li><code>OrderedDict</code> &ndash; dict with order-focused helpers (regular dicts already keep insertion order).</li>
</ul>
<p><strong>re</strong> (regular expressions) searches text by pattern. Key functions: <code>re.search(p, s)</code> first match anywhere, <code>re.match</code> match at the start, <code>re.findall</code> list of all matches, <code>re.sub(p, repl, s)</code> replace, <code>re.split</code>, <code>re.compile</code>. Common pattern pieces: <code>.</code> any char, <code>\\d</code> digit, <code>\\w</code> word char, <code>\\s</code> whitespace, <code>+</code> one or more, <code>*</code> zero or more, <code>?</code> optional, <code>[abc]</code> set, <code>^</code> start, <code>$</code> end, <code>( )</code> group. Write patterns as raw strings <code>r"..."</code> so backslashes are kept.</p><h4>Picking a collections type</h4>
<table>
<tr><th>Type</th><th>Problem it solves</th></tr>
<tr><td><code>Counter</code></td><td>counting items; <code>most_common(n)</code></td></tr>
<tr><td><code>defaultdict(list)</code></td><td>grouping without checking if the key exists</td></tr>
<tr><td><code>deque</code></td><td>fast add/remove at both ends (queues, sliding windows)</td></tr>
<tr><td><code>namedtuple</code></td><td>lightweight records with named fields</td></tr>
<tr><td><code>OrderedDict</code></td><td>rarely needed now; plain dicts keep insertion order</td></tr>
</table>
<h4>Regular expression essentials</h4>
<table>
<tr><th>Pattern</th><th>Meaning</th></tr>
<tr><td><code>&#92;d</code> / <code>&#92;w</code> / <code>&#92;s</code></td><td>digit / letter-digit-underscore / whitespace</td></tr>
<tr><td><code>.</code></td><td>any character except newline</td></tr>
<tr><td><code>* + ? {n,m}</code></td><td>0 or more / 1 or more / optional / between n and m</td></tr>
<tr><td><code>^ $</code></td><td>start / end of text</td></tr>
<tr><td><code>( )</code> and <code>[ ]</code></td><td>capture group / character set</td></tr>
</table>
<ul>
<li>Always write patterns as <strong>raw strings</strong> (<code>r"&#92;d+"</code>) so Python does not treat backslashes as escapes.</li>
<li><code>re.search</code> finds the first match anywhere, <code>re.match</code> only at the start, <code>re.fullmatch</code> the whole text, <code>re.findall</code> all matches, <code>re.sub</code> replaces.</li>
<li>Matching is <em>greedy</em> by default; add <code>?</code> (<code>.*?</code>) to match as little as possible.</li>
<li>A failed <code>search</code> returns <code>None</code>, so check it before calling <code>.group()</code>.</li>
</ul>`,
      examples: [
        {
          title: "collections",
          code: String.raw`from collections import Counter, defaultdict, namedtuple, deque

c = Counter("mississippi")
print(c)
print(c.most_common(2))

groups = defaultdict(list)
for word in ["apple", "avocado", "banana", "blueberry", "cherry"]:
    groups[word[0]].append(word)
print(dict(groups))

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p, p.x + p.y, p._asdict())

q = deque([1, 2, 3])
q.append(4)
q.appendleft(0)
print(q, q.popleft(), q.pop(), list(q))`,
          explanation: `<p><code>Counter</code> gives <code>Counter({'i': 4, 's': 4, 'p': 2, 'm': 1})</code> and the top two <code>[('i', 4), ('s', 4)]</code>. <code>defaultdict</code> groups words by first letter automatically. The namedtuple prints <code>Point(x=3, y=4)</code> then 7 and a dict. The deque shows <code>deque([0, 1, 2, 3, 4])</code> then popleft returns 0, pop returns 4, leaving <code>[1, 2, 3]</code>.</p>`
        },
        {
          title: "Regular expressions with re",
          code: String.raw`import re

text = "Contact: asha@example.com, ben@test.org or call 555-1234 and 555-9876."

print(re.findall(r"[\w.]+@[\w.]+\.\w+", text))
print(re.findall(r"\d{3}-\d{4}", text))

m = re.search(r"(\w+)@(\w+)\.com", text)
if m:
    print(m.group(0), "| user:", m.group(1), "| domain:", m.group(2))

print(re.sub(r"\d", "#", "Order 66 shipped on 2024"))
print(re.split(r"[,;\s]+", "a, b;c  d"))
print(bool(re.match(r"^\d{5}$", "12345")), bool(re.match(r"^\d{5}$", "1234a")))

pattern = re.compile(r"\b[A-Z]\w*")
print(pattern.findall("Alice and Bob visit Paris"))`,
          explanation: `<p>The first line extracts both emails, the second both phone numbers. The <code>search</code> shows groups: <code>asha@example.com | user: asha | domain: example</code>. <code>sub</code> hides digits: <code>Order ## shipped on ####</code>. <code>split</code> gives <code>['a', 'b', 'c', 'd']</code>. Zip-code checks print <code>True False</code>, and the compiled pattern finds capitalised words <code>['Alice', 'Bob', 'Paris']</code>.</p>`
        }
      ]
    },
    {
      title: "Creating Packages and __init__.py",
      theory: `<p>A <strong>package</strong> is a folder of modules, letting you organize larger projects. Traditionally the folder contains a file named <code>__init__.py</code> which marks it as a package; it runs when the package is imported and can be empty, or can expose a friendly API (for example <code>from .maths import add</code>).</p>
<pre>myapp/
    main.py
    shop/
        __init__.py
        prices.py
        tax.py</pre>
<ul>
<li><code>import shop.prices</code> then <code>shop.prices.total()</code></li>
<li><code>from shop import prices</code></li>
<li><code>from shop.tax import add_tax</code></li>
<li>Inside a package use relative imports: <code>from . import prices</code>, <code>from .tax import add_tax</code>.</li>
<li><code>__all__ = ["prices", "tax"]</code> in <code>__init__.py</code> controls what <code>from shop import *</code> imports.</li>
</ul>
<p>Packages can be nested (sub-packages). Python 3.3+ also allows "namespace packages" without <code>__init__.py</code>, but including it is best practice.</p><h4>Anatomy of a package</h4>
<p>A package is a folder of modules. The folder name is the package name, and <code>__init__.py</code> marks it as a regular package and runs when the package is first imported. Typical layout:</p>
<pre>shop/
    __init__.py      # runs on "import shop"; can re-export names
    models.py        # shop.models
    pricing.py       # shop.pricing
    tools/           # sub-package
        __init__.py
        report.py    # shop.tools.report</pre>
<ul>
<li>Use <code>__init__.py</code> to expose a friendly API: <code>from .models import Item</code> lets users write <code>from shop import Item</code>.</li>
<li>It may be empty. Keep it light: heavy work there slows every import of the package.</li>
<li>Importing <code>shop.pricing</code> imports <code>shop</code> first, so <code>shop/__init__.py</code> always runs before the submodule.</li>
<li>Name packages in lowercase, short, without dashes (a dash cannot be used in an <code>import</code> statement).</li>
<li>Always run code from the folder <em>above</em> the package so the package is found on <code>sys.path</code>.</li>
</ul>`,
      examples: [
        {
          title: "Build and import a package from code",
          code: String.raw`import os, importlib

os.makedirs("shop", exist_ok=True)

with open("shop/prices.py", "w") as f:
    f.write("def total(items):\n    return sum(items)\n")

with open("shop/tax.py", "w") as f:
    f.write("def add_tax(amount, rate=0.18):\n    return round(amount * (1 + rate), 2)\n")

with open("shop/__init__.py", "w") as f:
    f.write('print("shop package loaded")\n'
            'from .prices import total\n'
            'from .tax import add_tax\n'
            '__all__ = ["total", "add_tax"]\n')

importlib.invalidate_caches()

import shop
print(shop.total([100, 250, 50]))
print(shop.add_tax(400))

from shop import tax, prices
print(tax.add_tax(100, rate=0.05))
import shop.prices as sp
print(sp.total([1, 2, 3]))
print(sorted(os.listdir("shop"))[:3])`,
          explanation: `<p>We write a package folder with two modules and an <code>__init__.py</code>. Importing it prints "shop package loaded" once, and thanks to the imports in <code>__init__.py</code> we can call <code>shop.total</code> (400) and <code>shop.add_tax</code> (472.0) directly. Submodules can also be imported individually: <code>105.0</code> and <code>6</code>.</p>`
        },
        {
          title: "Nested sub-packages and relative imports",
          code: String.raw`import os, importlib

os.makedirs("store/models", exist_ok=True)
open("store/__init__.py", "w").close()
open("store/models/__init__.py", "w").close()

with open("store/models/item.py", "w") as f:
    f.write("class Item:\n"
            "    def __init__(self, name, price):\n"
            "        self.name = name\n"
            "        self.price = price\n"
            "    def __repr__(self):\n"
            "        return f'Item({self.name!r}, {self.price})'\n")

with open("store/cart.py", "w") as f:
    f.write("from .models.item import Item\n\n"
            "def make_cart():\n"
            "    return [Item('pen', 2), Item('book', 10)]\n")
importlib.invalidate_caches()

from store.cart import make_cart
print(make_cart())

import store.models.item
print(store.models.item.__name__)

try:
    import store.missing
except ModuleNotFoundError as e:
    print("Error:", e)`,
          explanation: `<p>The package <code>store</code> contains a sub-package <code>models</code>. Inside <code>cart.py</code> the relative import <code>from .models.item import Item</code> finds the sibling sub-package. Output: <code>[Item('pen', 2), Item('book', 10)]</code>, then <code>store.models.item</code>. A wrong name raises <code>ModuleNotFoundError: No module named 'store.missing'</code>.</p>`
        }
      ]
    },
    {
      title: "Absolute vs Relative Imports, __all__ and Namespace Packages",
      theory: `<p>Inside a package, one module can import another in two ways:</p>
<table>
<tr><th>Style</th><th>Example (inside <code>shop/pricing.py</code>)</th><th>Notes</th></tr>
<tr><td>Absolute</td><td><code>from shop.models import Item</code></td><td>full path from the top-level package; clear and recommended</td></tr>
<tr><td>Relative</td><td><code>from .models import Item</code></td><td><code>.</code> = this package, <code>..</code> = parent package; survives renaming the package</td></tr>
</table>
<ul>
<li>Relative imports work <strong>only inside packages</strong>. Running such a file directly as a script fails with <em>"attempted relative import with no known parent package"</em>. Run it as <code>python -m shop.pricing</code> instead.</li>
<li>Avoid circular imports (A imports B and B imports A). Move shared code into a third module or import inside the function that needs it.</li>
</ul>
<h4><code>__all__</code></h4>
<p>A list of strings named <code>__all__</code> in a module or <code>__init__.py</code> defines the public names that <code>from module import *</code> exposes. Without it, star-import takes every name that does not start with an underscore. <code>__all__</code> does not stop you from importing other names explicitly; it only controls the star-import and documents the public API. A leading underscore (<code>_helper</code>) marks a name as internal by convention.</p>
<h4>Namespace packages</h4>
<p>A folder <strong>without</strong> <code>__init__.py</code> can still be imported (Python 3.3+). It is a <em>namespace package</em>: it has no code of its own and can even be spread across several folders. Use regular packages (with <code>__init__.py</code>) for your own projects; namespace packages are mainly for large plug-in ecosystems.</p>`,
      examples: [
        {
          title: "A package with relative imports and __all__",
          code: String.raw`import os, sys, importlib

sys.dont_write_bytecode = True
sys.path.insert(0, os.getcwd())
for m in ("shop", "shop.models", "shop.pricing"):
    sys.modules.pop(m, None)

files = {
    "shop/__init__.py": "from .models import Item\nfrom .pricing import total\n__all__ = ['Item', 'total']\n",
    "shop/models.py": "class Item:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n",
    "shop/pricing.py": "from .models import Item\n\ndef total(items, tax=0.1):\n    return round(sum(i.price for i in items) * (1 + tax), 2)\n\ndef _secret():\n    return 'hidden'\n",
}
os.makedirs("shop", exist_ok=True)
for path, text in files.items():
    with open(path, "w") as f:
        f.write(text)

importlib.invalidate_caches()
import shop
from shop import *

print(total([Item("pen", 2), Item("book", 10)]))
print(shop.__all__)
print(shop.pricing.__name__)`,
          explanation: `<p>The example writes a three-file package and imports it. <code>__init__.py</code> re-exports <code>Item</code> and <code>total</code>, so <code>from shop import *</code> gives exactly those two names. Output: <code>13.2</code> (12 plus 10% tax), <code>['Item', 'total']</code> and <code>shop.pricing</code> (the submodule's full dotted name).</p>`
        },
        {
          title: "__all__ controls star-imports",
          code: String.raw`import os, sys, importlib

sys.dont_write_bytecode = True
sys.path.insert(0, os.getcwd())
sys.modules.pop("tools2", None)

with open("tools2.py", "w") as f:
    f.write('__all__ = ["public"]\n\ndef public():\n    return "public"\n\ndef other():\n    return "other"\n')

importlib.invalidate_caches()
from tools2 import *

print(public())
try:
    print(other())
except NameError as e:
    print("NameError:", e)

import tools2
print(tools2.other())       # still reachable explicitly`,
          explanation: `<p>Output: <code>public</code>, then <code>NameError: name 'other' is not defined</code> because <code>other</code> is not listed in <code>__all__</code> and star-import skips it. Importing the module normally still reaches the function, so the last line prints <code>other</code>.</p>`
        },
        {
          title: "Namespace package (no __init__.py)",
          code: String.raw`import os, sys, importlib

sys.dont_write_bytecode = True
sys.path.insert(0, os.getcwd())
os.makedirs("nspkg", exist_ok=True)
with open("nspkg/a.py", "w") as f:
    f.write("X = 1\n")

importlib.invalidate_caches()
import nspkg.a
print(nspkg.a.X)
print(nspkg.__file__)
print(os.path.exists("nspkg/__init__.py"))`,
          explanation: `<p>The folder <code>nspkg</code> has no <code>__init__.py</code>, yet <code>import nspkg.a</code> works. Output: <code>1</code>, <code>None</code> (namespace packages have no file of their own) and <code>False</code>.</p>`
        }
      ]
    },
    {
      title: "The Python Standard Library",
      theory: `<p>"Batteries included": Python's <strong>standard library</strong> is a large collection of modules installed with Python. Some useful ones beyond those above:</p>
<table>
<tr><th>Module</th><th>Use</th></tr>
<tr><td><code>statistics</code></td><td>mean, median, mode, stdev</td></tr>
<tr><td><code>itertools</code></td><td>combinations, permutations, product, chain</td></tr>
<tr><td><code>functools</code></td><td>reduce, lru_cache, partial</td></tr>
<tr><td><code>json</code>, <code>csv</code>, <code>pickle</code></td><td>data formats and files</td></tr>
<tr><td><code>pathlib</code></td><td>object-oriented file paths</td></tr>
<tr><td><code>string</code>, <code>textwrap</code></td><td>text helpers</td></tr>
<tr><td><code>decimal</code>, <code>fractions</code></td><td>exact arithmetic</td></tr>
<tr><td><code>logging</code>, <code>unittest</code></td><td>logs and tests</td></tr>
<tr><td><code>urllib</code>, <code>http</code>, <code>socket</code></td><td>networking</td></tr>
<tr><td><code>sqlite3</code></td><td>small embedded database</td></tr>
<tr><td><code>argparse</code></td><td>command-line options</td></tr>
</table>
<p>Browse the full list at docs.python.org/3/library. In the interpreter you can explore any module with <code>help(module)</code> and <code>dir(module)</code>. Always check the standard library before installing something external.</p><h4>"Batteries included"</h4>
<p>Python's standard library ships with the interpreter, so no installation is needed. Learning what exists saves you from re-inventing it. A short map:</p>
<table>
<tr><th>Area</th><th>Modules</th></tr>
<tr><td>Text &amp; data</td><td><code>string, re, json, csv, textwrap</code></td></tr>
<tr><td>Numbers</td><td><code>math, random, statistics, decimal, fractions</code></td></tr>
<tr><td>Files &amp; OS</td><td><code>os, pathlib, shutil, glob, tempfile</code></td></tr>
<tr><td>Dates &amp; time</td><td><code>datetime, time, calendar, zoneinfo</code></td></tr>
<tr><td>Data structures &amp; tools</td><td><code>collections, itertools, functools, heapq, bisect, dataclasses, typing</code></td></tr>
<tr><td>Program support</td><td><code>logging, argparse, unittest, subprocess, sys</code></td></tr>
<tr><td>Internet</td><td><code>urllib, http, socket, email</code> (not usable in the browser)</td></tr>
</table>
<p>Use <code>help(module)</code>, <code>dir(module)</code> and the official docs at docs.python.org to explore. Prefer the standard library when it does the job: it is stable, documented and always available.</p>`,
      examples: [
        {
          title: "A tour of the standard library",
          code: String.raw`import statistics, itertools, functools, string, textwrap
from fractions import Fraction
from decimal import Decimal
from pathlib import Path

data = [2, 4, 4, 4, 5, 5, 7, 9]
print(statistics.mean(data), statistics.median(data), statistics.mode(data), statistics.pstdev(data))

print(list(itertools.combinations("ABC", 2)))
print(len(list(itertools.permutations([1, 2, 3]))))

print(functools.reduce(lambda a, b: a * b, [1, 2, 3, 4]))

@functools.lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(50))

print(Fraction(1, 3) + Fraction(1, 6), Decimal("0.1") + Decimal("0.2"))
print(string.ascii_lowercase[:5], textwrap.shorten("Python has batteries included", width=20))

p = Path("note.txt")
p.write_text("via pathlib")
print(p.read_text(), p.suffix, p.exists())
p.unlink()`,
          explanation: `<p>Statistics give <code>5 4.5 4 2.0</code>. Combinations of "ABC" taken two at a time: <code>[('A','B'), ('A','C'), ('B','C')]</code>; there are 6 permutations of three items. The product reduces to 24, memoised Fibonacci(50) is 12586269025, Fraction gives <code>1/2</code> and Decimal gives exact <code>0.3</code>. <code>pathlib</code> writes, reads and removes a file.</p>`
        },
        {
          title: "sqlite3 and argparse",
          code: String.raw`import sqlite3, argparse

con = sqlite3.connect(":memory:")        # database that lives only in memory
con.execute("CREATE TABLE scores (name TEXT, score INTEGER)")
con.executemany("INSERT INTO scores VALUES (?, ?)", [("Asha", 90), ("Ben", 75), ("Cara", 82)])
for row in con.execute("SELECT name, score FROM scores ORDER BY score DESC"):
    print(row)
con.close()

parser = argparse.ArgumentParser(description="Greeter")
parser.add_argument("name")
parser.add_argument("--times", type=int, default=1)
args = parser.parse_args(["Asha", "--times", "2"])   # normally read from the command line
print(" ".join([args.name] * args.times))`,
          explanation: `<p><code>sqlite3</code> gives a full SQL database with no setup; rows come back as tuples: <code>('Asha', 90)</code>, <code>('Cara', 82)</code>, <code>('Ben', 75)</code>. <code>argparse</code> builds command-line interfaces; here we pass a list manually so it can run in the browser. Output: <code>Asha Asha</code>.</p>`
        }
      ]
    },
    {
      title: "More Standard Library: itertools, functools, statistics, decimal, dataclasses",
      theory: `<p>A few standard modules are worth knowing early because they replace many lines of hand-written code.</p>
<table>
<tr><th>Module</th><th>Highlights</th></tr>
<tr><td><code>itertools</code></td><td><code>chain, product, permutations, combinations, groupby, islice, count, cycle</code> &ndash; lazy iterator tools</td></tr>
<tr><td><code>functools</code></td><td><code>reduce, partial, lru_cache</code> (memoization), <code>wraps</code> for decorators</td></tr>
<tr><td><code>statistics</code></td><td><code>mean, median, mode, stdev, pstdev</code></td></tr>
<tr><td><code>decimal</code> / <code>fractions</code></td><td>exact decimal arithmetic (money) / exact rational numbers</td></tr>
<tr><td><code>dataclasses</code></td><td><code>@dataclass</code> generates <code>__init__</code>, <code>__repr__</code>, <code>__eq__</code> from annotated fields</td></tr>
<tr><td><code>typing</code></td><td><code>Optional, Union, Any</code>; hints such as <code>list[int]</code> for readers and tools &ndash; Python does not enforce them</td></tr>
</table>
<ul>
<li><code>itertools.groupby</code> only groups <em>neighbouring</em> equal items, so sort first if you want one group per key.</li>
<li>Floats cannot represent <code>0.1</code> exactly; use <code>Decimal("0.1")</code> (from a string!) when cents matter.</li>
<li>In a dataclass use <code>field(default_factory=list)</code> for a mutable default; a plain <code>= []</code> is rejected because it would be shared.</li>
<li>Type hints never change runtime behaviour: <code>x: int = "a"</code> runs fine. Tools like mypy or your editor check them.</li>
</ul>`,
      examples: [
        {
          title: "itertools and functools in action",
          code: String.raw`import itertools, functools

print(list(itertools.chain([1, 2], [3])))
print(list(itertools.combinations("ABC", 2)))
print(list(itertools.permutations([1, 2, 3], 2))[:3])
print(list(itertools.product("ab", [0, 1])))

for key, group in itertools.groupby("aabbbc"):
    print(key, len(list(group)))

print(functools.reduce(lambda a, b: a * b, range(1, 6)))

@functools.lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))
power_of_two = functools.partial(pow, 2)
print(power_of_two(10))`,
          explanation: `<p>Output, line by line: <code>[1, 2, 3]</code>; <code>[('A', 'B'), ('A', 'C'), ('B', 'C')]</code>; the first three ordered pairs <code>[(1, 2), (1, 3), (2, 1)]</code>; the combinations <code>[('a', 0), ('a', 1), ('b', 0), ('b', 1)]</code>; the groups <code>a 2</code>, <code>b 3</code>, <code>c 1</code>; the factorial <code>120</code>; the cached Fibonacci <code>12586269025</code> (instant thanks to <code>lru_cache</code>); and <code>1024</code> since <code>partial(pow, 2)(10)</code> is <code>pow(2, 10)</code>.</p>`
        },
        {
          title: "statistics, Decimal and Fraction",
          code: String.raw`import statistics as st
from decimal import Decimal
from fractions import Fraction

data = [2, 4, 4, 4, 5, 5, 7, 9]
print(st.mean(data), st.median(data), st.mode(data))
print(round(st.pstdev(data), 2))

print(0.1 + 0.2)
print(Decimal("0.1") + Decimal("0.2"))
print(Fraction(1, 3) + Fraction(1, 6))`,
          explanation: `<p>Output: <code>5 4.5 4</code> (mean, median of the two middle values 4 and 5, most common value), <code>2.0</code> for the population standard deviation, then the classic float surprise <code>0.30000000000000004</code> versus the exact <code>0.3</code> from <code>Decimal</code>, and finally <code>1/2</code> from <code>Fraction</code>.</p>`
        },
        {
          title: "A dataclass with typing",
          code: String.raw`from dataclasses import dataclass, field
from typing import Optional

@dataclass
class Student:
    name: str
    marks: list[int] = field(default_factory=list)
    grade: Optional[str] = None

    def average(self):
        return sum(self.marks) / len(self.marks) if self.marks else 0.0

s = Student("Asha", [80, 90])
print(s)
print(s.average())
print(s == Student("Asha", [80, 90]))
print(Student("Ravi"))`,
          explanation: `<p>The decorator writes <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> for us. Output: <code>Student(name='Asha', marks=[80, 90], grade=None)</code>, <code>85.0</code>, <code>True</code> (dataclasses compare by field values) and <code>Student(name='Ravi', marks=[], grade=None)</code>, where each student gets its own fresh empty list.</p>`
        }
      ]
    },
    {
      title: "Logging, argparse and subprocess",
      theory: `<p><strong>logging</strong> is the professional replacement for <code>print</code> debugging. Messages have a <em>level</em> (<code>DEBUG &lt; INFO &lt; WARNING &lt; ERROR &lt; CRITICAL</code>); the configured level hides the less important ones, and a format adds time, level and logger name. Use one logger per module: <code>log = logging.getLogger(__name__)</code>.</p>
<p><strong>argparse</strong> turns command-line text into Python values. You declare positional arguments, options (<code>--times 3</code>), flags (<code>--verbose</code>) and types; argparse validates input, builds <code>--help</code> and shows clear errors. Normally it reads <code>sys.argv</code>, but <code>parser.parse_args([...])</code> accepts a list, which is handy for tests and for this browser.</p>
<p><strong>subprocess</strong> runs other programs from Python (not available in the browser, so shown as a snippet only):</p>
<pre>import subprocess
result = subprocess.run(["git", "--version"], capture_output=True, text=True)
print(result.returncode)   # 0 means success
print(result.stdout)</pre>
<ul>
<li>Pass the command as a <strong>list</strong>; avoid <code>shell=True</code> with user input (command injection risk).</li>
<li>Use <code>check=True</code> to raise <code>CalledProcessError</code> on failure.</li>
<li>For logging, call <code>basicConfig</code> once at program start, not inside libraries.</li>
</ul>`,
      examples: [
        {
          title: "logging levels and format",
          code: String.raw`import logging, sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO,
                    format="%(levelname)s:%(name)s:%(message)s", force=True)
log = logging.getLogger("app")

log.debug("hidden: below INFO")
log.info("started")
log.warning("disk low")
log.error("failed with code %d", 3)`,
          explanation: `<p>The level is INFO, so the debug message is dropped. Output: <code>INFO:app:started</code>, <code>WARNING:app:disk low</code> and <code>ERROR:app:failed with code 3</code>. Passing values as arguments (<code>%d</code>) instead of building the string yourself is the recommended style.</p>`
        },
        {
          title: "argparse with a list of arguments",
          code: String.raw`import argparse

parser = argparse.ArgumentParser(description="Greeter")
parser.add_argument("name")
parser.add_argument("--times", type=int, default=1)
parser.add_argument("--shout", action="store_true")

args = parser.parse_args(["Asha", "--times", "2", "--shout"])
for _ in range(args.times):
    msg = f"Hello, {args.name}!"
    print(msg.upper() if args.shout else msg)
print(vars(args))`,
          explanation: `<p>Output: <code>HELLO, ASHA!</code> twice, then <code>{'name': 'Asha', 'times': 2, 'shout': True}</code>. On a real command line you would type <code>python greet.py Asha --times 2 --shout</code> and omit the list.</p>`
        }
      ]
    },
    {
      title: "Installing External Libraries with pip",
      theory: `<p>Beyond the standard library there are hundreds of thousands of third-party packages on the <strong>Python Package Index (PyPI)</strong>, e.g. <code>requests</code>, <code>numpy</code>, <code>pandas</code>, <code>flask</code>, <code>matplotlib</code>. <strong>pip</strong> is Python's package installer. You run it in a terminal (not inside Python code). These commands are shown for reference and are not runnable in the browser:</p>
<pre>pip install requests            # install the latest version
pip install requests==2.31.0    # a specific version
pip install "requests&gt;=2.28"    # minimum version
pip install --upgrade requests  # upgrade
pip uninstall requests          # remove
pip list                        # show installed packages
pip show requests               # details about one package
pip freeze                      # installed packages with versions
python -m pip install requests  # safest form: uses the matching Python</pre>
<p>After installing, import it like any module: <code>import requests</code>. If you see <code>ModuleNotFoundError</code>, the package isn't installed in the Python you are running. (In this browser environment, only packages bundled with the runtime are available.)</p><h4>Where packages come from</h4>
<p><strong>PyPI</strong> (the Python Package Index) hosts hundreds of thousands of third-party packages. <code>pip</code> downloads a package and its dependencies and installs them into the <em>current environment</em>. Run these in a terminal (not in the browser):</p>
<pre>pip install requests            # install the latest version
pip install requests==2.31.0    # an exact version
pip install "requests&gt;=2.30"    # a version range
pip install --upgrade requests  # upgrade
pip uninstall requests          # remove
pip list                        # everything installed
pip show requests               # details: version, location, dependencies
pip freeze                      # installed packages as name==version lines
python -m pip install requests  # safest: uses the pip of THIS python</pre>
<ul>
<li>Use <code>python -m pip</code> (Windows: <code>py -m pip</code>) so packages go to the same Python that runs your code.</li>
<li>Installing globally can break other projects &ndash; use a virtual environment (next topic).</li>
<li>Only install packages you trust; check the name carefully (typo-squatting is a real attack).</li>
<li>A module can have a different import name than its pip name (<code>pip install pillow</code>, then <code>import PIL</code>).</li>
</ul>`,
      examples: [
        {
          title: "Handling a missing library gracefully",
          code: String.raw`import importlib.util

def is_installed(name):
    return importlib.util.find_spec(name) is not None

for pkg in ["math", "json", "some_unknown_package_xyz"]:
    print(pkg, "installed:", is_installed(pkg))

try:
    import some_unknown_package_xyz
except ModuleNotFoundError as e:
    print("Error:", e)
    print("Fix: run  pip install some_unknown_package_xyz  in your terminal")`,
          explanation: `<p><code>math</code> and <code>json</code> are found (<code>True</code>); the made-up package is not (<code>False</code>). Importing it raises <code>ModuleNotFoundError: No module named 'some_unknown_package_xyz'</code>, which we catch and use to display the pip instruction.</p>`
        },
        {
          title: "Optional dependencies with a fallback",
          code: String.raw`from importlib.metadata import version, PackageNotFoundError

try:
    print(version("definitely-not-installed-pkg"))
except PackageNotFoundError:
    print("Package not installed: pip install definitely-not-installed-pkg")

try:
    import numpy as np
    print("numpy is available, using it")
    average = float(np.mean([1, 2, 3, 4]))
except ImportError:
    print("numpy missing, using plain Python")
    average = sum([1, 2, 3, 4]) / 4
print("Average:", average)`,
          explanation: `<p>Many programs work with or without an optional library. The first block shows <code>importlib.metadata.version</code> raising <code>PackageNotFoundError</code> for an unknown package. The second uses numpy if installed and otherwise falls back to plain Python; either way it prints <code>Average: 2.5</code> (the line before depends on your environment).</p>`
        },
        {
          title: "Common mistake: comparing version strings",
          code: String.raw`def parse(v):
    return tuple(int(part) for part in v.split("."))

print("10.0.0" > "9.0.0")               # compares text, character by character
print(parse("10.0.0") > parse("9.0.0")) # compares numbers
print(parse("2.31.0") >= parse("2.28.0"))`,
          explanation: `<p>Version numbers compared as strings give a wrong answer: <code>"1"</code> sorts before <code>"9"</code>, so the first line prints <code>False</code>. Converting to tuples of integers compares properly, printing <code>True</code> and <code>True</code>. Tools like pip use this idea (via the <code>packaging</code> library) when resolving versions.</p>`
        }
      ]
    },
    {
      title: "Virtual Environments (venv) and requirements.txt",
      theory: `<p>Different projects may need different versions of the same library. A <strong>virtual environment</strong> is an isolated folder holding its own Python and its own installed packages, so projects don't conflict and your system Python stays clean. Python includes the <code>venv</code> module. Commands (terminal, not runnable here):</p>
<pre># create an environment named .venv
python -m venv .venv

# activate it
.venv\\Scripts\\activate          # Windows (cmd / PowerShell)
source .venv/bin/activate       # macOS / Linux

# the prompt now shows (.venv); install packages inside it
pip install requests numpy

# leave the environment
deactivate</pre>
<p><strong>requirements.txt</strong> lists a project's dependencies so others (or you, later) can recreate the same setup:</p>
<pre># save current packages
pip freeze &gt; requirements.txt

# install everything listed
pip install -r requirements.txt</pre>
<p>Example file contents:</p>
<pre>requests==2.31.0
numpy&gt;=1.26
pandas</pre>
<p>Good practice: one venv per project, never commit the <code>.venv</code> folder to version control, but do commit <code>requirements.txt</code>.</p><h4>Why isolate environments?</h4>
<p>Project A may need <code>django 3</code> while project B needs <code>django 5</code>. A <strong>virtual environment</strong> is a private folder holding its own Python executable link and its own installed packages, so projects cannot interfere.</p>
<table>
<tr><th>Step</th><th>Windows</th><th>macOS / Linux</th></tr>
<tr><td>Create</td><td><code>python -m venv .venv</code></td><td><code>python3 -m venv .venv</code></td></tr>
<tr><td>Activate</td><td><code>.venv&#92;Scripts&#92;activate</code></td><td><code>source .venv/bin/activate</code></td></tr>
<tr><td>Deactivate</td><td colspan="2"><code>deactivate</code></td></tr>
</table>
<ul>
<li>The prompt shows <code>(.venv)</code> while active; <code>pip install</code> then affects only that environment.</li>
<li>Never copy or commit the <code>.venv</code> folder; add it to <code>.gitignore</code> and recreate it from <code>requirements.txt</code>.</li>
<li>Pin versions for reproducible builds: <code>pip freeze &gt; requirements.txt</code>, restore with <code>pip install -r requirements.txt</code>.</li>
<li>Modern projects often declare dependencies in <code>pyproject.toml</code> instead (covered in the pip and libraries topic).</li>
</ul>`,
      examples: [
        {
          title: "Check whether you are inside a virtual environment",
          code: String.raw`import sys

in_venv = sys.prefix != sys.base_prefix
print("Running inside a virtual environment:", in_venv)
print("Python prefix is a string:", isinstance(sys.prefix, str))

# a requirements.txt is just a text file we can parse
requirements = """requests==2.31.0
numpy>=1.26
# a comment
pandas
"""
for line in requirements.splitlines():
    line = line.strip()
    if line and not line.startswith("#"):
        for sep in ("==", ">="):
            if sep in line:
                name, version = line.split(sep)
                print(f"{name} (needs {sep} {version})")
                break
        else:
            print(f"{line} (any version)")`,
          explanation: `<p><code>sys.prefix</code> differs from <code>sys.base_prefix</code> only inside a venv, so the first line prints <code>False</code> here. Then we parse a sample requirements file, skipping comments: <code>requests (needs == 2.31.0)</code>, <code>numpy (needs &gt;= 1.26)</code>, <code>pandas (any version)</code>.</p>`
        },
        {
          title: "Write and parse a requirements.txt",
          code: String.raw`import re

text = "requests==2.31.0\nnumpy>=1.26\n# plotting later\npandas\n"
with open("requirements.txt", "w") as f:
    f.write(text)

deps = {}
with open("requirements.txt") as f:
    for line in f:
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        m = re.match(r"([A-Za-z0-9_.-]+)\s*(==|>=|<=|~=|>|<)?\s*(.*)", line)
        deps[m.group(1)] = (m.group(2) or "any", m.group(3) or "-")
print(deps)
print(sorted(deps))`,
          explanation: `<p>A requirements file is plain text, one package per line. The regular expression splits name, operator and version. Output: <code>{'requests': ('==', '2.31.0'), 'numpy': ('&gt;=', '1.26'), 'pandas': ('any', '-')}</code> and the sorted names <code>['numpy', 'pandas', 'requests']</code>.</p>`
        }
      ]
    },
    {
      title: "pip Extras, pyproject.toml and Popular Third-Party Libraries",
      theory: `<p>Beyond the basics, a few more commands and files are used daily:</p>
<pre>pip install -r requirements.txt   # install a pinned list
pip install -e .                  # editable install of your own project
pip list --outdated               # what could be upgraded
pip check                         # find broken dependencies</pre>
<h4>Declaring dependencies</h4>
<table>
<tr><th>File</th><th>Role</th></tr>
<tr><td><code>requirements.txt</code></td><td>flat list of pinned packages, simple and universal (apps, deployments)</td></tr>
<tr><td><code>pyproject.toml</code></td><td>modern standard: project name, version, Python version and dependencies in one file (libraries you publish)</td></tr>
</table>
<pre>[project]
name = "my-app"
version = "0.1.0"
requires-python = "&gt;=3.10"
dependencies = ["requests&gt;=2.30", "rich"]</pre>
<h4>Popular libraries to know</h4>
<table>
<tr><th>Library</th><th>Use</th></tr>
<tr><td><code>requests</code></td><td>friendly HTTP calls to web APIs</td></tr>
<tr><td><code>numpy</code></td><td>fast numeric arrays and maths</td></tr>
<tr><td><code>pandas</code></td><td>tables of data (DataFrames), CSV/Excel analysis</td></tr>
<tr><td><code>matplotlib</code></td><td>charts and plots</td></tr>
<tr><td><code>flask</code> / <code>fastapi</code> / <code>django</code></td><td>web apps and APIs</td></tr>
<tr><td><code>pytest</code></td><td>simple, powerful testing</td></tr>
<tr><td><code>sqlalchemy</code></td><td>database toolkit and ORM</td></tr>
</table>
<p>Third-party code may be missing on another machine, so write optional imports defensively and list every dependency in your requirements file.</p>`,
      examples: [
        {
          title: "Optional import with a fallback",
          code: String.raw`import importlib

def optional(name):
    try:
        return importlib.import_module(name)
    except ImportError:
        return None

print(optional("json") is not None)
print(optional("no_such_lib_xyz"))

try:
    import no_such_fast_json as json
except ImportError:
    import json
print(json.__name__)`,
          explanation: `<p>Output: <code>True</code> (json exists), <code>None</code> (the helper turns a missing library into <code>None</code> instead of crashing) and <code>json</code>: the fast library is not installed, so the <code>except ImportError</code> branch imports the standard module under the same name. This try/except-import pattern is how programs use optional dependencies.</p>`
        },
        {
          title: "Checking the Python version",
          code: String.raw`import sys

print(sys.version_info >= (3, 8))
major, minor = sys.version_info[:2]
print(major)
if (major, minor) < (3, 8):
    raise SystemExit("Python 3.8 or newer is required")
print("version check passed")`,
          explanation: `<p>Libraries declare the Python versions they support (<code>requires-python</code>); you can check yourself with the <code>sys.version_info</code> tuple. Output: <code>True</code>, <code>3</code>, then <code>version check passed</code>.</p>`
        }
      ]
    },
    {
      title: "if __name__ == \"__main__\"",
      theory: `<p>Every module has a built-in variable <code>__name__</code>. When a file is <strong>run directly</strong> (<code>python myfile.py</code>), Python sets <code>__name__</code> to <code>"__main__"</code>. When the file is <strong>imported</strong>, <code>__name__</code> is the module's name (e.g. <code>"myfile"</code>).</p>
<p>So this idiom runs code only when the file is executed as a script, not when imported:</p>
<pre>def main():
    print("running as a program")

if __name__ == "__main__":
    main()</pre>
<p>It lets one file act as both a reusable module and a standalone program, and is the standard place for tests or demo code. Without it, importing the module would run all your top-level prints/input.</p><h4>How <code>__name__</code> gets its value</h4>
<table>
<tr><th>How the file is used</th><th>Value of <code>__name__</code></th></tr>
<tr><td>run directly: <code>python tool.py</code></td><td><code>"__main__"</code></td></tr>
<tr><td>imported: <code>import tool</code></td><td><code>"tool"</code> (the module name)</td></tr>
</table>
<p>So the guard <code>if __name__ == "__main__":</code> means "only run this part when the file is the program, not when someone imports it". This lets one file be both a reusable library and a runnable script, and makes your functions easy to test.</p>
<ul>
<li>Put logic in functions, and keep the guard tiny: <code>if __name__ == "__main__": main()</code>.</li>
<li>Without the guard, importing the module would run your demo code, ask for input or start a long job.</li>
<li>A package can be run with <code>python -m package</code> if it has a <code>__main__.py</code> file.</li>
</ul>`,
      examples: [
        {
          title: "Same file as module and as script",
          code: String.raw`import importlib, runpy

source = '''
def add(a, b):
    return a + b

print("top-level: __name__ is", __name__)

if __name__ == "__main__":
    print("Running as a script, 2 + 3 =", add(2, 3))
'''
with open("calc.py", "w") as f:
    f.write(source)
importlib.invalidate_caches()

print("--- importing calc ---")
import calc
print(calc.add(10, 5))

print("--- running calc as a script ---")
runpy.run_path("calc.py", run_name="__main__")

print("This file's own __name__:", __name__)`,
          explanation: `<p>On import, calc prints <code>top-level: __name__ is calc</code> and the guarded block does <strong>not</strong> run; then <code>15</code> is printed. Running it with <code>run_name="__main__"</code> (what <code>python calc.py</code> does) prints <code>top-level: __name__ is __main__</code> and then <code>Running as a script, 2 + 3 = 5</code>. The final line shows the current file's name is <code>__main__</code>.</p>`
        },
        {
          title: "A main() function with command-line arguments",
          code: String.raw`import runpy, sys

source = '''
import sys

def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    if not argv:
        print("Usage: tool NAME")
        return 1
    print("Hello,", argv[0])
    return 0

if __name__ == "__main__":
    sys.exit(main())
'''
with open("tool.py", "w") as f:
    f.write(source)

for args in (["tool.py", "Asha"], ["tool.py"]):
    sys.argv = args                      # what the terminal would pass
    try:
        runpy.run_path("tool.py", run_name="__main__")
    except SystemExit as e:
        print("exit code:", e.code)`,
          explanation: `<p>This is the standard layout of a command-line script: logic in <code>main()</code>, started only under the <code>__main__</code> guard, with the return value used as the exit code. Output: <code>Hello, Asha</code> and <code>exit code: 0</code>, then <code>Usage: tool NAME</code> and <code>exit code: 1</code>. Because <code>main()</code> accepts <code>argv</code>, it can be tested without a terminal.</p>`
        }
      ]
    }
  ],
  exercises: [
    {
      title: "[math] Use the math module",
      problem: `<p>Using <code>math</code>, compute and print: the square root of 225, 5 factorial, the ceiling of 7.01, the floor of -2.5, and the area of a circle with radius 3 rounded to 2 decimals.</p>`,
      starter: String.raw`import math
# write your code here
`,
      hint: `<p>Functions: <code>math.sqrt</code>, <code>math.factorial</code>, <code>math.ceil</code>, <code>math.floor</code>, constant <code>math.pi</code>.</p>`,
      solution: String.raw`import math

print(math.sqrt(225))
print(math.factorial(5))
print(math.ceil(7.01))
print(math.floor(-2.5))
print(round(math.pi * 3 ** 2, 2))`
    },
    {
      title: "[Aliases] Import with alias",
      problem: `<p>Import <code>math</code> as <code>m</code>, and <code>randint</code> from <code>random</code> as <code>ri</code>. Print <code>m.hypot(3, 4)</code> and show that <code>ri(5, 5)</code> always returns 5.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p><code>import math as m</code> and <code>from random import randint as ri</code>.</p>`,
      solution: String.raw`import math as m
from random import randint as ri

print(m.hypot(3, 4))
print(ri(5, 5))`
    },
    {
      title: "[random] Random password",
      problem: `<p>Using <code>random</code> and <code>string</code>, generate a 10-character password from letters and digits. Seed the generator with 1 so the result is repeatable, and print the password's length and whether it has at least one letter.</p>`,
      starter: String.raw`import random, string
# write your code here
`,
      hint: `<p><code>chars = string.ascii_letters + string.digits</code>, then <code>"".join(random.choice(chars) for _ in range(10))</code>.</p>`,
      solution: String.raw`import random, string

random.seed(1)
chars = string.ascii_letters + string.digits
password = "".join(random.choice(chars) for _ in range(10))
print(password)
print("Length:", len(password))
print("Has letter:", any(c.isalpha() for c in password))`
    },
    {
      title: "[datetime] Days until a date",
      problem: `<p>Using <code>datetime</code>, compute the number of days between 2024-01-01 and 2024-12-25, print the weekday name of 2024-12-25, and print the date 100 days after 2024-01-01 formatted as <code>DD/MM/YYYY</code>.</p>`,
      starter: String.raw`from datetime import date, timedelta
# write your code here
`,
      hint: `<p>Subtract dates to get a timedelta (<code>.days</code>); use <code>strftime("%A")</code> and <code>strftime("%d/%m/%Y")</code>.</p>`,
      solution: String.raw`from datetime import date, timedelta

start = date(2024, 1, 1)
xmas = date(2024, 12, 25)
print("Days:", (xmas - start).days)
print(xmas.strftime("%A"))
print((start + timedelta(days=100)).strftime("%d/%m/%Y"))`
    },
    {
      title: "[sys.path] Fix the failing import",
      problem: `<p>The code creates <code>extras/shapes.py</code> and then tries <code>import shapes</code>, which fails with <code>ModuleNotFoundError</code>. Fix it so that <code>shapes.area(3, 4)</code> prints <code>12</code>. Do not move the file.</p>`,
      starter: String.raw`import os, sys

os.makedirs("extras", exist_ok=True)
with open("extras/shapes.py", "w") as f:
    f.write("def area(w, h):\n    return w * h\n")

# BUG: "extras" is not on the module search path
import shapes
print(shapes.area(3, 4))
`,
      hint: `<p>Add the absolute path of the folder to <code>sys.path</code> before importing, and call <code>importlib.invalidate_caches()</code>.</p>`,
      solution: String.raw`import os, sys, importlib

os.makedirs("extras", exist_ok=True)
with open("extras/shapes.py", "w") as f:
    f.write("def area(w, h):\n    return w * h\n")

sys.path.insert(0, os.path.abspath("extras"))
importlib.invalidate_caches()
import shapes
print(shapes.area(3, 4))
`
    },
    {
      title: "[Counter] Word frequency with Counter",
      problem: `<p>Using <code>collections.Counter</code>, count the words in "the cat and the hat and the bat" and print the three most common words with their counts.</p>`,
      starter: String.raw`from collections import Counter
# write your code here
`,
      hint: `<p><code>Counter(text.split()).most_common(3)</code></p>`,
      solution: String.raw`from collections import Counter

text = "the cat and the hat and the bat"
counts = Counter(text.split())
for word, n in counts.most_common(3):
    print(word, n)`
    },
    {
      title: "[re] Regex extraction",
      problem: `<p>From the text <code>"Order A123 costs 45 dollars, order B456 costs 120 dollars"</code> use <code>re</code> to extract all order codes (a letter followed by 3 digits) and all numbers followed by the word "dollars". Print both lists, and the sum of the amounts.</p>`,
      starter: String.raw`import re
text = "Order A123 costs 45 dollars, order B456 costs 120 dollars"
# write your code here
`,
      hint: `<p>Patterns: <code>r"[A-Z]\\d{3}"</code> and <code>r"(\\d+) dollars"</code> (findall returns the group).</p>`,
      solution: String.raw`import re

text = "Order A123 costs 45 dollars, order B456 costs 120 dollars"
codes = re.findall(r"[A-Z]\d{3}", text)
amounts = [int(a) for a in re.findall(r"(\d+) dollars", text)]
print(codes)
print(amounts)
print("Total:", sum(amounts))`
    },
    {
      title: "[Standard library] Scores and teams",
      problem: `<p>Given <code>scores = [70, 85, 85, 90, 100]</code> print the mean, median and mode using <code>statistics</code>. Then, for the names <code>["Ann", "Bob", "Cy", "Di"]</code>, use <code>itertools.combinations</code> to print how many different two-person teams exist and the first team.</p>`,
      starter: String.raw`import statistics
import itertools

scores = [70, 85, 85, 90, 100]
names = ["Ann", "Bob", "Cy", "Di"]
# your code here
`,
      hint: `<p><code>statistics.mean/median/mode</code>; <code>list(itertools.combinations(names, 2))</code> gives all pairs.</p>`,
      solution: String.raw`import statistics
import itertools

scores = [70, 85, 85, 90, 100]
names = ["Ann", "Bob", "Cy", "Di"]
print(statistics.mean(scores), statistics.median(scores), statistics.mode(scores))
teams = list(itertools.combinations(names, 2))
print(len(teams))
print(teams[0])
`
    },
    {
      title: "[Custom module] Your own module",
      problem: `<p>From your program, create a module file <code>temps.py</code> with functions <code>c_to_f(c)</code> and <code>f_to_c(f)</code> (use <code>open(...).write(...)</code>). Import it (remember <code>importlib.invalidate_caches()</code>) and print the conversions of 100 C to F and 212 F to C, plus 37 C to F rounded to 1 decimal.</p>`,
      starter: String.raw`import importlib
# write your code here
`,
      hint: `<p>Write the source as a triple-quoted string. Formulas: F = C * 9/5 + 32 and C = (F - 32) * 5/9.</p>`,
      solution: String.raw`import importlib

source = '''
def c_to_f(c):
    return c * 9 / 5 + 32

def f_to_c(f):
    return (f - 32) * 5 / 9
'''
with open("temps.py", "w") as f:
    f.write(source)
importlib.invalidate_caches()

import temps
print(temps.c_to_f(100))
print(temps.f_to_c(212))
print(round(temps.c_to_f(37), 1))`
    },
    {
      title: "[Packages] Build a package",
      problem: `<p>Create a package <code>geometry</code> with modules <code>area.py</code> (functions <code>rectangle(w, h)</code>, <code>circle(r)</code>) and <code>perimeter.py</code> (<code>rectangle(w, h)</code>), and an <code>__init__.py</code> that imports them as submodules. Import the package and print the rectangle area for 4x5, the rectangle perimeter for 4x5, and the circle area for radius 1 rounded to 3 decimals.</p>`,
      starter: String.raw`import os, importlib
# write your code here
`,
      hint: `<p>Use <code>os.makedirs("geometry", exist_ok=True)</code>, write three files, then <code>from geometry import area, perimeter</code>. In <code>__init__.py</code> write <code>from . import area, perimeter</code>.</p>`,
      solution: String.raw`import os, importlib

os.makedirs("geometry", exist_ok=True)
with open("geometry/area.py", "w") as f:
    f.write("import math\n"
            "def rectangle(w, h):\n    return w * h\n"
            "def circle(r):\n    return math.pi * r * r\n")
with open("geometry/perimeter.py", "w") as f:
    f.write("def rectangle(w, h):\n    return 2 * (w + h)\n")
with open("geometry/__init__.py", "w") as f:
    f.write("from . import area, perimeter\n")
importlib.invalidate_caches()

import geometry
print(geometry.area.rectangle(4, 5))
print(geometry.perimeter.rectangle(4, 5))
print(round(geometry.area.circle(1), 3))`
    },
    {
      title: "[Reload] Predict the output",
      problem: `<p>The code writes a module, imports it, rewrites it and imports again, then reloads. Predict what the three printed values are and put them in the list <code>expected</code> (as strings). Run the code to check.</p>`,
      starter: String.raw`import sys, os, importlib

sys.dont_write_bytecode = True
sys.modules.pop("cfgdemo", None)
sys.path.insert(0, os.getcwd())

def write(color):
    with open("cfgdemo.py", "w") as f:
        f.write(f'COLOR = "{color}"\n')

write("red")
importlib.invalidate_caches()
import cfgdemo
first = cfgdemo.COLOR
write("green")
import cfgdemo
second = cfgdemo.COLOR
importlib.reload(cfgdemo)
third = cfgdemo.COLOR

expected = []          # fill in three strings
print([first, second, third])
print(expected == [first, second, third])
`,
      hint: `<p>A second <code>import</code> returns the cached module without reading the file. Only <code>reload</code> runs the file again.</p>`,
      solution: String.raw`import sys, os, importlib

sys.dont_write_bytecode = True
sys.modules.pop("cfgdemo", None)
sys.path.insert(0, os.getcwd())

def write(color):
    with open("cfgdemo.py", "w") as f:
        f.write(f'COLOR = "{color}"\n')

write("red")
importlib.invalidate_caches()
import cfgdemo
first = cfgdemo.COLOR
write("green")
import cfgdemo
second = cfgdemo.COLOR
importlib.reload(cfgdemo)
third = cfgdemo.COLOR

expected = ["red", "red", "green"]
print([first, second, third])
print(expected == [first, second, third])
`
    },
    {
      title: "[__all__] Find the bug",
      problem: `<p>The module <code>utils3</code> is meant to export both <code>add</code> and <code>sub</code>, but after <code>from utils3 import *</code> calling <code>sub(5, 2)</code> raises <code>NameError</code>. Fix the module text so the program prints <code>7</code> and <code>3</code>.</p>`,
      starter: String.raw`import os, sys, importlib

sys.dont_write_bytecode = True
sys.modules.pop("utils3", None)
sys.path.insert(0, os.getcwd())

module_text = '''__all__ = ["add"]

def add(a, b):
    return a + b

def sub(a, b):
    return a - b
'''
with open("utils3.py", "w") as f:
    f.write(module_text)

importlib.invalidate_caches()
from utils3 import *
print(add(5, 2))
print(sub(5, 2))
`,
      hint: `<p>Names not listed in <code>__all__</code> are skipped by star-import. Add <code>"sub"</code> to the list.</p>`,
      solution: String.raw`import os, sys, importlib

sys.dont_write_bytecode = True
sys.modules.pop("utils3", None)
sys.path.insert(0, os.getcwd())

module_text = '''__all__ = ["add", "sub"]

def add(a, b):
    return a + b

def sub(a, b):
    return a - b
'''
with open("utils3.py", "w") as f:
    f.write(module_text)

importlib.invalidate_caches()
from utils3 import *
print(add(5, 2))
print(sub(5, 2))
`
    },
    {
      title: "[__main__] Script or module?",
      problem: `<p>Create a module <code>greeter.py</code> (from code) with a function <code>hello(name)</code> returning a greeting, and a <code>main()</code> that prints <code>hello("World")</code>. Guard the call to <code>main()</code> with <code>if __name__ == "__main__"</code>. Show that importing it prints nothing, while running it with <code>runpy.run_path("greeter.py", run_name="__main__")</code> prints the greeting.</p>`,
      starter: String.raw`import importlib, runpy
# write your code here
`,
      hint: `<p>Write the module with <code>open(...).write(...)</code>, then <code>import greeter</code> and <code>runpy.run_path(...)</code>.</p>`,
      solution: String.raw`import importlib, runpy

source = '''
def hello(name):
    return "Hello, " + name + "!"

def main():
    print(hello("World"))

if __name__ == "__main__":
    main()
'''
with open("greeter.py", "w") as f:
    f.write(source)
importlib.invalidate_caches()

import greeter
print("Imported: nothing printed above this line")
print(greeter.hello("Python"))
runpy.run_path("greeter.py", run_name="__main__")`
    },
    {
      title: "[Relative imports] Build a package",
      problem: `<p>Create a package <code>geometry</code> from code with three files: <code>consts.py</code> (<code>PI = 3.14159</code>), <code>shapes.py</code> (function <code>circle_area(r)</code> that uses <code>PI</code> through a <strong>relative import</strong>) and <code>__init__.py</code> (re-exports <code>circle_area</code>). Then use <code>from geometry import circle_area</code> and print the area of a circle with radius 2 rounded to 2 decimals.</p>`,
      starter: String.raw`import os, sys, importlib

sys.dont_write_bytecode = True
sys.path.insert(0, os.getcwd())
os.makedirs("geometry", exist_ok=True)

# write the three files here, then import and print
`,
      hint: `<p>In <code>shapes.py</code> write <code>from .consts import PI</code>; in <code>__init__.py</code> write <code>from .shapes import circle_area</code>. Call <code>importlib.invalidate_caches()</code> before importing.</p>`,
      solution: String.raw`import os, sys, importlib

sys.dont_write_bytecode = True
sys.path.insert(0, os.getcwd())
for m in ("geometry", "geometry.shapes", "geometry.consts"):
    sys.modules.pop(m, None)
os.makedirs("geometry", exist_ok=True)

files = {
    "geometry/consts.py": "PI = 3.14159\n",
    "geometry/shapes.py": "from .consts import PI\n\ndef circle_area(r):\n    return PI * r * r\n",
    "geometry/__init__.py": "from .shapes import circle_area\n",
}
for path, text in files.items():
    with open(path, "w") as f:
        f.write(text)

importlib.invalidate_caches()
from geometry import circle_area
print(round(circle_area(2), 2))
`
    },
    {
      title: "[Dataclass] Library of books",
      problem: `<p>Define a dataclass <code>Book</code> with <code>title: str</code>, <code>pages: int</code> and <code>tags: list[str]</code> (empty list by default), plus a method <code>is_long()</code> that is true for more than 300 pages. Create three books, print the titles of long books, and print the books sorted by pages (titles only).</p>`,
      starter: String.raw`from dataclasses import dataclass, field

# define Book, create three books, print results
`,
      hint: `<p>Use <code>field(default_factory=list)</code> for tags and <code>sorted(books, key=lambda b: b.pages)</code>.</p>`,
      solution: String.raw`from dataclasses import dataclass, field

@dataclass
class Book:
    title: str
    pages: int
    tags: list[str] = field(default_factory=list)

    def is_long(self):
        return self.pages > 300

books = [Book("Python 101", 250), Book("Algorithms", 700, ["cs"]), Book("Poems", 90)]
print([b.title for b in books if b.is_long()])
print([b.title for b in sorted(books, key=lambda b: b.pages)])
`
    },
    {
      title: "[Mini-project] Tiny command-line calculator",
      problem: `<p>Write a function <code>main(argv)</code> that uses <code>argparse</code> with a positional list of numbers (<code>nargs="+"</code>, <code>type=float</code>) and an option <code>--op</code> with choices <code>sum</code>, <code>avg</code>, <code>max</code> (default <code>sum</code>). It should log <code>INFO: op=... count=...</code> with <code>logging</code> (to stdout) and return the result. Guard the call with <code>if __name__ == "__main__":</code> and test it with <code>main(["3", "4", "5", "--op", "avg"])</code>.</p>`,
      starter: String.raw`import argparse, logging, sys

def main(argv):
    # your code here
    pass

if __name__ == "__main__":
    print(main(["3", "4", "5", "--op", "avg"]))
`,
      hint: `<p>Configure logging with <code>basicConfig(stream=sys.stdout, level=logging.INFO, format="%(levelname)s: %(message)s", force=True)</code>. Use a dict or if/elif to pick the operation.</p>`,
      solution: String.raw`import argparse, logging, sys

def main(argv):
    logging.basicConfig(stream=sys.stdout, level=logging.INFO,
                        format="%(levelname)s: %(message)s", force=True)
    parser = argparse.ArgumentParser(description="Tiny calculator")
    parser.add_argument("numbers", nargs="+", type=float)
    parser.add_argument("--op", choices=["sum", "avg", "max"], default="sum")
    args = parser.parse_args(argv)

    logging.info("op=%s count=%d", args.op, len(args.numbers))
    if args.op == "sum":
        return sum(args.numbers)
    if args.op == "avg":
        return sum(args.numbers) / len(args.numbers)
    return max(args.numbers)

if __name__ == "__main__":
    print(main(["3", "4", "5", "--op", "avg"]))
`
    }
  ]
});
