registerChapter({
  id: 10,
  title: "Exception Handling",
  topics: [
    {
      title: "Errors vs Exceptions, and Types of Errors",
      theory: `<p>Every program can go wrong. Python separates problems into <strong>errors</strong> that stop the program from even starting and <strong>exceptions</strong> that happen while it is running. An <strong>exception</strong> is an event raised during execution that disrupts the normal flow. If nothing handles it, Python prints a <em>traceback</em> and the program stops.</p>
<table>
<tr><th>Kind</th><th>When it appears</th><th>Example</th></tr>
<tr><td><strong>Syntax error</strong></td><td>Before the code runs (parsing)</td><td>missing colon, unbalanced bracket</td></tr>
<tr><td><strong>Runtime error</strong> (exception)</td><td>While the code runs</td><td><code>10 / 0</code>, <code>int("abc")</code>, missing file</td></tr>
<tr><td><strong>Logical error</strong></td><td>Never raises anything; result is just wrong</td><td>using <code>+</code> instead of <code>*</code>, off-by-one</td></tr>
</table>
<ul>
<li>Syntax errors must be fixed by editing the code; they cannot be caught by <code>try/except</code> in the same code block (unless you compile text with <code>eval</code>/<code>compile</code>).</li>
<li>Runtime errors can be <em>handled</em> so the program keeps going.</li>
<li>Logical errors are found by testing, printing values, and assertions.</li>
</ul>
<p>Common built-in exceptions: <code>ZeroDivisionError</code>, <code>ValueError</code>, <code>TypeError</code>, <code>NameError</code>, <code>IndexError</code>, <code>KeyError</code>, <code>FileNotFoundError</code>, <code>AttributeError</code>.</p><h4>Why exceptions exist</h4>
<p>Older languages signalled failure with special return values (such as <code>-1</code>), which callers often forgot to check. Python uses <strong>exceptions</strong> instead: a failure cannot be ignored silently, because it travels up the call stack until somebody handles it or the program stops. This is called <em>stack unwinding</em>.</p>
<h4>How Python reacts to an exception</h4>
<ul>
<li>1. An exception object is created (with a message and a traceback).</li>
<li>2. Python stops running the current line and looks for a matching <code>except</code> in the current function.</li>
<li>3. If there is none, the function ends and the search continues in the caller, and so on.</li>
<li>4. If nobody handles it, Python prints the <strong>traceback</strong> and stops the program.</li>
</ul>
<p>Read a traceback from the <em>bottom</em>: the last line names the exception and message; the lines above show the chain of calls that led to it.</p>
<table>
<tr><th>Beginner mistake</th><th>Exception you will see</th></tr>
<tr><td>Misspelled variable</td><td><code>NameError</code></td></tr>
<tr><td>Adding a string and a number</td><td><code>TypeError</code></td></tr>
<tr><td>Wrong indentation</td><td><code>IndentationError</code> (a syntax error)</td></tr>
<tr><td>List index too large</td><td><code>IndexError</code></td></tr>
<tr><td>Using <code>=</code> instead of <code>==</code> in a condition</td><td><code>SyntaxError</code></td></tr>
</table>`,
      examples: [
        {
          title: "Seeing the three kinds of problems",
          code: String.raw`# 1. Syntax error: we compile a bad string so we can see the message safely
try:
    compile("if True print('hi')", "<demo>", "exec")
except SyntaxError as e:
    print("Syntax error caught:", e.msg)

# 2. Runtime errors (exceptions)
for expr in ["10 / 0", "int('abc')", "[1, 2][5]", "{'a': 1}['b']", "undefined_name"]:
    try:
        eval(expr)
    except Exception as e:
        print(expr, "->", type(e).__name__, ":", e)

# 3. Logical error: no exception, but the answer is wrong
def average(a, b):
    return a + b / 2      # should be (a + b) / 2
print("Average of 10 and 20 =", average(10, 20), "(wrong! should be 15.0)")`,
          explanation: `<p>The first block compiles bad code and catches <code>SyntaxError</code>. The loop evaluates five expressions, each raising a different runtime exception; we print each exception's class name and message (e.g. <code>ZeroDivisionError : division by zero</code>). The last function has a logical error: operator precedence makes it compute <code>10 + 10.0 = 20.0</code> instead of 15.0. Python gives no warning, which is why logical errors are the hardest to find.</p>`
        },
        {
          title: "Reading the call path of an error",
          code: String.raw`import traceback

def level2(x):
    return 10 / x

def level1(x):
    return level2(x)

try:
    level1(0)
except ZeroDivisionError as e:
    frames = [f.name for f in traceback.extract_tb(e.__traceback__)]
    print("Error type:", type(e).__name__)
    print("Call path:", " -> ".join(frames))`,
          explanation: `<p>An exception travels back up through the functions that were called. The traceback records them: the error happened in <code>level2</code>, which was called by <code>level1</code>, which was called from the main module. Prints <code>Error type: ZeroDivisionError</code> and <code>Call path: &lt;module&gt; -> level1 -> level2</code>. Read tracebacks from the bottom up: the last line is the actual error.</p>`
        }
      ]
    },
    {
      title: "try and except",
      theory: `<p>Wrap risky code in a <code>try</code> block and say what to do on failure in an <code>except</code> block. If an exception occurs inside <code>try</code>, Python jumps immediately to the matching <code>except</code>; the remaining lines of the <code>try</code> block are skipped.</p>
<ul>
<li><code>except ValueError:</code> catches only that type (and its subclasses).</li>
<li><code>except ValueError as e:</code> gives the exception object in <code>e</code>; <code>print(e)</code> shows its message.</li>
<li>A bare <code>except:</code> catches everything, even <code>KeyboardInterrupt</code> &ndash; avoid it. Prefer <code>except Exception:</code> only as a last resort.</li>
<li>Keep the <code>try</code> block small so you know which line failed.</li>
</ul><h4>Step by step</h4>
<p>Python runs the <code>try</code> block line by line. The moment a line raises an exception, the rest of the block is abandoned. Python then compares the exception with each <code>except</code> clause; if a clause matches, its body runs and the program continues <em>after</em> the whole <code>try</code> statement. If no clause matches, the exception keeps travelling up.</p>
<h4>Useful details</h4>
<ul>
<li>The name after <code>as</code> exists only inside the except block (Python deletes it afterwards).</li>
<li><code>repr(e)</code> shows the class too: <code>ValueError("invalid literal...")</code>, while <code>str(e)</code> is only the message. <code>e.args</code> holds the arguments passed to the exception.</li>
<li>Do not wrap a whole program in one huge <code>try</code>. Wrap only the line(s) that can fail, so you know what went wrong.</li>
</ul>
<h4>Common mistakes</h4>
<ul>
<li>Writing <code>except:</code> (bare) or <code>except Exception: pass</code> &ndash; this hides real bugs.</li>
<li>Catching an error and then using a variable that was never assigned because the line failed.</li>
<li>Using exceptions for normal logic when a simple <code>if</code> is clearer.</li>
</ul>`,
      examples: [
        {
          title: "Safe number conversion",
          code: String.raw`def to_int(text):
    try:
        return int(text)
    except ValueError as e:
        print("Could not convert", repr(text), "-", e)
        return None

print(to_int("42"))
print(to_int("forty"))
print(to_int(""))
print("Program continues normally")`,
          explanation: `<p><code>to_int("42")</code> works and prints <code>42</code>. For <code>"forty"</code> and <code>""</code> the <code>int()</code> call raises <code>ValueError</code>; the handler prints a message and returns <code>None</code>. Without the <code>try</code>, the program would crash at the second call and the last line would never run.</p>`
        },
        {
          title: "Common mistake: the bare except",
          code: String.raw`def total_with_tax(prices):
    try:
        return sum(prices) + tax_rate   # typo: tax_rate is never defined
    except:                             # bare except hides the bug
        return 0

print("Bare except result:", total_with_tax([10, 20]))

def total_fixed(prices):
    try:
        return round(sum(prices) * 1.1, 2)
    except TypeError:
        print("prices must contain only numbers")
        return 0

print(total_fixed([10, 20]))
print(total_fixed([10, "20"]))`,
          explanation: `<p>The first function silently returns <code>0</code> because the bare <code>except</code> swallowed a <code>NameError</code> &ndash; a programming bug, not a user error. The fixed version only catches <code>TypeError</code>, so real bugs still show up. Output: <code>Bare except result: 0</code>, <code>33.0</code>, then the message and <code>0</code>.</p>`
        },
        {
          title: "Common mistake: using the variable after a failed line",
          code: String.raw`def read_age(text):
    try:
        age = int(text)
    except ValueError:
        print("Invalid number:", text)
    return age          # bug: age does not exist if int() failed

print(read_age("30"))
try:
    print(read_age("abc"))
except UnboundLocalError as e:
    print("Bug:", type(e).__name__)

def read_age_fixed(text):
    try:
        return int(text)
    except ValueError:
        print("Invalid number:", text)
        return None

print(read_age_fixed("abc"))`,
          explanation: `<p>When <code>int("abc")</code> fails, the name <code>age</code> is never assigned, so <code>return age</code> raises <code>UnboundLocalError</code>. Output: <code>30</code>, <code>Invalid number: abc</code>, <code>Bug: UnboundLocalError</code>, then the fixed version prints <code>Invalid number: abc</code> and <code>None</code>. Return (or set a default) inside the except block.</p>`
        }
      ]
    },
    {
      title: "Multiple except Blocks",
      theory: `<p>One <code>try</code> can have several <code>except</code> clauses. Python checks them top to bottom and runs the <strong>first</strong> that matches. Put specific exceptions before general ones.</p>
<ul>
<li>Group related exceptions in a tuple: <code>except (TypeError, ValueError):</code></li>
<li>Only one except block runs per exception.</li>
<li>A general <code>except Exception</code> at the end acts as a safety net.</li>
</ul><h4>How matching works</h4>
<p>Python tests the clauses from top to bottom and runs only the <strong>first</strong> one whose class is the raised exception or one of its parents (<code>isinstance</code> test). That is why a general class listed first would "steal" everything.</p>
<table>
<tr><th>Style</th><th>When to use</th></tr>
<tr><td>Separate clauses</td><td>Each error needs a different reaction</td></tr>
<tr><td><code>except (A, B):</code></td><td>Several errors, same reaction</td></tr>
<tr><td><code>except Exception as e:</code> last</td><td>A last-resort safety net that logs the unexpected problem</td></tr>
</table>
<p><strong>Rule of thumb:</strong> order clauses from <em>most specific</em> to <em>most general</em>. A tuple needs parentheses &ndash; <code>except A, B:</code> is a syntax error in Python 3.</p>`,
      examples: [
        {
          title: "Different handlers for different problems",
          code: String.raw`def divide(a, b):
    try:
        result = a / b
        print(f"{a} / {b} = {result}")
    except ZeroDivisionError:
        print("Cannot divide by zero")
    except TypeError:
        print("Both values must be numbers")
    except (OverflowError, MemoryError):
        print("Number too big")
    except Exception as e:
        print("Unexpected:", e)

divide(10, 2)
divide(10, 0)
divide(10, "2")`,
          explanation: `<p>Output: <code>10 / 2 = 5.0</code>, then <code>Cannot divide by zero</code>, then <code>Both values must be numbers</code>. Each call triggers a different branch, and only the matching one executes.</p>`
        },
        {
          title: "Common mistake: order of except blocks",
          code: String.raw`try:
    [1, 2, 3][5]
except LookupError:
    print("General LookupError block ran")
except IndexError:
    print("Specific block - never reached!")

try:
    [1, 2, 3][5]
except IndexError:
    print("Specific block first: correct")
except LookupError:
    print("General fallback")`,
          explanation: `<p><code>IndexError</code> is a child of <code>LookupError</code>, so a general handler placed first catches it and the specific one below is dead code. Output: <code>General LookupError block ran</code>, then <code>Specific block first: correct</code>. Always order from most specific to most general.</p>`
        }
      ]
    },
    {
      title: "else and finally",
      theory: `<p>A <code>try</code> statement can have two more optional parts:</p>
<ul>
<li><strong><code>else</code></strong> runs only if the <code>try</code> block finished <em>without</em> any exception. Use it for code that depends on the try succeeding, so that errors in it are not accidentally caught.</li>
<li><strong><code>finally</code></strong> runs <em>always</em> &ndash; whether there was an exception or not, even if <code>return</code> is used. Perfect for cleanup such as closing files.</li>
</ul>
<p>Order: <code>try</code> &rarr; <code>except</code>(s) &rarr; <code>else</code> &rarr; <code>finally</code>.</p><h4>Why use else?</h4>
<p>Code in <code>else</code> runs only when <code>try</code> succeeded, and exceptions raised inside <code>else</code> are <em>not</em> caught by the preceding <code>except</code> clauses. This keeps the <code>try</code> block tiny and precise.</p>
<h4>finally in detail</h4>
<ul>
<li>It runs on success, on a handled exception, on an unhandled exception, and even when the block uses <code>return</code>, <code>break</code> or <code>continue</code>.</li>
<li>If <code>finally</code> itself executes <code>return</code>, that value <strong>replaces</strong> the earlier one and swallows any exception &ndash; avoid <code>return</code> inside <code>finally</code>.</li>
<li>It is for cleanup only: close files, release locks, disconnect from databases. The <code>with</code> statement does this for you in a neater way.</li>
</ul>
<table>
<tr><th>Block</th><th>Runs when</th></tr>
<tr><td><code>try</code></td><td>always first</td></tr>
<tr><td><code>except</code></td><td>a matching exception happened</td></tr>
<tr><td><code>else</code></td><td>no exception happened</td></tr>
<tr><td><code>finally</code></td><td>always, last</td></tr>
</table>`,
      diagrams: [
        { title: "Flow of try / except / else / finally", code: String.raw`flowchart TD
  A[Start try block] --> B{Exception raised?}
  B -- No --> C[Run else block]
  B -- Yes --> D{Matching except?}
  D -- Yes --> E[Run except block]
  D -- No --> F[Exception moves up to caller]
  C --> G[Run finally block]
  E --> G
  F --> G
  G --> H[Continue after the statement]` }
      ],
      examples: [
        {
          title: "try / except / else / finally",
          code: String.raw`def process(value):
    print("--- processing", repr(value))
    try:
        number = int(value)
    except ValueError:
        print("except: not a number")
    else:
        print("else: conversion worked, square is", number ** 2)
    finally:
        print("finally: always runs")

process("7")
process("x")

def demo():
    try:
        return "from try"
    finally:
        print("cleanup runs before the function returns")

print(demo())`,
          explanation: `<p>For <code>"7"</code>: the else block prints 49, then finally runs. For <code>"x"</code>: except runs, else is skipped, finally runs. In <code>demo()</code> the <code>finally</code> prints its message <em>before</em> the returned value <code>from try</code> is printed.</p>`
        },
        {
          title: "finally for guaranteed cleanup",
          code: String.raw`class Resource:
    def close(self):
        print("Resource released")

def use(fail):
    r = Resource()
    try:
        if fail:
            raise RuntimeError("something broke")
        print("work done")
    except RuntimeError as e:
        print("handled:", e)
    finally:
        r.close()

use(False)
use(True)`,
          explanation: `<p>Whether the work succeeds or fails, "Resource released" is printed. Output: <code>work done</code>, <code>Resource released</code>, <code>handled: something broke</code>, <code>Resource released</code>. This is the pattern behind closing files, connections and locks.</p>`
        },
        {
          title: "Common mistake: return inside finally",
          code: String.raw`def risky():
    try:
        raise ValueError("lost!")
    finally:
        return "finally wins"     # swallows the exception

print(risky())

def better():
    try:
        raise ValueError("kept")
    finally:
        print("cleanup only")

try:
    better()
except ValueError as e:
    print("Caught:", e)`,
          explanation: `<p>In <code>risky()</code>, the <code>return</code> in <code>finally</code> cancels the exception, so the program prints <code>finally wins</code> and the error disappears silently. In <code>better()</code> the <code>finally</code> only cleans up, so the error propagates: output <code>cleanup only</code> then <code>Caught: kept</code>.</p>`
        }
      ]
    },
    {
      title: "EAFP vs LBYL and Context Managers",
      theory: `<p>Two programming styles deal with possible failure:</p>
<table>
<tr><th>Style</th><th>Meaning</th><th>Example</th></tr>
<tr><td><strong>LBYL</strong> "Look Before You Leap"</td><td>Test first, then act</td><td><code>if key in d: value = d[key]</code></td></tr>
<tr><td><strong>EAFP</strong> "Easier to Ask Forgiveness than Permission"</td><td>Just act, handle the failure</td><td><code>try: value = d[key] except KeyError: ...</code></td></tr>
</table>
<p>Python culture prefers <strong>EAFP</strong> when failure is rare: it avoids duplicate checks and race conditions (a file may disappear between <code>os.path.exists()</code> and <code>open()</code>). Use LBYL when the check is cheap and failure is common, or when the failing action has side effects.</p>
<h4>Context managers</h4>
<p>A <strong>context manager</strong> packages setup and cleanup so the cleanup always happens, even when an exception occurs &ndash; a reusable <code>try/finally</code>. The <code>with</code> statement calls <code>__enter__</code> at the start and <code>__exit__(exc_type, exc, tb)</code> at the end. If <code>__exit__</code> returns <code>True</code> the exception is suppressed; returning <code>False</code>/<code>None</code> lets it continue.</p>
<ul>
<li>Class-based: define <code>__enter__</code> and <code>__exit__</code>.</li>
<li>Function-based: decorate a generator with <code>contextlib.contextmanager</code>; code before <code>yield</code> is setup, after it is cleanup (put it in <code>try/finally</code>).</li>
<li><code>contextlib.suppress(SomeError)</code> ignores a specific exception in a block.</li>
</ul>`,
      examples: [
        {
          title: "EAFP and LBYL side by side",
          code: String.raw`prices = {"pen": 10, "book": 50}

# LBYL: check first
item = "lamp"
if item in prices:
    print("LBYL price:", prices[item])
else:
    print("LBYL:", item, "not found")

# EAFP: try first
try:
    print("EAFP price:", prices[item])
except KeyError:
    print("EAFP:", item, "not found")

# EAFP shines with conversions: no easy way to pre-check every case
def to_number(text):
    try:
        return float(text)
    except ValueError:
        return None

print([to_number(t) for t in ["3.5", "1e3", "abc", "-2"]])`,
          explanation: `<p>Both styles print that "lamp" is not found. For conversion, EAFP is easier than writing a checker for every valid float format: output <code>[3.5, 1000.0, None, -2.0]</code>.</p>`
        },
        {
          title: "A class-based context manager",
          code: String.raw`class Timer:
    def __enter__(self):
        print("start")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("stop (error:", exc_type.__name__ if exc_type else None, ")")
        return False             # do not hide exceptions

with Timer():
    print("working")

try:
    with Timer():
        raise ValueError("boom")
except ValueError as e:
    print("outside:", e)

class Quiet:
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc, tb):
        return exc_type is ZeroDivisionError    # hide only this one

with Quiet():
    1 / 0
print("after Quiet block")`,
          explanation: `<p>Output: <code>start</code>, <code>working</code>, <code>stop (error: None )</code>; then <code>start</code>, <code>stop (error: ValueError )</code>, <code>outside: boom</code> (exit ran, exception still propagated). In <code>Quiet</code>, returning <code>True</code> for <code>ZeroDivisionError</code> swallows it, so <code>after Quiet block</code> prints.</p>`
        },
        {
          title: "contextlib: @contextmanager and suppress",
          code: String.raw`from contextlib import contextmanager, suppress
import os

@contextmanager
def opened(name):
    print("opening", name)
    f = open(name, "w")
    try:
        yield f
    finally:
        f.close()
        print("closed", name)

with opened("cm.txt") as f:
    f.write("hello")

with suppress(FileNotFoundError):
    os.remove("does_not_exist.txt")
print("suppress ignored the missing file")

try:
    with opened("cm2.txt") as f:
        raise RuntimeError("fail inside")
except RuntimeError as e:
    print("error:", e, "| file closed:", f.closed)`,
          explanation: `<p>The generator prints <code>opening cm.txt</code>, hands the file to the block, and prints <code>closed cm.txt</code> afterwards. <code>suppress</code> silently ignores the missing file. Even when the block raises, the <code>finally</code> part runs: <code>opening cm2.txt</code>, <code>closed cm2.txt</code>, <code>error: fail inside | file closed: True</code>.</p>`
        }
      ]
    },
    {
      title: "Raising Exceptions with raise",
      theory: `<p>You can trigger an exception yourself with <code>raise</code>. This is how functions report invalid input to their callers.</p>
<ul>
<li><code>raise ValueError("message")</code> creates and raises a new exception.</li>
<li>A bare <code>raise</code> inside an <code>except</code> block re-raises the current exception (useful after logging).</li>
<li><code>raise NewError("...") from original</code> chains exceptions to preserve the cause.</li>
</ul><h4>When should you raise?</h4>
<p>Raise an exception when a function cannot do its job: invalid argument (<code>ValueError</code>), wrong type (<code>TypeError</code>), missing item, broken rule of your domain. Do not <code>print</code> an error and return a fake value &ndash; the caller then cannot tell something went wrong.</p>
<ul>
<li><code>raise ValueError</code> (class only) also works &ndash; Python creates the object without a message. Always give a helpful message.</li>
<li>Messages should say <em>what</em> was wrong and ideally the bad value: <code>f"age {age} is out of range"</code>.</li>
<li>Choose the most fitting built-in class: <code>ValueError</code> (right type, bad value), <code>TypeError</code> (wrong type), <code>KeyError</code>/<code>IndexError</code> (missing key/index), <code>NotImplementedError</code> (to be written later), <code>RuntimeError</code> (general).</li>
<li>Bare <code>raise</code> works only inside an <code>except</code> block (re-raise with the original traceback).</li>
</ul>`,
      examples: [
        {
          title: "Validating input with raise",
          code: String.raw`def set_age(age):
    if not isinstance(age, int):
        raise TypeError("age must be an integer")
    if age < 0 or age > 150:
        raise ValueError(f"age {age} is out of range")
    return age

for value in [25, -5, "ten"]:
    try:
        print("Valid age:", set_age(value))
    except (TypeError, ValueError) as e:
        print("Rejected:", type(e).__name__, "-", e)

# re-raising
try:
    try:
        1 / 0
    except ZeroDivisionError:
        print("Logging the problem, then re-raising")
        raise
except ZeroDivisionError:
    print("Outer handler got it")`,
          explanation: `<p>25 is accepted; -5 raises <code>ValueError</code>; "ten" raises <code>TypeError</code>. In the nested block, the inner handler prints a message and uses bare <code>raise</code>, so the outer handler also receives the same <code>ZeroDivisionError</code>.</p>`
        },
        {
          title: "Retry pattern",
          code: String.raw`attempts = 0

def flaky():
    global attempts
    attempts += 1
    if attempts < 3:
        raise ConnectionError(f"attempt {attempts} failed")
    return "connected"

for i in range(5):
    try:
        print(flaky())
        break
    except ConnectionError as e:
        print("Retrying:", e)
else:
    print("Gave up")`,
          explanation: `<p>The function fails twice by raising <code>ConnectionError</code>, and the loop retries. Output: <code>Retrying: attempt 1 failed</code>, <code>Retrying: attempt 2 failed</code>, <code>connected</code>. The loop's <code>else</code> would run only if all five attempts failed.</p>`
        }
      ]
    },
    {
      title: "Exception Chaining, Tracebacks and Warnings",
      theory: `<p>Sometimes a low-level error should be turned into a higher-level one without losing the original cause.</p>
<ul>
<li><code>raise NewError("...") from original</code> sets <code>__cause__</code> &ndash; an <strong>explicit</strong> chain. The traceback shows "The above exception was the direct cause of the following exception".</li>
<li>If a new exception is raised <em>inside</em> an except block without <code>from</code>, Python records the old one in <code>__context__</code> automatically ("During handling of the above exception, another exception occurred").</li>
<li><code>raise NewError(...) from None</code> hides the old exception when it would only confuse the reader.</li>
</ul>
<h4>The traceback module</h4>
<p>Useful when you want the traceback as text (for logs) rather than letting it crash the program: <code>traceback.format_exc()</code> returns it as a string; <code>traceback.print_exc()</code> prints it; <code>e.__traceback__</code> is the raw object.</p>
<h4>Warnings</h4>
<p>A <strong>warning</strong> is a non-fatal message: the program continues. Use <code>warnings.warn("message", DeprecationWarning)</code> to tell users that a feature is outdated. Warnings can be ignored, shown once, or turned into errors with <code>warnings.simplefilter("error")</code>.</p>
<table>
<tr><th>Tool</th><th>Stops program?</th><th>Use for</th></tr>
<tr><td>Exception</td><td>Yes (unless handled)</td><td>Cannot continue</td></tr>
<tr><td>Warning</td><td>No</td><td>Risky or deprecated usage</td></tr>
</table>`,
      examples: [
        {
          title: "raise ... from, __cause__ and __context__",
          code: String.raw`def load_port(config):
    try:
        return int(config["port"])
    except KeyError as e:
        raise RuntimeError("configuration is incomplete") from e
    except ValueError:
        raise RuntimeError("port must be a number") from None

try:
    load_port({})
except RuntimeError as e:
    print(e, "| cause:", repr(e.__cause__))

try:
    load_port({"port": "abc"})
except RuntimeError as e:
    print(e, "| cause:", e.__cause__, "| context:", type(e.__context__).__name__)

try:
    try:
        1 / 0
    except ZeroDivisionError:
        raise ValueError("second problem")     # implicit chaining
except ValueError as e:
    print("context:", repr(e.__context__), "| cause:", e.__cause__)`,
          explanation: `<p>First case: explicit chain, <code>cause: KeyError('port')</code>. Second: <code>from None</code> sets the cause to <code>None</code> but the interpreter still keeps the original in <code>__context__</code> (<code>ValueError</code>); the traceback display just hides it. Third: no <code>from</code>, so <code>__context__</code> is the <code>ZeroDivisionError</code> and <code>__cause__</code> is <code>None</code>.</p>`
        },
        {
          title: "Getting the traceback as text",
          code: String.raw`import traceback

def a():
    b()

def b():
    return 1 / 0

try:
    a()
except ZeroDivisionError:
    text = traceback.format_exc()
    lines = text.strip().splitlines()
    print("Number of lines > 3:", len(lines) > 3)
    print("Last line:", lines[-1])
    print("Header:", lines[0])`,
          explanation: `<p><code>format_exc()</code> returns the traceback as a string, so you can log or store it instead of crashing. We print the first line <code>Traceback (most recent call last):</code> and the last line <code>ZeroDivisionError: division by zero</code>; the lines between show the files and functions (<code>a</code>, <code>b</code>) involved.</p>`
        },
        {
          title: "Warnings do not stop the program",
          code: String.raw`import warnings

def old_function():
    warnings.warn("old_function is deprecated, use new_function", DeprecationWarning)
    return 42

with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    print("result:", old_function())
    print("warnings caught:", len(caught))
    print("category:", caught[0].category.__name__)
    print("message:", caught[0].message)

warnings.simplefilter("error")      # turn warnings into exceptions
try:
    old_function()
except DeprecationWarning as e:
    print("now an exception:", e)`,
          explanation: `<p>The first call returns <code>42</code> while a warning is only recorded: <code>warnings caught: 1</code>, <code>category: DeprecationWarning</code> and the message. After <code>simplefilter("error")</code> the same warning is raised as an exception and caught: <code>now an exception: old_function is deprecated, use new_function</code>.</p>`
        }
      ]
    },
    {
      title: "Custom Exceptions and the Exception Hierarchy",
      theory: `<p>All exceptions are classes arranged in a hierarchy. <code>BaseException</code> is the root; almost everything you handle derives from <code>Exception</code>. Catching a parent class also catches all its children.</p>
<pre>BaseException
 +-- KeyboardInterrupt, SystemExit
 +-- Exception
      +-- ArithmeticError
      |    +-- ZeroDivisionError, OverflowError
      +-- LookupError
      |    +-- IndexError, KeyError
      +-- ValueError, TypeError, NameError
      +-- OSError  (FileNotFoundError, PermissionError ...)
      +-- AttributeError, ImportError, RuntimeError ...</pre>
<p>To make your own exception, subclass <code>Exception</code> (or a more specific class). Custom exceptions make your code expressive: <code>InsufficientFundsError</code> says far more than <code>ValueError</code>. Give them extra attributes through <code>__init__</code> if useful. Name them ending in <code>Error</code>.</p><h4>Design tips</h4>
<ul>
<li>Create <strong>one base exception per library/app</strong> (<code>class ShopError(Exception)</code>) and derive specific ones from it. Callers can then catch everything from your code with one clause.</li>
<li>Name classes with the <code>Error</code> suffix and describe the problem (<code>OutOfStockError</code>).</li>
<li>Store useful data as attributes (<code>self.item</code>, <code>self.requested</code>) so handlers can react programmatically instead of parsing the message text.</li>
<li>Call <code>super().__init__(message)</code> so <code>str(e)</code> works.</li>
<li>Do not derive from <code>BaseException</code>; it is reserved for system-exit style events (<code>KeyboardInterrupt</code>, <code>SystemExit</code>).</li>
</ul>
<table>
<tr><th>Use a built-in when</th><th>Create a custom one when</th></tr>
<tr><td>the problem is generic (bad value, bad type)</td><td>the problem belongs to your domain (insufficient funds, invalid order state)</td></tr>
<tr><td>callers do not need to tell it apart</td><td>callers must react differently or catch only your errors</td></tr>
</table>`,
      examples: [
        {
          title: "A custom exception for a bank account",
          code: String.raw`class BankError(Exception):
    """Base class for bank problems."""

class InsufficientFundsError(BankError):
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        super().__init__(f"Cannot withdraw {amount}; balance is only {balance}")

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFundsError(balance, amount)
    return balance - amount

try:
    print(withdraw(100, 30))
    print(withdraw(70, 500))
except BankError as e:      # catches the child via the parent
    print("Bank error:", e)
    print("Short by", e.amount - e.balance)

print(issubclass(InsufficientFundsError, Exception))
print(InsufficientFundsError.__mro__)`,
          explanation: `<p>The first withdrawal prints <code>70</code>. The second raises our custom exception, caught through the parent <code>BankError</code>; it prints the message and "Short by 430". <code>__mro__</code> shows the chain: InsufficientFundsError, BankError, Exception, BaseException, object.</p>`
        },
        {
          title: "Exploring the hierarchy",
          code: String.raw`for exc in [ZeroDivisionError, KeyError, FileNotFoundError, ValueError]:
    chain = [c.__name__ for c in exc.__mro__]
    print(" -> ".join(chain))

try:
    [1, 2, 3][10]
except LookupError as e:     # parent of IndexError
    print("Caught as LookupError:", type(e).__name__)`,
          explanation: `<p>Prints each class's inheritance chain, e.g. <code>ZeroDivisionError -> ArithmeticError -> Exception -> BaseException -> object</code>. The <code>IndexError</code> is caught by its parent <code>LookupError</code>.</p>`
        },
        {
          title: "A base exception for a whole application",
          code: String.raw`class ShopError(Exception):
    """Base class for all shop errors."""

class OutOfStockError(ShopError):
    def __init__(self, item, requested, available):
        self.item = item
        self.requested = requested
        self.available = available
        super().__init__(f"{item}: wanted {requested}, only {available} left")

class UnknownItemError(ShopError):
    pass

stock = {"pen": 5, "book": 2}

def buy(item, qty):
    if item not in stock:
        raise UnknownItemError(f"no such item: {item}")
    if qty > stock[item]:
        raise OutOfStockError(item, qty, stock[item])
    stock[item] -= qty
    return f"bought {qty} {item}"

for order in [("pen", 2), ("book", 5), ("lamp", 1)]:
    try:
        print(buy(*order))
    except OutOfStockError as e:
        print("Out of stock:", e, "| short by", e.requested - e.available)
    except ShopError as e:
        print("Shop problem:", e)`,
          explanation: `<p>Handlers can use attributes (<code>e.requested</code>, <code>e.available</code>) instead of parsing text. Output: <code>bought 2 pen</code>; <code>Out of stock: book: wanted 5, only 2 left | short by 3</code>; <code>Shop problem: no such item: lamp</code>. The last clause catches any other <code>ShopError</code> via the base class.</p>`
        }
      ]
    },
    {
      title: "Assertions (assert)",
      theory: `<p>An <strong>assertion</strong> is a sanity check for conditions that <em>must</em> be true. Syntax: <code>assert condition, "optional message"</code>. If the condition is false, Python raises <code>AssertionError</code>.</p>
<ul>
<li>Use assert to catch <em>programmer mistakes</em> and logical errors during development.</li>
<li>Do <strong>not</strong> use it to validate user input &ndash; assertions can be disabled with <code>python -O</code>. Use <code>raise</code> for that.</li>
<li>Great for checking function results in simple tests.</li>
</ul><h4>assert vs raise</h4>
<table>
<tr><th></th><th><code>assert</code></th><th><code>raise</code></th></tr>
<tr><td>Purpose</td><td>Check programmer assumptions (bugs)</td><td>Report bad input or states to callers</td></tr>
<tr><td>Can be switched off?</td><td>Yes, with <code>python -O</code></td><td>No</td></tr>
<tr><td>Typical use</td><td>Internal checks, tests, invariants</td><td>Validating user data, public APIs</td></tr>
</table>
<p>Important pitfall: <code>assert (x &gt; 0, "message")</code> with parentheses around both parts creates a non-empty tuple, which is <em>always true</em> &ndash; the assertion can never fail (Python warns about it). Write <code>assert x &gt; 0, "message"</code>.</p>
<p>Never put code with side effects inside an assert (e.g. <code>assert items.pop()</code>) &ndash; it disappears when assertions are disabled.</p>`,
      examples: [
        {
          title: "Using assert to test a function",
          code: String.raw`def average(numbers):
    assert len(numbers) > 0, "list must not be empty"
    return sum(numbers) / len(numbers)

assert average([10, 20]) == 15
print("Test 1 passed")

try:
    average([])
except AssertionError as e:
    print("AssertionError:", e)

try:
    assert 2 + 2 == 5, "math is broken"
except AssertionError as e:
    print("Caught:", e)`,
          explanation: `<p>The first assert passes silently, so "Test 1 passed" prints. Calling <code>average([])</code> fails the assertion inside, printing <code>AssertionError: list must not be empty</code>. The last one prints <code>Caught: math is broken</code>.</p>`
        },
        {
          title: "Assertions as safety nets",
          code: String.raw`def apply_discount(price, percent):
    assert 0 <= percent <= 100, "percent must be between 0 and 100"
    result = price * (1 - percent / 100)
    assert result <= price, "a discount must not raise the price"
    return result

print(apply_discount(200, 25))

try:
    apply_discount(200, 150)
except AssertionError as e:
    print("Bug caught:", e)`,
          explanation: `<p>A valid discount prints <code>150.0</code>. A percent of 150 breaks the first assertion, so the caller gets <code>Bug caught: percent must be between 0 and 100</code>. Here the asserts document and check assumptions made by the programmer; user-facing validation should still use <code>raise</code>.</p>`
        },
        {
          title: "Common mistake: assert with a tuple",
          code: String.raw`import warnings

x = -5
with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    exec("assert (x > 0, 'x must be positive')")   # always true: a non-empty tuple
print("tuple assert passed silently; warning raised:", len(caught) == 1)

try:
    assert x > 0, "x must be positive"             # correct form
except AssertionError as e:
    print("Correct assert caught:", e)

print(bool((False, "msg")))`,
          explanation: `<p>The tuple form never fails (<code>bool((False, "msg"))</code> is <code>True</code>), and Python emits a <code>SyntaxWarning</code> that we capture. Output: <code>tuple assert passed silently; warning raised: True</code>, <code>Correct assert caught: x must be positive</code>, <code>True</code>.</p>`
        }
      ]
    },
    {
      title: "Logging Instead of print()",
      theory: `<p><code>print()</code> is fine for learning, but real programs use the <code>logging</code> module to record what happened, especially errors. Advantages: <strong>severity levels</strong>, timestamps and source names in every message, one place to switch output on/off, and the ability to send messages to the screen, a file or a server.</p>
<table>
<tr><th>Level</th><th>Number</th><th>Typical use</th></tr>
<tr><td><code>DEBUG</code></td><td>10</td><td>Detailed diagnostics for developers</td></tr>
<tr><td><code>INFO</code></td><td>20</td><td>Normal events ("server started")</td></tr>
<tr><td><code>WARNING</code></td><td>30</td><td>Something unexpected, but working (default threshold)</td></tr>
<tr><td><code>ERROR</code></td><td>40</td><td>An operation failed</td></tr>
<tr><td><code>CRITICAL</code></td><td>50</td><td>The program may not continue</td></tr>
</table>
<ul>
<li>A <strong>logger</strong> (<code>logging.getLogger(name)</code>) creates records; a <strong>handler</strong> sends them somewhere (<code>StreamHandler</code>, <code>FileHandler</code>); a <strong>formatter</strong> decides how they look.</li>
<li>Messages below the logger's level are dropped. The default level is <code>WARNING</code>.</li>
<li>Inside <code>except</code> use <code>logger.exception("what failed")</code> &ndash; it logs at ERROR level <em>and</em> includes the traceback.</li>
<li>Prefer lazy formatting <code>logger.info("user %s logged in", name)</code> over f-strings, so the text is built only if the message is emitted.</li>
</ul>
<p>Common mistake: calling <code>logging.basicConfig()</code> twice &ndash; only the first call has an effect.</p>`,
      examples: [
        {
          title: "Levels and a custom format",
          code: String.raw`import logging, sys

logger = logging.getLogger("demo")
logger.setLevel(logging.INFO)
logger.propagate = False
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(logging.Formatter("%(levelname)s:%(name)s:%(message)s"))
logger.addHandler(handler)

logger.debug("hidden: below INFO")
logger.info("server started on port %d", 8080)
logger.warning("disk almost full")
logger.error("could not save %s", "report.txt")
logger.setLevel(logging.ERROR)
logger.warning("this warning is now hidden")
logger.critical("shutting down")`,
          explanation: `<p>With the threshold at INFO, the DEBUG line is dropped. Output: <code>INFO:demo:server started on port 8080</code>, <code>WARNING:demo:disk almost full</code>, <code>ERROR:demo:could not save report.txt</code>. After raising the threshold to ERROR, the warning is hidden, but <code>CRITICAL:demo:shutting down</code> appears.</p>`
        },
        {
          title: "Logging a handled exception",
          code: String.raw`import logging, sys

log = logging.getLogger("calc")
log.setLevel(logging.INFO)
log.propagate = False
h = logging.StreamHandler(sys.stdout)
h.setFormatter(logging.Formatter("[%(levelname)s] %(message)s"))
log.addHandler(h)

def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        log.error("division by zero with a=%s, b=%s", a, b)
        return None

print(divide(10, 4))
print(divide(1, 0))
print("program continues")`,
          explanation: `<p>The program keeps running, but the failure is recorded: <code>2.5</code>, then <code>[ERROR] division by zero with a=1, b=0</code>, then <code>None</code> and <code>program continues</code>. In real code <code>log.exception(...)</code> would add the traceback too.</p>`
        },
        {
          title: "Logging to a file",
          code: String.raw`import logging

logger = logging.getLogger("filelog")
logger.setLevel(logging.DEBUG)
fh = logging.FileHandler("app.log")
fh.setFormatter(logging.Formatter("%(levelname)s - %(message)s"))
logger.addHandler(fh)

logger.info("job started")
logger.error("job failed")
fh.close()
logger.removeHandler(fh)

with open("app.log") as f:
    print(f.read())`,
          explanation: `<p>The handler writes each record into <code>app.log</code>. Reading it back shows two lines: <code>INFO - job started</code> and <code>ERROR - job failed</code>. Always close (or remove) file handlers when you are done.</p>`
        }
      ]
    },
    {
      title: "Built-in Exceptions, Best Practices and Exception Groups",
      theory: `<h4>Common built-in exceptions</h4>
<table>
<tr><th>Exception</th><th>Typical cause</th></tr>
<tr><td><code>ValueError</code></td><td><code>int("abc")</code>, <code>math.sqrt(-1)</code></td></tr>
<tr><td><code>TypeError</code></td><td><code>"a" + 1</code>, calling a non-function</td></tr>
<tr><td><code>NameError</code></td><td>using an undefined variable</td></tr>
<tr><td><code>IndexError</code></td><td><code>[1, 2][5]</code></td></tr>
<tr><td><code>KeyError</code></td><td><code>{}["x"]</code></td></tr>
<tr><td><code>AttributeError</code></td><td><code>(5).upper()</code></td></tr>
<tr><td><code>ZeroDivisionError</code></td><td><code>1 / 0</code>, <code>5 % 0</code></td></tr>
<tr><td><code>FileNotFoundError</code></td><td><code>open("missing.txt")</code></td></tr>
<tr><td><code>ImportError</code> / <code>ModuleNotFoundError</code></td><td>importing a missing module</td></tr>
<tr><td><code>StopIteration</code></td><td><code>next()</code> on an exhausted iterator</td></tr>
<tr><td><code>RecursionError</code></td><td>function calls itself forever</td></tr>
<tr><td><code>KeyboardInterrupt</code></td><td>user pressed Ctrl+C</td></tr>
</table>
<h4>Best practices</h4>
<ul>
<li>Catch the <strong>most specific</strong> exception you can handle meaningfully.</li>
<li>Never write an empty <code>except: pass</code> &ndash; at least log the error.</li>
<li>Keep <code>try</code> blocks small; put follow-up code in <code>else</code>.</li>
<li>Use <code>finally</code> or <code>with</code> for cleanup.</li>
<li>Raise exceptions early, with clear messages; do not return error codes.</li>
<li>Do not use exceptions as ordinary flow control for common cases.</li>
</ul>
<h4>Anti-patterns</h4>
<table>
<tr><th>Bad</th><th>Better</th></tr>
<tr><td><code>except:</code> / <code>except Exception: pass</code></td><td>catch specific errors; log or re-raise</td></tr>
<tr><td>Huge <code>try</code> around 50 lines</td><td>wrap only the risky line</td></tr>
<tr><td>Catching and printing, then continuing with bad data</td><td>return, re-raise or use a default deliberately</td></tr>
<tr><td><code>raise Exception("error")</code></td><td>a specific class with a clear message</td></tr>
</table>
<h4>Exception groups (Python 3.11+)</h4>
<p>When several things fail at once (for example many tasks running together), Python can bundle exceptions in an <code>ExceptionGroup</code>. The <code>except*</code> syntax handles each kind separately; each clause receives a sub-group of the matching exceptions.</p>`,
      examples: [
        {
          title: "Triggering common exceptions on purpose",
          code: String.raw`tests = {
    "ValueError": "int('abc')",
    "TypeError": "'a' + 1",
    "NameError": "undefined_variable",
    "IndexError": "[1, 2][5]",
    "KeyError": "{'a': 1}['b']",
    "AttributeError": "(5).upper()",
    "ZeroDivisionError": "1 / 0",
    "StopIteration": "next(iter([]))",
    "ModuleNotFoundError": "__import__('no_such_module')",
}
for expected, code in tests.items():
    try:
        eval(code)
    except Exception as e:
        print(f"{code:30} -> {type(e).__name__}", type(e).__name__ == expected)`,
          explanation: `<p>Each expression is evaluated and the exception class name is printed; the trailing <code>True</code> confirms it matches the name in our table (all nine lines end with <code>True</code>). Use this as a quick reference of what causes what.</p>`
        },
        {
          title: "Anti-pattern versus best practice",
          code: String.raw`import json

def load_bad(text):
    try:
        return json.loads(text)
    except:                      # hides everything, even typos
        pass                     # returns None silently

def load_good(text, default=None):
    try:
        return json.loads(text)
    except json.JSONDecodeError as e:
        print("Invalid JSON at position", e.pos)
        return default

print(load_bad("{oops"))
print(load_good("{oops", default={}))
print(load_good('{"ok": true}'))`,
          explanation: `<p>The bad version returns <code>None</code> with no explanation. The good version catches only <code>JSONDecodeError</code>, reports the position, and returns an explicit default. Output: <code>None</code>; <code>Invalid JSON at position 1</code> then <code>{}</code>; and <code>{'ok': True}</code>.</p>`
        },
        {
          title: "ExceptionGroup and except*",
          code: String.raw`def validate(record):
    problems = []
    if not record.get("name"):
        problems.append(ValueError("name is missing"))
    if not isinstance(record.get("age"), int):
        problems.append(TypeError("age must be an integer"))
    if problems:
        raise ExceptionGroup("invalid record", problems)
    return "valid"

try:
    validate({"age": "x"})
except* ValueError as eg:
    print("value problems:", [str(e) for e in eg.exceptions])
except* TypeError as eg:
    print("type problems:", [str(e) for e in eg.exceptions])

print(validate({"name": "Asha", "age": 30}))`,
          explanation: `<p>Both problems are collected and raised together. Each <code>except*</code> clause runs for its own kind: <code>value problems: ['name is missing']</code> and <code>type problems: ['age must be an integer']</code>. The valid record then prints <code>valid</code>. This syntax needs Python 3.11 or newer (Pyodide uses 3.12).</p>`
        }
      ]
    }
  ],
  exercises: [
    {
      title: "[Types of errors] Classify the error",
      problem: `<p>For each snippet string below, say which kind of problem it produces: print <code>"syntax"</code> if it cannot even be compiled, otherwise run it and print the exception name, or <code>"logical"</code> if it runs but gives a wrong answer for "sum of 1 to 5 should be 15". Use <code>compile()</code> and <code>exec()</code>.</p>`,
      starter: String.raw`snippets = [
    "print('hi'",
    "x = 10 / 0",
    "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
    "int('x1')",
]
# write your code here
`,
      hint: `<p>Wrap <code>compile(code, "s", "exec")</code> in try/except <code>SyntaxError</code>, then <code>exec</code> in another try. For the third snippet compare the printed total to 15 yourself and report "logical".</p>`,
      solution: String.raw`snippets = [
    "print('hi'",
    "x = 10 / 0",
    "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
    "int('x1')",
]
for i, code in enumerate(snippets, 1):
    try:
        compiled = compile(code, "snippet", "exec")
    except SyntaxError:
        print(i, "syntax")
        continue
    try:
        exec(compiled, {})
    except Exception as e:
        print(i, type(e).__name__)
    else:
        print(i, "ran without error -> logical (range(1, 5) misses 5)")`
    },
    {
      title: "[try/except] Safe division",
      problem: `<p>Write a function <code>safe_divide(a, b)</code> that returns <code>a / b</code>, or prints "Cannot divide by zero" and returns <code>None</code> when <code>b</code> is 0. Test with (10, 2) and (5, 0).</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Use <code>try</code> / <code>except ZeroDivisionError</code>.</p>`,
      solution: String.raw`def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        print("Cannot divide by zero")
        return None

print(safe_divide(10, 2))
print(safe_divide(5, 0))`
    },
    {
      title: "[try/except] Parse an integer",
      problem: `<p>Given the list <code>["10", "abc", "30", "4.5", "50"]</code>, convert each item to <code>int</code>. Skip invalid ones (print a message), and print the sum of the valid numbers.</p>`,
      starter: String.raw`data = ["10", "abc", "30", "4.5", "50"]
# write your code here
`,
      hint: `<p>Loop, try <code>int(item)</code>, catch <code>ValueError</code>, and keep a running total.</p>`,
      solution: String.raw`data = ["10", "abc", "30", "4.5", "50"]
total = 0
for item in data:
    try:
        total += int(item)
    except ValueError:
        print("Skipping invalid value:", item)
print("Sum:", total)`
    },
    {
      title: "[Multiple except] Multiple except blocks",
      problem: `<p>Write <code>get_item(seq, index)</code> that returns <code>seq[index]</code>. Handle <code>IndexError</code> (print "Index out of range"), <code>TypeError</code> (print "Index must be an integer") and any other <code>Exception</code>. Test with a list and the indexes 1, 10 and "a".</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>List the specific except blocks first and <code>except Exception</code> last.</p>`,
      solution: String.raw`def get_item(seq, index):
    try:
        return seq[index]
    except IndexError:
        print("Index out of range")
    except TypeError:
        print("Index must be an integer")
    except Exception as e:
        print("Unexpected error:", e)

items = ["a", "b", "c"]
print(get_item(items, 1))
get_item(items, 10)
get_item(items, "a")`
    },
    {
      title: "[Find the bug] Wrong order of except blocks",
      problem: `<p>This code is meant to print "Not a number" for bad text and "Too small" for numbers below 10, but both messages are wrong. Find and fix the bugs. Expected output for the inputs <code>"abc"</code> and <code>"5"</code> and <code>"50"</code>: <code>Not a number</code>, <code>Too small</code>, <code>OK 50</code>.</p>`,
      starter: String.raw`def check(text):
    try:
        n = int(text)
        if n < 10:
            raise ArithmeticError("Too small")
        print("OK", n)
    except Exception:
        print("Something failed")
    except ValueError:
        print("Not a number")
    except ArithmeticError as e:
        print(e)

for t in ["abc", "5", "50"]:
    check(t)
`,
      hint: `<p>Specific handlers must come before <code>except Exception</code>. Python picks the first matching clause.</p>`,
      solution: String.raw`def check(text):
    try:
        n = int(text)
        if n < 10:
            raise ArithmeticError("Too small")
        print("OK", n)
    except ValueError:
        print("Not a number")
    except ArithmeticError as e:
        print(e)
    except Exception:
        print("Something failed")

for t in ["abc", "5", "50"]:
    check(t)`
    },
    {
      title: "[else/finally] else and finally",
      problem: `<p>Write a loop over the values <code>["8", "zero", "0"]</code>. For each, compute <code>100 / int(value)</code>. Print the result in an <code>else</code> block, handle <code>ValueError</code> and <code>ZeroDivisionError</code> with messages, and always print "Done with value" in <code>finally</code>.</p>`,
      starter: String.raw`values = ["8", "zero", "0"]
# write your code here
`,
      hint: `<p>Put the conversion and division in <code>try</code>; the printing of the result goes in <code>else</code>.</p>`,
      solution: String.raw`values = ["8", "zero", "0"]
for v in values:
    try:
        result = 100 / int(v)
    except ValueError:
        print(v, "is not a number")
    except ZeroDivisionError:
        print("Cannot divide by zero")
    else:
        print("Result:", result)
    finally:
        print("Done with value", v)`
    },
    {
      title: "[else/finally] Predict the output",
      problem: `<p>Without running it, work out what this program prints, then write your prediction in the <code>expected</code> list and compare it with the real output using <code>assert</code>.</p>`,
      starter: String.raw`def f():
    out = []
    try:
        out.append("try")
        return out
    finally:
        out.append("finally")

def g(x):
    try:
        1 / x
    except ZeroDivisionError:
        return "zero"
    else:
        return "ok"
    finally:
        print("cleanup", x)

expected = []          # fill in: result of f(), then g(0), then g(2)
actual = [f(), g(0), g(2)]
print(actual)
`,
      hint: `<p>In <code>f</code>, the list is returned by reference, so <code>finally</code> still modifies it. <code>g</code> prints "cleanup" before returning its value; the two print lines come first.</p>`,
      solution: String.raw`def f():
    out = []
    try:
        out.append("try")
        return out
    finally:
        out.append("finally")

def g(x):
    try:
        1 / x
    except ZeroDivisionError:
        return "zero"
    else:
        return "ok"
    finally:
        print("cleanup", x)

expected = [["try", "finally"], "zero", "ok"]
actual = [f(), g(0), g(2)]
print(actual)
assert actual == expected
# printed: cleanup 0, cleanup 2, then [['try', 'finally'], 'zero', 'ok']`
    },
    {
      title: "[raise] Validate a password",
      problem: `<p>Write <code>check_password(pw)</code> that raises <code>ValueError</code> with a clear message if the password is shorter than 8 characters or has no digit. Otherwise it returns "OK". Test with "abc", "abcdefgh" and "abcdefg1", catching the errors and printing them.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Use <code>len(pw)</code> and <code>any(ch.isdigit() for ch in pw)</code>, then <code>raise ValueError("...")</code>.</p>`,
      solution: String.raw`def check_password(pw):
    if len(pw) < 8:
        raise ValueError("Password must be at least 8 characters")
    if not any(ch.isdigit() for ch in pw):
        raise ValueError("Password must contain a digit")
    return "OK"

for p in ["abc", "abcdefgh", "abcdefg1"]:
    try:
        print(p, "->", check_password(p))
    except ValueError as e:
        print(p, "-> Error:", e)`
    },
    {
      title: "[Custom exceptions] Custom exception",
      problem: `<p>Create a custom exception <code>NegativeNumberError</code> (subclass of <code>Exception</code>). Write <code>square_root(n)</code> that raises it for negative numbers and otherwise returns <code>n ** 0.5</code>. Test with 16 and -4.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p><code>class NegativeNumberError(Exception): pass</code> is enough, but you may add a message.</p>`,
      solution: String.raw`class NegativeNumberError(Exception):
    pass

def square_root(n):
    if n < 0:
        raise NegativeNumberError(f"{n} is negative")
    return n ** 0.5

for value in [16, -4]:
    try:
        print(square_root(value))
    except NegativeNumberError as e:
        print("Error:", e)`
    },
    {
      title: "[Hierarchy] Exception hierarchy",
      problem: `<p>For each of <code>ZeroDivisionError</code>, <code>KeyError</code>, <code>IndexError</code> and <code>FileNotFoundError</code>, print its name and whether it is a subclass of <code>ArithmeticError</code>, <code>LookupError</code> and <code>OSError</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p>Use <code>issubclass(cls, Parent)</code> in a loop.</p>`,
      solution: String.raw`classes = [ZeroDivisionError, KeyError, IndexError, FileNotFoundError]
parents = [ArithmeticError, LookupError, OSError]
for c in classes:
    flags = {p.__name__: issubclass(c, p) for p in parents}
    print(c.__name__, flags)`
    },
    {
      title: "[Chaining] Wrap a low-level error",
      problem: `<p>Write <code>load_user(users, uid)</code> that looks up <code>users[uid]</code>. If the key is missing, raise your own <code>UserNotFoundError</code> (subclass of <code>Exception</code>) <em>from</em> the original <code>KeyError</code>. Test it and print the message and the type of <code>__cause__</code>.</p>`,
      starter: String.raw`users = {1: "Asha", 2: "Ben"}
# write your code here
`,
      hint: `<p><code>except KeyError as e: raise UserNotFoundError(f"user {uid} not found") from e</code></p>`,
      solution: String.raw`class UserNotFoundError(Exception):
    pass

users = {1: "Asha", 2: "Ben"}

def load_user(users, uid):
    try:
        return users[uid]
    except KeyError as e:
        raise UserNotFoundError(f"user {uid} not found") from e

print(load_user(users, 1))
try:
    load_user(users, 9)
except UserNotFoundError as e:
    print(e, "| cause:", type(e.__cause__).__name__)`
    },
    {
      title: "[Retry pattern] Retry until valid",
      problem: `<p>Simulate user input with the list <code>attempts = ["abc", "-3", "12"]</code>. Loop through the attempts; an attempt is valid if it converts to an integer that is positive. Print an error for each invalid attempt (use <code>raise</code> for the negative case) and stop at the first valid one, printing "Accepted: 12".</p>`,
      starter: String.raw`attempts = ["abc", "-3", "12"]
# write your code here
`,
      hint: `<p>Inside <code>try</code>: convert, then <code>if n &lt;= 0: raise ValueError(...)</code>. Use <code>else: break</code>.</p>`,
      solution: String.raw`attempts = ["abc", "-3", "12"]
for text in attempts:
    try:
        n = int(text)
        if n <= 0:
            raise ValueError("number must be positive")
    except ValueError as e:
        print("Invalid:", text, "-", e)
    else:
        print("Accepted:", n)
        break`
    },
    {
      title: "[Logging] Log instead of print",
      problem: `<p>Create a logger named <code>"orders"</code> that writes to standard output in the format <code>LEVEL: message</code> with level INFO. Write <code>process(qty)</code> that logs INFO "processing N items" and, for qty &lt;= 0, logs ERROR "invalid quantity: N" and returns False; otherwise returns True. Call it with 3 and 0.</p>`,
      starter: String.raw`import logging, sys
# write your code here
`,
      hint: `<p>Use <code>getLogger</code>, <code>StreamHandler(sys.stdout)</code>, <code>Formatter("%(levelname)s: %(message)s")</code>, and set <code>logger.propagate = False</code>.</p>`,
      solution: String.raw`import logging, sys

logger = logging.getLogger("orders")
logger.setLevel(logging.INFO)
logger.propagate = False
h = logging.StreamHandler(sys.stdout)
h.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))
logger.addHandler(h)

def process(qty):
    logger.info("processing %d items", qty)
    if qty <= 0:
        logger.error("invalid quantity: %d", qty)
        return False
    return True

print(process(3))
print(process(0))`
    },
    {
      title: "[Context manager] Always print a closing message",
      problem: `<p>Using <code>contextlib.contextmanager</code>, write <code>section(name)</code> that prints <code>"[name] begin"</code> on entry and <code>"[name] end"</code> on exit, even if the block raises. Use it twice: once normally and once with a block that raises <code>ValueError</code> (catch it outside).</p>`,
      starter: String.raw`from contextlib import contextmanager
# write your code here
`,
      hint: `<p>Print the begin message, then <code>try: yield</code> and <code>finally:</code> print the end message.</p>`,
      solution: String.raw`from contextlib import contextmanager

@contextmanager
def section(name):
    print(f"[{name}] begin")
    try:
        yield
    finally:
        print(f"[{name}] end")

with section("A"):
    print("doing work")

try:
    with section("B"):
        raise ValueError("oops")
except ValueError as e:
    print("caught", e)`
    },
    {
      title: "[assert] Assertions and chained handling",
      problem: `<p>Write <code>grade(score)</code> that asserts <code>0 &lt;= score &lt;= 100</code> (message "score out of range") and returns "A" for 90+, "B" for 80+, "C" for 70+, else "F". Call it for 95, 72 and 130, catching <code>AssertionError</code> and printing its message. Also write a small function using <code>raise ... from</code> that wraps a <code>KeyError</code> from a dict lookup into a <code>RuntimeError</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<p><code>assert 0 &lt;= score &lt;= 100, "score out of range"</code>. For chaining: <code>except KeyError as e: raise RuntimeError("...") from e</code>.</p>`,
      solution: String.raw`def grade(score):
    assert 0 <= score <= 100, "score out of range"
    if score >= 90:
        return "A"
    if score >= 80:
        return "B"
    if score >= 70:
        return "C"
    return "F"

for s in [95, 72, 130]:
    try:
        print(s, "->", grade(s))
    except AssertionError as e:
        print(s, "-> AssertionError:", e)

def get_config(cfg, key):
    try:
        return cfg[key]
    except KeyError as e:
        raise RuntimeError(f"Missing config: {key}") from e

try:
    get_config({"host": "x"}, "port")
except RuntimeError as e:
    print(e, "| cause:", repr(e.__cause__))`
    },
    {
      title: "[Mini project] Safe calculator",
      problem: `<p>Write <code>calculate(expr)</code> that takes strings like <code>"12 + 3"</code>, <code>"8 / 0"</code>, <code>"4 ^ 2"</code>, <code>"x * 3"</code>, <code>"5 +"</code> and returns the numeric result of <code>+ - * /</code>. Raise a custom <code>CalcError</code> (with a clear message) for: wrong format, non-numeric operands, unknown operator and division by zero. Run it over the six sample expressions and print either the result or "Error: message" for each.</p>`,
      starter: String.raw`class CalcError(Exception):
    pass

exprs = ["12 + 3", "8 / 0", "4 ^ 2", "x * 3", "5 +", "7 / 2"]
# write your code here
`,
      hint: `<p>Use <code>parts = expr.split()</code>; check <code>len(parts) == 3</code>. Convert operands in try/except ValueError and raise <code>CalcError(...) from None</code>. Catch <code>ZeroDivisionError</code> around the division and re-raise as <code>CalcError</code>.</p>`,
      solution: String.raw`class CalcError(Exception):
    pass

def calculate(expr):
    parts = expr.split()
    if len(parts) != 3:
        raise CalcError(f"expected 'a op b', got {expr!r}")
    left, op, right = parts
    try:
        a, b = float(left), float(right)
    except ValueError:
        raise CalcError(f"operands must be numbers: {left!r}, {right!r}") from None
    if op == "+":
        return a + b
    if op == "-":
        return a - b
    if op == "*":
        return a * b
    if op == "/":
        try:
            return a / b
        except ZeroDivisionError:
            raise CalcError("cannot divide by zero") from None
    raise CalcError(f"unknown operator {op!r}")

exprs = ["12 + 3", "8 / 0", "4 ^ 2", "x * 3", "5 +", "7 / 2"]
for e in exprs:
    try:
        print(e, "=", calculate(e))
    except CalcError as err:
        print(e, "-> Error:", err)`
    }
  ]
});
