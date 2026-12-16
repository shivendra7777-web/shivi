registerChapter({
    id: 1,
    title: "Introduction to Python",
    topics: [
    {
    title: "What Python is, its history, and its features",
    theory: `<p>Python is a high-level, general-purpose language designed to make programs readable. A program is a sequence of instructions; Python lets learners express tasks without managing low-level machine details. Python is dynamically typed: values have types, and a name can later be rebound to a value of another type. It supports procedural, object-oriented, and functional styles.</p><p>Guido van Rossum began Python in the late 1980s; its first public release was in 1991. The name was inspired by Monty Python comedy. Python 2 and Python 3 coexisted during a long transition, but Python 2 reached end of life in 2020. New projects should use Python 3 for current language and security improvements.</p><table border="1" cellpadding="4"><tr><th>Feature</th><th>Benefit</th><th>Trade-off</th></tr><tr><td>Readable syntax</td><td>Approachable and concise programs</td><td>Indentation must be consistent</td></tr><tr><td>Dynamic typing</td><td>Fast experiments and flexible objects</td><td>Some mistakes appear at runtime</td></tr><tr><td>Large library ecosystem</td><td>Many common tasks have ready tools</td><td>Dependencies need management</td></tr><tr><td>Portability</td><td>Source often runs on multiple systems</td><td>Environment differences still matter</td></tr></table><p>Python is “interpreted” in the usual learner workflow: the interpreter executes a program and reports errors as it runs. CPython, the common implementation, compiles source to bytecode internally before its virtual machine executes it. That detail is normally automatic. Python can be slower for some CPU-heavy workloads than compiled languages, though native libraries accelerate many tasks. Choose a language for its ecosystem and constraints, and measure performance when it matters.</p>`,
    examples: [
    {
    title: "See the interpreter version",
    code: String.raw`import sys
print(sys.version_info.major, sys.version_info.minor)
print(sys.implementation.name)`,
    explanation: `The <code>sys</code> module reports facts about the running Python. The first line prints its major and minor version, such as <code>3 12</code>; the second prints the implementation name, usually <code>cpython</code>.`
  },
    {
    title: "A readable first statement",
    code: String.raw`message = "Python makes code readable"
print(message)`,
    explanation: `The assignment stores text in the name <code>message</code>. <code>print</code> displays that text, so the output is <code>Python makes code readable</code>.`
  }
  ]
  },
    {
    title: "Where Python is used and how it compares",
    theory: `<p>Python is used for web services, automation, data analysis, scientific computing, machine learning, testing, education, and command-line utilities. It is often used to connect systems or build prototypes quickly; a production system can combine Python with databases, JavaScript interfaces, and native libraries.</p><table border="1" cellpadding="4"><tr><th>Language</th><th>Often chosen for</th><th>Trade-off compared with Python</th></tr><tr><td>Python</td><td>Automation, data, rapid development</td><td>Some CPU-bound workloads run slower</td></tr><tr><td>JavaScript</td><td>Browser interfaces and web services</td><td>Different runtime and ecosystem</td></tr><tr><td>Java</td><td>Enterprise systems and typed APIs</td><td>More ceremony for short scripts</td></tr><tr><td>C</td><td>Low-level control and systems software</td><td>More manual memory and platform detail</td></tr></table><p>There is no universal winner. Compare the problem, libraries, deployment environment, team familiarity, performance targets, and maintenance cost. Python's strengths include readable syntax, a large community, portability, and quick development. Limits include runtime type errors, packaging complexity as applications grow, and interpreter overhead in some CPU-heavy code. NumPy and similar native extensions accelerate many numerical tasks.</p><p>For learners, compare equivalent small tasks by clarity, available libraries, and how easily another person can maintain the result. Language syntax is one part of an application; runtime, tests, libraries, and deployment matter too. Profile actual workloads rather than relying on language slogans.</p>`,
    examples: [
    {
    title: "A tiny data task",
    code: String.raw`temperatures = [18, 21, 19, 24]
average = sum(temperatures) / len(temperatures)
print(f"Average: {average:.1f} C")`,
    explanation: `The built-in <code>sum</code> adds the measurements and <code>len</code> counts them. Division computes the mean; the f-string formats it to one decimal place. Output: <code>Average: 20.5 C</code>.`
  },
    {
    title: "A small data-analysis task",
    code: String.raw`measurements = [12.4, 13.1, 11.8]
lowest = min(measurements)
highest = max(measurements)
average = sum(measurements) / len(measurements)
print(f"Range: {lowest} to {highest}")
print(f"Average: {average:.1f}")`,
    explanation: `This small data task uses built-ins to find the low and high readings and calculate their mean. The output is <code>Range: 11.8 to 13.1</code> and <code>Average: 12.4</code>.`
  }
  ]
  },
    {
    title: "Installing Python and an editor",
    theory: `<p>Python is an installed runtime; VS Code and PyCharm are optional development tools. Installing an editor alone does not install Python. Obtain a current Python 3 release from the official Python site or a maintained package manager. On Windows, the installer may offer the Python launcher and an option to add Python to PATH. On macOS or Linux, <code>python3 --version</code> is commonly used. Open a new terminal after installation and verify the version. If a command is not found, check the selected interpreter and PATH instead of reinstalling blindly.</p><ol><li>Install Python 3 from a trusted source.</li><li>Run the platform's version command: <code>python --version</code>, <code>py --version</code>, or <code>python3 --version</code>.</li><li>Install VS Code or PyCharm and open a project folder.</li><li>In VS Code, install the Microsoft Python extension and choose <strong>Python: Select Interpreter</strong>. In PyCharm, select or create the project interpreter or virtual environment.</li><li>Create a <code>.py</code> file, run a small program, and confirm its output.</li></ol><p>A virtual environment isolates project packages so they do not conflict. Do not install packages globally simply because a tutorial does. This learning app executes examples in browser Pyodide and does not use a local interpreter or require a local installation.</p><p>An editor is where you edit plain-text source; an IDE adds integrated execution, debugging, navigation, and environment tools. Both can run the Python language. Choose tools based on workflow; neither is part of Python itself.</p>`,
    examples: [
    {
    title: "Inspect the current platform",
    code: String.raw`import platform
print(platform.python_implementation())
print(platform.system())`,
    explanation: `The <code>platform</code> module identifies the Python implementation and operating-system family. The exact second line depends on where code runs; in this app it reports a browser runtime environment, not necessarily your computer's operating system.`
  },
    {
    title: "Check the active Python executable",
    code: String.raw`import sys
print(sys.executable)`,
    explanation: `The interpreter exposes its executable path as <code>sys.executable</code>. The displayed path depends on the runtime. In Pyodide it is a WebAssembly runtime detail, not a local Python installation path.`
  }
  ]
  },
    {
    title: "The interpreter and your first program",
    theory: `<p>The interpreter is the program that executes Python source. A script is a saved text file, conventionally ending in <code>.py</code>. Common commands are <code>python hello.py</code>, <code>python3 hello.py</code>, or the Windows launcher <code>py hello.py</code>, depending on installation. A REPL (Read-Eval-Print Loop) is an interactive prompt: it reads an expression, evaluates it, prints a result, and waits again. Use it for quick experiments; save repeatable work in scripts.</p><p>To make a first script, type <code>print("Hello, world!")</code> in a plain-text editor, save as <code>hello.py</code>, then run it from a terminal or editor. CPython compiles source into bytecode and its virtual machine executes it; this is normally transparent. Other Python implementations may use different internals while supporting the language.</p><table border="1" cellpadding="4"><tr><th>Workflow</th><th>Best fit</th><th>Pitfall</th></tr><tr><td>REPL</td><td>Small experiments</td><td>Old variables remain in session</td></tr><tr><td>Script</td><td>Repeatable program</td><td>Check file and interpreter selection</td></tr><tr><td>IPython/Jupyter</td><td>Interactive notes and data exploration</td><td>Notebook cell order can differ</td></tr></table><p>IPython and Jupyter are optional tools, not different Python languages. In this app, use Run; each example gets a fresh namespace.</p>`,
    diagrams: [
    {
    title: "How a script runs",
    code: String.raw`flowchart TD
  A["Write source code"] --> B["Save a .py file"]
  B --> C["Python interpreter reads code"]
  C --> D{"Syntax is valid?"}
  D -- Yes --> E["Execute statements"]
  E --> F["See program output"]
  D -- No --> G["Read the error and fix code"]`
  }
  ],
    examples: [
    {
    title: "Hello, world!",
    code: String.raw`print("Hello, world!")`,
    explanation: `<code>print</code> writes the supplied string to standard output. The visible output is <code>Hello, world!</code>.`
  },
    {
    title: "Several statements run in order",
    code: String.raw`print("First")
print("Second")`,
    explanation: `Python executes these two statements from top to bottom. They print <code>First</code> and then <code>Second</code>, each on its own line.`
  }
  ]
  },
    {
    title: "Syntax, indentation, and comments",
    theory: `<p>Syntax is the grammar Python accepts. A newline normally ends a simple statement; a colon introduces a block after forms such as <code>if</code>, <code>for</code>, <code>def</code>, and <code>class</code>. Indentation marks the block's extent, so statements at the same level line up. Use four spaces consistently and avoid mixing tabs and spaces. A missing colon or mismatched indentation is a syntax error, not a wrong calculation.</p><p>A comment begins with <code>#</code> and continues to the end of that physical line. Python ignores it during normal execution. Use comments for intent, assumptions, or non-obvious choices; avoid repeating what a clear statement already says. Multiple hash-comment lines work well for longer notes. Triple-quoted strings are string values commonly used as docstrings; they are not a special multiline-comment syntax.</p><table border="1" cellpadding="4"><tr><th>Habit</th><th>Reason</th></tr><tr><td>Four-space indentation</td><td>Consistent visible block structure</td></tr><tr><td>Colon before a block</td><td>Introduces the suite</td></tr><tr><td>Comment why, not obvious what</td><td>Avoids noisy, stale comments</td></tr></table><p>PEP 8 recommends four-space indentation and readable naming. Style does not all change program meaning, but it improves collaboration. When debugging syntax errors, inspect the reported line and its neighbors; a missing quote or colon may be just before the reported position.</p>`,
    examples: [
    {
    title: "Indent a decision block",
    code: String.raw`score = 82
if score >= 60:
    print("Passed")
    print("Keep practicing")
print("Finished")`,
    explanation: `The two indented calls belong to the <code>if</code> block and run when the condition is true. The final call is outside the block and always runs. For this score the output is <code>Passed</code>, <code>Keep practicing</code>, then <code>Finished</code>.`
  },
    {
    title: "Use comments to clarify intent",
    code: String.raw`# Store a distance in kilometers
distance_km = 12
# Convert using the exact factor for this example
distance_m = distance_km * 1000
print(distance_m)`,
    explanation: `Lines starting with <code>#</code> are comments and do not run as statements. The multiplication converts 12 kilometers to 12000 meters, which is printed.`
  }
  ]
  },
    {
    title: "Keywords, identifiers, and naming",
    theory: `<p>An identifier is a name chosen for a variable, function, class, or object. It may contain letters, digits, and underscores, but cannot start with a digit. Names are case-sensitive: <code>total</code> and <code>Total</code> differ. Use descriptive <code>snake_case</code> for variables and functions, such as <code>student_count</code>, and avoid shadowing useful built-ins such as <code>list</code> or <code>sum</code>.</p><p>Keywords are reserved syntax words such as <code>if</code>, <code>for</code>, <code>def</code>, <code>return</code>, <code>True</code>, and <code>None</code>; they cannot be ordinary variable names. Built-in names such as <code>print</code> are not keywords, although shadowing them is usually a mistake. The <code>keyword</code> module can test the running interpreter's keyword set.</p><table border="1" cellpadding="4"><tr><th>Identifier</th><th>Valid?</th><th>Reason</th></tr><tr><td><code>lesson_total</code></td><td>Yes</td><td>Letters and underscore</td></tr><tr><td><code>item2</code></td><td>Yes</td><td>Digit is not first</td></tr><tr><td><code>2items</code></td><td>No</td><td>Starts with a digit</td></tr><tr><td><code>class</code></td><td>No</td><td>Reserved keyword</td></tr></table><p>Prefer clear names over abbreviations and use one consistent style. The syntax rules define the minimum; readable naming remains a design responsibility.</p>`,
    examples: [
    {
    title: "Ask Python for its keywords",
    code: String.raw`import keyword
print("if is a keyword:", keyword.iskeyword("if"))
print("print is a keyword:", keyword.iskeyword("print"))`,
    explanation: `The <code>keyword</code> module checks the active interpreter's reserved words. It prints <code>if is a keyword: True</code> and <code>print is a keyword: False</code>.`
  },
    {
    title: "Use clear identifiers",
    code: String.raw`student_name = "Mina"
lesson_count = 3
print(student_name, "completed", lesson_count, "lessons")`,
    explanation: `The names follow lowercase snake case and describe the values they refer to. The output is <code>Mina completed 3 lessons</code>.`
  }
  ]
  },
    {
    title: "How Python Executes Code",
    theory: `<p>When you run a Python file, the implementation reads source, checks syntax, then executes statements in order. CPython compiles source to bytecode, which a virtual machine executes. Bytecode is an implementation detail; learners normally edit the <code>.py</code> file and let Python manage compilation. Other implementations may use different internals while following Python language rules.</p><p>Execution begins at the module's top level. A <code>def</code> statement creates a function object and binds a name; its body runs only when called. Importing a module executes its top-level statements the first time it is loaded. Syntax errors prevent execution; runtime errors happen after execution starts and usually show a traceback.</p><table border="1" cellpadding="4"><tr><th>Stage</th><th>What happens</th></tr><tr><td>Parse</td><td>Check source structure and syntax</td></tr><tr><td>Compile (CPython)</td><td>Create bytecode for execution</td></tr><tr><td>Execute</td><td>Run statements and function calls</td></tr><tr><td>Report</td><td>Show output or an error traceback</td></tr></table><p>Do not edit generated cache files as if they were source. When behavior is unexpected, verify which file and interpreter ran, then inspect the final exception message and source location.</p>`,
    examples: [
    {
    title: "Inspect the active implementation",
    code: String.raw`import platform
import sys
print(platform.python_implementation())
print(sys.version_info.major, sys.version_info.minor)
print(type(compile("x = 2", "demo", "exec")).__name__)`,
    explanation: `A standard local CPython runtime reports <code>CPython</code>; the version line gives its major and minor release, and the final line is <code>code</code>, the compiled code-object type.`
  },
    {
    title: "A function runs when called",
    code: String.raw`def report():
    print("function body runs")

print("before call")
report()
print("after call")`,
    explanation: `Output is <code>before call</code>, <code>function body runs</code>, then <code>after call</code>. Defining the function does not run its body.`
  }
  ]
  },
    {
    title: "REPL, Scripts, IPython, and Jupyter",
    theory: `<p>A REPL is an interactive Read-Eval-Print Loop. It reads a line, evaluates it, prints a result, and waits for more input. This is ideal for quick experiments. A script stores statements in a file such as <code>lesson.py</code> and can be run repeatedly from a terminal. Common commands include <code>python lesson.py</code>, <code>python3 lesson.py</code>, or Windows <code>py lesson.py</code>; select the intended interpreter deliberately.</p><p>IPython is an enhanced shell, and Jupyter notebooks combine executable cells with text and outputs. They are useful for exploration and data analysis, but are optional packages rather than separate languages. An editor's Run action invokes a selected interpreter. In notebooks, cells may be run out of order, so displayed results can depend on hidden earlier state.</p><table border="1" cellpadding="4"><tr><th>Tool</th><th>Strength</th><th>Watch for</th></tr><tr><td>REPL</td><td>Immediate small experiments</td><td>State remains between commands</td></tr><tr><td>Script</td><td>Repeatable, shareable program</td><td>Run the intended file</td></tr><tr><td>Notebook</td><td>Mix explanation, code, and results</td><td>Cell execution order</td></tr></table><p>Save reusable code in scripts or modules; use notebooks for exploratory narratives. This app gives each example a fresh namespace so earlier runs do not leak variables.</p>`,
    examples: [
    {
    title: "Try a calculation interactively",
    code: String.raw`numbers = [8, 7, 6]
print(sum(numbers))
print(max(numbers))`,
    explanation: `The two immediate results are <code>21</code> and <code>8</code>, as if the statements had been entered in an interactive session.`
  },
    {
    title: "Run statements in sequence",
    code: String.raw`value = 10
value += 5
print(value)`,
    explanation: `The statements execute in order and print <code>15</code>. A script can be rerun consistently, unlike an interactive session with old state.`
  }
  ]
  },
    {
    title: "PEP 8 Style and Common Beginner Errors",
    theory: `<p>PEP 8 is the widely used Python style guide. Style usually does not change program meaning, but consistency makes code easier to scan and maintain. Common recommendations include four spaces per indentation level, lowercase <code>snake_case</code> for variables and functions, descriptive names, and spaces around operators. Class names conventionally use <code>CapWords</code>.</p><p>Errors fall into categories. A syntax error means Python cannot parse the source, such as a missing colon or quote. A runtime exception means execution reached an operation that failed, such as an undefined name or division by zero. A logic error means the program ran but returned the wrong result. Read the traceback's final exception and message, then inspect the referenced line and values.</p><table border="1" cellpadding="4"><tr><th>Symptom</th><th>Category</th><th>First check</th></tr><tr><td>Unexpected indent</td><td>Syntax / indentation</td><td>Spaces and block alignment</td></tr><tr><td>NameError</td><td>Runtime name lookup</td><td>Spelling and assignment order</td></tr><tr><td>Wrong total</td><td>Logic</td><td>Formula and boundary cases</td></tr></table><p>Reproduce a problem with the smallest example, identify the incorrect assumption, and add a test for expected behavior. Clear naming and small functions reduce common errors.</p>`,
    examples: [
    {
    title: "Format a calculation clearly",
    code: String.raw`unit_price = 4.5
quantity = 3
total_price = unit_price * quantity
print(f"Total: {total_price:.2f}")`,
    explanation: `The descriptive names communicate each value's role. The formatted output is <code>Total: 13.50</code>.`
  },
    {
    title: "Catch a misspelled name",
    code: String.raw`items = ["pen", "book"]
try:
    print(leng(items))
except NameError as error:
    print(type(error).__name__)
    print(len(items))`,
    explanation: `Calling the misspelled name raises <code>NameError</code>, whose type is printed. The corrected built-in call prints <code>2</code>.`
  }
  ]
  }
  ],
    exercises: [
    {
    title: "[Functions] Print a greeting",
    problem: `<p>Write a program that prints <code>Welcome to Python!</code> on one line.</p>`,
    starter: String.raw`# write your code here
`,
    hint: `Call <code>print</code> with the greeting inside quotes.`,
    solution: String.raw`print("Welcome to Python!")`
  },
    {
    title: "[Variables] Show two facts",
    problem: `<p>Store your name and a number of lessons in variables, then print both values on separate lines.</p>`,
    starter: String.raw`# create two variables

# print each value
`,
    hint: `Use descriptive names such as <code>learner_name</code> and <code>lessons</code>.`,
    solution: String.raw`learner_name = "Ari"
lessons = 2
print(learner_name)
print(lessons)`
  },
    {
    title: "[Arithmetic] Calculate a rectangle",
    problem: `<p>Set a width of 8 and a height of 5. Calculate and print the rectangle's area using a descriptive variable.</p>`,
    starter: String.raw`width = 8
height = 5
# calculate and print the area
`,
    hint: `Area is width multiplied by height.`,
    solution: String.raw`width = 8
height = 5
area = width * height
print(area)`
  },
    {
    title: "[Comments] Add helpful comments",
    problem: `<p>Write a short program that stores a distance of 3 kilometers, converts it to meters, and prints the result. Add one single-line comment explaining the conversion.</p>`,
    starter: String.raw`# write your code here
`,
    hint: `One kilometer is 1000 meters. Start a comment with <code>#</code>.`,
    solution: String.raw`# Convert kilometers to meters
kilometers = 3
meters = kilometers * 1000
print(meters)`
  },
    {
    title: "[Identifiers] Check identifier rules",
    problem: `<p>Use the <code>keyword</code> module to print whether <code>for</code> and <code>student_total</code> are keywords. Do not try to assign to a reserved keyword.</p>`,
    starter: String.raw`import keyword
# print both checks
`,
    hint: `Call <code>keyword.iskeyword</code> once for each string.`,
    solution: String.raw`import keyword
print(keyword.iskeyword("for"))
print(keyword.iskeyword("student_total"))`
  },
    {
    title: "[Formatting] Build a tiny report",
    problem: `<p>Create variables for a book title, number of pages, and pages read. Print a two-line report: first the title, then the percentage read with one decimal place. Use an f-string and ensure the result is 40.0% for 120 pages read out of 300.</p>`,
    starter: String.raw`title = "Learning Python"
pages = 300
pages_read = 120
# calculate percentage and print the report
`,
    hint: `Divide pages read by total pages, multiply by 100, then format with <code>.1f</code>.`,
    solution: String.raw`title = "Learning Python"
pages = 300
pages_read = 120
percentage = pages_read / pages * 100
print(title)
print(f"Read: {percentage:.1f}%")`
  },
    {
    title: "[Execution] Predict definition and call order",
    problem: `<p>Predict the three output lines before running this code.</p><pre>def greet():
    print("inside")
print("before")
greet()
print("after")</pre>`,
    starter: String.raw`# Write the predicted output as comments
`,
    hint: `A function body runs when called, not when defined.`,
    solution: String.raw`print("before")
print("inside")
print("after")`,
    explanation: `The output is <code>before</code>, <code>inside</code>, <code>after</code>. The definition creates the function; the call runs its body.`
  },
    {
    title: "[Debugging] Repair invalid indentation",
    problem: `<p>Fix the indentation so both statements are in the if suite and the program prints <code>start</code> and <code>ready</code>.</p>`,
    starter: String.raw`ready = True
if ready:
print("start")
    print("ready")
`,
    hint: `Both statements belong to the same suite and need the same indentation.`,
    solution: String.raw`ready = True
if ready:
    print("start")
    print("ready")`,
    explanation: `Both indented calls run because <code>ready</code> is true, printing <code>start</code> and then <code>ready</code>.`
  },
    {
    title: "[Mini-project] Create a learning welcome script",
    problem: `<p>Use a course name, learner name, and lesson count to print a two-line welcome report using an f-string. Add a comment explaining one choice. Do not use input.</p>`,
    starter: String.raw`# Build the welcome report
`,
    hint: `Use clear snake_case names and one print call per line.`,
    solution: String.raw`# Keep course details together for an easy-to-read report
course_name = "Python Basics"
learner_name = "Ari"
lesson_count = 4
print(f"Welcome, {learner_name}!")
print(f"{course_name}: {lesson_count} lessons")`,
    explanation: `The output is <code>Welcome, Ari!</code> and <code>Python Basics: 4 lessons</code>.`
  }
  ]
  });
