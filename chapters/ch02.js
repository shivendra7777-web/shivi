registerChapter({
    id: 2,
    title: "Variables and Data Types",
    topics: [
    {
    title: "Variables, assignment, and naming rules",
    theory: `<p>Assignment binds a name to an object: Python evaluates the right side, then makes the left-side name refer to the result. There is no separate declaration statement. Reassignment changes what a name refers to, not a typed storage box. Names are case-sensitive, use letters, digits, and underscores, cannot start with a digit, and cannot be keywords. Descriptive <code>snake_case</code> names improve readability.</p><p>Unpacking assigns corresponding values, such as <code>width, height = 4, 7</code>. Chained assignment like <code>a = b = []</code> makes both names refer to one mutable list, which can surprise when either is changed. Constants are conventions rather than enforced declarations: uppercase names such as <code>MAX_RETRIES</code> signal that code should not reassign them.</p><table border="1" cellpadding="4"><tr><th>Pattern</th><th>Meaning</th><th>Caution</th></tr><tr><td><code>x = 3</code></td><td>Bind x to an integer</td><td>Assignment is not equality</td></tr><tr><td><code>a, b = 1, 2</code></td><td>Unpack two values</td><td>Value count must match</td></tr><tr><td><code>PI = 3.14159</code></td><td>Constant by convention</td><td>Can still be reassigned</td></tr></table><p>Use <code>==</code> for comparison. Python names are references, so understanding whether two names point to the same mutable object prevents many bugs.</p>`,
    examples: [
    {
    title: "Assign and reassign a name",
    code: String.raw`score = 10
print(score)
score = score + 5
print(score)`,
    explanation: `The first assignment binds <code>score</code> to 10. The next expression reads the old value, adds 5, and binds the name to 15. Output: <code>10</code> and then <code>15</code>.`
  },
    {
    title: "Unpack several values",
    code: String.raw`first, second, third = "red", "green", "blue"
print(first, second, third)`,
    explanation: `Unpacking assigns the three right-side values to the three names in order. The output is <code>red green blue</code>.`
  },
    {
    title: "Write a conventional constant",
    code: String.raw`SECONDS_PER_MINUTE = 60
minutes = 4
print(minutes * SECONDS_PER_MINUTE)`,
    explanation: `Uppercase communicates that <code>SECONDS_PER_MINUTE</code> should be treated as a constant by convention. Python still permits reassignment. The calculation prints <code>240</code>.`
  }
  ]
  },
    {
    title: "Built-in numeric types",
    theory: `<p>Python's main numeric types are <code>int</code>, <code>float</code>, <code>complex</code>, and <code>bool</code>. An integer represents a whole number with arbitrary precision subject to available memory. A float is a binary floating-point approximation, suitable for many measurements but not exact decimal currency. Complex numbers store real and imaginary parts and use <code>j</code>. Booleans have values <code>True</code> and <code>False</code>; they are a distinct type even though they behave like 1 and 0 in some arithmetic.</p><table border="1" cellpadding="4"><tr><th>Type</th><th>Example</th><th>Typical use</th></tr><tr><td><code>int</code></td><td><code>42</code></td><td>Counts and exact whole values</td></tr><tr><td><code>float</code></td><td><code>3.5</code></td><td>Approximate measurements</td></tr><tr><td><code>complex</code></td><td><code>2 + 3j</code></td><td>Imaginary components</td></tr><tr><td><code>bool</code></td><td><code>True</code></td><td>Conditions and logic</td></tr></table><p>Arithmetic can promote integers to floats, such as <code>5 + 0.5</code>. Use <code>type(value)</code> to inspect type. <code>id(value)</code> reports identity during an object's lifetime, not a stable application key. Be cautious comparing floats exactly because their binary representations may be approximate.</p>`,
    examples: [
    {
    title: "Inspect numeric values",
    code: String.raw`whole = 12
fraction = 2.5
is_ready = True
complex_value = 2 + 3j
print(type(whole).__name__, type(fraction).__name__)
print(type(is_ready).__name__, complex_value.real, complex_value.imag)`,
    explanation: `The <code>type</code> calls identify the values as <code>int</code>, <code>float</code>, and <code>bool</code>. A complex number exposes its real and imaginary parts; output ends with <code>2.0 3.0</code>.`
  },
    {
    title: "Calculate with a complex number",
    code: String.raw`z = 1 + 2j
result = z * z
print(result)`,
    explanation: `Python supports arithmetic on complex values. Squaring 1 + 2j gives -3 + 4j, printed as <code>(-3+4j)</code>.`
  }
  ]
  },
    {
    title: "Text, booleans, and checking values",
    theory: `<p><code>str</code> represents text in quotes; <code>bool</code> represents a truth value. A comparison such as <code>temperature &gt; 20</code> produces a boolean. Strings are immutable, so operations create new strings rather than changing the existing object. Two names can refer to the same object; <code>==</code> tests value equality, while <code>is</code> tests identity. Use identity for singletons such as <code>None</code>, not ordinary strings or numbers.</p><p><code>type(value)</code> is useful for learning and debugging. <code>id(value)</code> is unique only while the object exists; the implementation may reuse an identity later. Do not treat it as a persistent identifier. Print <code>type(value).__name__</code> for a readable type name.</p><table border="1" cellpadding="4"><tr><th>Expression</th><th>Question</th></tr><tr><td><code>a == b</code></td><td>Do these values compare equal?</td></tr><tr><td><code>a is b</code></td><td>Are these references the same object?</td></tr><tr><td><code>value is None</code></td><td>Is this the None singleton?</td></tr></table><p>Using <code>is</code> for strings or integers may seem to work because an implementation can reuse objects; that is not the equality rule. Use <code>==</code> for value comparisons.</p>`,
    examples: [
    {
    title: "Inspect a string and a condition",
    code: String.raw`language = "Python"
level = 1
is_beginner = level == 1
print(type(language).__name__)
print(is_beginner)`,
    explanation: `The string object's type name is <code>str</code>. Comparing <code>level</code> to 1 creates the boolean <code>True</code>, which is printed on the last line.`
  },
    {
    title: "Compare identity with equality",
    code: String.raw`left = [1, 2]
right = left
copy = [1, 2]
print(left == copy)
print(left is right)
print(left is copy)`,
    explanation: `All three lists have equal contents, so equality prints <code>True</code>. <code>right</code> refers to the same list as <code>left</code>, so identity is true for that pair. <code>copy</code> is a separate list, so the final identity check is false.`
  }
  ]
  },
    {
    title: "Type conversion and implicit conversion",
    theory: `<p>Python may implicitly promote numeric values; combining an integer and float yields a float. It does not generally guess that arbitrary text should become numeric. Explicit conversion uses constructors such as <code>int</code>, <code>float</code>, <code>str</code>, and <code>complex</code>. Converting a float with <code>int</code> truncates toward zero rather than rounding. Invalid numeric text raises <code>ValueError</code>.</p><p>String conversion and parsing differ: <code>str(12)</code> creates the text <code>"12"</code>; <code>int("12")</code> parses text into an integer. <code>bool("False")</code> is true because the string is non-empty; bool does not interpret the word. Parse yes/no choices explicitly. Never assume user-entered numeric text is valid.</p><table border="1" cellpadding="4"><tr><th>Operation</th><th>Result or caution</th></tr><tr><td><code>int(3.9)</code></td><td><code>3</code>, truncates toward zero</td></tr><tr><td><code>float("2.5")</code></td><td><code>2.5</code></td></tr><tr><td><code>int("two")</code></td><td>Raises <code>ValueError</code></td></tr><tr><td><code>bool("False")</code></td><td><code>True</code>, non-empty text</td></tr></table><p>Convert at a boundary and handle invalid input deliberately. Avoid silent truncation where rounding or exact decimals are important.</p>`,
    examples: [
    {
    title: "Implicit numeric conversion",
    code: String.raw`whole = 5
fraction = 0.5
result = whole + fraction
print(result)
print(type(result).__name__)`,
    explanation: `Adding an <code>int</code> and a <code>float</code> promotes the result to <code>float</code>. The output is <code>5.5</code> followed by <code>float</code>.`
  },
    {
    title: "Convert values explicitly",
    code: String.raw`text_number = "42"
number = int(text_number)
print(number + 8)
print(float("3.5"))`,
    explanation: `The string containing digits is explicitly converted to an integer, so adding 8 prints <code>50</code>. The second conversion prints <code>3.5</code>.`
  },
    {
    title: "Observe truncation",
    code: String.raw`print(int(3.9))
print(int(-3.9))
print(str(25) + " points")`,
    explanation: `Conversion from float to integer truncates toward zero, so the first two outputs are <code>3</code> and <code>-3</code>. Converting 25 to text allows concatenation, producing <code>25 points</code>.`
  }
  ]
  },
    {
    title: "Input, output, and formatted strings",
    theory: `<p><code>input(prompt)</code> displays a prompt and returns entered text as <code>str</code>, even when it looks numeric. Convert before arithmetic and validate conversion errors in an interactive program. This app opens a prompt box for input; fixed-value examples are easier to repeat. <code>print</code> displays values and by default separates arguments with spaces and ends with a newline.</p><p><code>sep</code> and <code>end</code> customize that behavior. <code>file</code> redirects output to a file-like object. F-strings insert expressions inside braces and support format specifications after a colon: <code>{price:.2f}</code> shows two decimal places. Formatting controls display, not stored precision.</p><table border="1" cellpadding="4"><tr><th>Option/specification</th><th>Effect</th></tr><tr><td><code>sep=" | "</code></td><td>Custom separator between values</td></tr><tr><td><code>end=""</code></td><td>No newline after print</td></tr><tr><td><code>,.2f</code></td><td>Grouping and two decimal places</td></tr><tr><td><code>.1%</code></td><td>Percent with one decimal place</td></tr></table><p>Do not concatenate numbers directly with strings; format them explicitly. Handle invalid text rather than converting blindly, and choose precision suitable for the audience.</p>`,
    examples: [
    {
    title: "Format values with an f-string",
    code: String.raw`name = "Sam"
completed = 4
total = 6
print(f"{name} completed {completed} of {total} lessons.")`,
    explanation: `The expressions inside braces are replaced with their values. The output is <code>Sam completed 4 of 6 lessons.</code>.`
  },
    {
    title: "Control decimal formatting",
    code: String.raw`price = 7.5
quantity = 3
total = price * quantity
currency = "$"
print(f"Total: {currency}{total:.2f}")`,
    explanation: `The expression inside braces is formatted to two decimal places. The output is <code>Total: $22.50</code>.`
  },
    {
    title: "Read and convert a value",
    code: String.raw`age_text = input("Enter your age: ")
age = int(age_text)
print(f"Next year you will be {age + 1}.")`,
    explanation: `The prompt box supplies text. <code>int</code> converts the entered digits to an integer, and the f-string prints the next age. For example, entering <code>20</code> produces <code>Next year you will be 21.</code>.`
  }
  ]
  },
    {
    title: "Mutability and Object References",
    theory: `<p>Mutability describes whether an object can change after creation. Integers, floats, booleans, strings, and tuples are immutable; lists, dictionaries, and sets are mutable. A variable is a name referring to an object. Assigning a mutable object to another name creates another reference to that same object, not an automatic copy.</p><table border="1" cellpadding="4"><tr><th>Immutable</th><th>Mutable</th><th>Effect of change</th></tr><tr><td><code>int</code>, <code>str</code>, <code>tuple</code></td><td><code>list</code>, <code>dict</code>, <code>set</code></td><td>Immutable operations create/rebind values; mutable operations can change a shared object</td></tr></table><p>Appending through one alias is visible through another. Rebinding one name to a new list does not change the other binding. A shallow copy duplicates the outer container but still shares nested objects; <code>copy.deepcopy</code> copies nested data too, when that is genuinely needed.</p><p>This explains the mutable default argument trap: default objects are created once when a function is defined. Use <code>None</code> as the default and create a fresh list inside. Prefer explicit copies when ownership matters; copying costs time and memory, so do not copy unnecessarily.</p>`,
    examples: [
    {
    title: "Two names, one mutable list",
    code: String.raw`first = [1, 2]
second = first
second.append(3)
print(first)
print(first is second)`,
    explanation: `Both names refer to one list, so output is <code>[1, 2, 3]</code> then <code>True</code>.`
  },
    {
    title: "Rebinding does not replace an alias",
    code: String.raw`left = ["a"]
right = left
left = left + ["b"]
print(left)
print(right)`,
    explanation: `Concatenation creates a new list bound to <code>left</code>. Output is <code>['a', 'b']</code> then <code>['a']</code>.`
  },
    {
    title: "Measure shallow object size",
    code: String.raw`import sys
values = [1, 2, 3]
print(sys.getsizeof(values) > 0)`,
    explanation: `The result is <code>True</code>. <code>sys.getsizeof</code> reports the shallow size of the list object in bytes; the exact size depends on the Python build and does not include the full size of referenced items.`
  }
  ]
  },
    {
    title: "Floating-Point Precision, Decimal, and Fractions",
    theory: `<p>Most decimal fractions, including 0.1, have no exact finite binary representation as a float, so arithmetic may produce tiny differences. This is normal representation behavior. Do not compare computed floats for exact equality when approximation is expected; use <code>math.isclose</code> with a tolerance based on the problem.</p><p>The built-in <code>round</code> returns a rounded value, with ties handled using round-half-to-even. Formatting with <code>:.2f</code> changes only display. For money use <code>decimal.Decimal</code> created from text or store integer cents. For exact rational values use <code>fractions.Fraction</code>.</p><table border="1" cellpadding="4"><tr><th>Type</th><th>Good fit</th><th>Example</th></tr><tr><td><code>float</code></td><td>Approximate measurements</td><td><code>0.1 + 0.2</code></td></tr><tr><td><code>Decimal</code></td><td>Base-ten decimal rules</td><td><code>Decimal("0.10")</code></td></tr><tr><td><code>Fraction</code></td><td>Exact rational arithmetic</td><td><code>Fraction(1, 3)</code></td></tr></table><p>Choose representation based on domain requirements. Do not build a Decimal from a float if exact decimal input matters; the float's approximation already exists.</p>`,
    examples: [
    {
    title: "Compare floats with a tolerance",
    code: String.raw`import math
result = 0.1 + 0.2
print(result == 0.3)
print(math.isclose(result, 0.3))`,
    explanation: `Exact equality prints <code>False</code>; tolerance-based comparison prints <code>True</code>.`
  },
    {
    title: "Use Decimal for exact decimal amounts",
    code: String.raw`from decimal import Decimal
first = Decimal("0.10")
second = Decimal("0.20")
print(first + second)`,
    explanation: `Constructed from decimal text, the sum is exactly <code>0.30</code>.`
  }
  ]
  },
    {
    title: "None and Optional Values",
    theory: `<p><code>None</code> is a singleton that represents absence of a value or a result that is unavailable. Its type is <code>NoneType</code>. A function without a return value returns None. It differs from zero, an empty string, an empty collection, and <code>False</code>, even though these can also be falsy.</p><p>Use <code>value is None</code> to test it; avoid equality when identity is intended. A function may use None to mean “not found” or “use default,” but document its meaning. Modern type hints can represent an optional value as <code>str | None</code> (or <code>Optional[str]</code> from typing).</p><table border="1" cellpadding="4"><tr><th>Value</th><th>Possible meaning</th><th>Explicit test</th></tr><tr><td><code>None</code></td><td>Missing result</td><td><code>x is None</code></td></tr><tr><td><code>0</code></td><td>Numeric zero</td><td><code>x == 0</code></td></tr><tr><td><code>""</code></td><td>Empty text</td><td><code>x == ""</code></td></tr><tr><td><code>[]</code></td><td>No list entries</td><td><code>not x</code></td></tr></table><p>Do not use a truthiness test when only None should trigger a fallback; zero and empty values can be legitimate data. Sentinel checks make intent explicit.</p>`,
    examples: [
    {
    title: "Distinguish None from zero",
    code: String.raw`values = [None, 0, "", False]
for value in values:
    print(value is None, bool(value))`,
    explanation: `The rows are <code>True False</code>, then <code>False False</code> for zero, empty text, and False. Only the first value is None.`
  },
    {
    title: "Return None when no match exists",
    code: String.raw`def find_even(numbers):
    for number in numbers:
        if number % 2 == 0:
            return number
    return None

print(find_even([1, 3, 8]))
print(find_even([1, 3]))`,
    explanation: `The first call returns <code>8</code>; the second finds no even value and returns <code>None</code>.`
  }
  ]
  },
    {
    title: "Input Validation and print Formatting Options",
    theory: `<p><code>input()</code> returns text. Robust programs validate text before converting it because conversion can raise <code>ValueError</code>. Attempt a conversion in a narrow try block, report invalid input clearly, and then check domain rules such as allowed ranges. Never use <code>eval</code> to parse user-provided numbers; it executes Python expressions.</p><p><code>print</code> supports <code>sep</code>, <code>end</code>, <code>file</code>, and <code>flush</code>. The separator appears between arguments, end replaces the default newline, and file redirects to a file-like object. F-string format specifications include <code>{amount:,.2f}</code> for grouping and two decimal places and <code>{ratio:.1%}</code> for a percentage.</p><table border="1" cellpadding="4"><tr><th>Option</th><th>Effect</th></tr><tr><td><code>sep=" | "</code></td><td>Custom separator</td></tr><tr><td><code>end=""</code></td><td>Stay on the same line</td></tr><tr><td><code>,.2f</code></td><td>Thousands separator and two decimals</td></tr><tr><td><code>.1%</code></td><td>Percentage with one decimal</td></tr></table><p>Examples use fixed text to remain repeatable in this app; input() opens a prompt if used. Handle cancellation and invalid values intentionally in interactive programs.</p>`,
    examples: [
    {
    title: "Validate fixed numeric text",
    code: String.raw`text = "27"
try:
    age = int(text)
except ValueError:
    print("Enter a whole number")
else:
    print(age >= 18)`,
    explanation: `The text parses as 27, so the else block prints <code>True</code> for the adult check.`
  },
    {
    title: "Format output with print options",
    code: String.raw`print("red", "green", "blue", sep=" | ")
print("Loading", end="...")
print("done")
amount = 1234.5
print(f"Amount: {amount:,.2f}")`,
    explanation: `Output is <code>red | green | blue</code>, <code>Loading...done</code>, and <code>Amount: 1,234.50</code>.`
  }
  ]
  }
  ],
    exercises: [
    {
    title: "[Variables] Create descriptive variables",
    problem: `<p>Assign a student's name to <code>student_name</code> and a lesson count to <code>lesson_count</code>. Print both values.</p>`,
    starter: String.raw`# assign values and print them
`,
    hint: `Create each name with <code>=</code>, then pass both names to <code>print</code>.`,
    solution: String.raw`student_name = "Ravi"
lesson_count = 5
print(student_name, lesson_count)`
  },
    {
    title: "[Assignment] Unpack a coordinate",
    problem: `<p>Assign the values 4 and 9 to variables <code>x</code> and <code>y</code> in one unpacking statement. Print the coordinate as <code>(4, 9)</code>.</p>`,
    starter: String.raw`# unpack the values
# print the coordinate
`,
    hint: `The right side can be <code>4, 9</code>; use <code>print(x, y)</code> or print a tuple.`,
    solution: String.raw`x, y = 4, 9
print((x, y))`
  },
    {
    title: "[Types] Explore types",
    problem: `<p>Create one integer, one float, one string, one boolean, and one complex number. Print the type name of each.</p>`,
    starter: String.raw`# create the values

# print each type name
`,
    hint: `Use <code>type(value).__name__</code> for a readable type name.`,
    solution: String.raw`count = 7
ratio = 2.5
label = "sample"
active = True
signal = 1 + 2j
print(type(count).__name__)
print(type(ratio).__name__)
print(type(label).__name__)
print(type(active).__name__)
print(type(signal).__name__)`
  },
    {
    title: "[Conversion] Convert minutes to seconds",
    problem: `<p>Start with the text <code>"12"</code>, convert it to an integer, multiply by 60, and print the number of seconds.</p>`,
    starter: String.raw`minutes_text = "12"
# convert, calculate, and print
`,
    hint: `Use <code>int(minutes_text)</code> before multiplying.`,
    solution: String.raw`minutes_text = "12"
minutes = int(minutes_text)
seconds = minutes * 60
print(seconds)`
  },
    {
    title: "[Identity] Show object identity",
    problem: `<p>Create a list named <code>original</code>, assign <code>alias</code> to that same list, and create a separate list named <code>separate</code> with the same contents. Print the results of equality and identity checks.</p>`,
    starter: String.raw`original = ["a", "b"]
# create alias and separate list
`,
    hint: `Assigning <code>alias = original</code> shares the object; a new list literal creates a separate object.`,
    solution: String.raw`original = ["a", "b"]
alias = original
separate = ["a", "b"]
print(original == separate)
print(original is alias)
print(original is separate)`
  },
    {
    title: "[Formatting] Format a purchase receipt",
    problem: `<p>Set an item name, unit price, and quantity. Calculate the total and print one receipt line using an f-string, with the amount shown to two decimal places.</p>`,
    starter: String.raw`item = "Notebook"
unit_price = 2.4
quantity = 3
# calculate and print a formatted receipt
`,
    hint: `Multiply price by quantity. Use a format specification such as <code>{total:.2f}</code>.`,
    solution: String.raw`item = "Notebook"
unit_price = 2.4
quantity = 3
total = unit_price * quantity
currency = "$"
print(f"{item}: {quantity} items, total {currency}{total:.2f}")`
  },
    {
    title: "[Mutability] Predict alias behavior",
    problem: `<p>Predict the output before running the code, then explain why the names share data.</p><pre>values = [1]
alias = values
alias.append(2)
print(values)</pre>`,
    starter: String.raw`# Write the predicted output as a comment
`,
    hint: `Assigning a list to another name does not copy it.`,
    solution: String.raw`values = [1]
alias = values
alias.append(2)
print(values)`,
    explanation: `It prints <code>[1, 2]</code> because both names refer to the same mutable list.`
  },
    {
    title: "[Precision] Find and fix a decimal comparison bug",
    problem: `<p>This code compares a floating-point result exactly and builds Decimal from floats. Fix it so the comparison uses <code>math.isclose</code> and decimal addition is exact; print both results.</p><pre>import math
from decimal import Decimal
print(0.1 + 0.2 == 0.3)
print(Decimal(0.1) + Decimal(0.2))</pre>`,
    starter: String.raw`import math
from decimal import Decimal
# fix the exact comparison and Decimal construction
`,
    hint: `Use a tolerance for computed floats and construct Decimal from strings.`,
    solution: String.raw`import math
from decimal import Decimal
print(math.isclose(0.1 + 0.2, 0.3))
print(Decimal("0.10") + Decimal("0.20"))`,
    explanation: `The fixed output is <code>True</code> and <code>0.30</code>.`
  },
    {
    title: "[Mini-project] Build a validated receipt",
    problem: `<p>Convert fixed quantity and price text, reject invalid values or a negative quantity, then print a two-decimal receipt total. Do not use <code>input()</code> or <code>eval()</code>.</p>`,
    starter: String.raw`quantity_text = "3"
price_text = "4.50"
# validate, calculate, and print
`,
    hint: `Use a narrow conversion try/except and validate quantity and price.`,
    solution: String.raw`from decimal import Decimal
quantity_text = "3"
price_text = "4.50"
try:
    quantity = int(quantity_text)
    price = Decimal(price_text)
except (ValueError, ArithmeticError):
    print("Invalid receipt data")
else:
    if quantity < 0 or price < 0:
        print("Values must be non-negative")
    else:
        print(f"Total: {price * quantity:.2f}")`,
    explanation: `The fixed values are valid and yield <code>Total: 13.50</code>. Invalid conversion prints an error, and negative values are rejected.`
  }
  ]
  });
