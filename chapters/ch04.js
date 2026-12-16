registerChapter({
    id: 4,
    title: "Conditional Statements",
    topics: [
    {
    title: "Decision-making with if",
    theory: `<p>A conditional chooses which statements execute based on a truth value. Python evaluates the expression after <code>if</code>; if it is truthy, the indented suite runs. Otherwise Python skips that suite and continues afterward. A colon begins the suite, and indentation (usually four spaces) defines its extent. A condition can be a comparison, membership test, function result, or another expression.</p><p>Use an explicit comparison when the requirement names a particular value, for example <code>count == 0</code>. Use truthiness when the intent is “contains something,” such as <code>if names:</code>. These mean different things: zero and empty values can be valid but falsy.</p><table border="1" cellpadding="4"><tr><th>Form</th><th>Runs when</th></tr><tr><td><code>if score &gt;= 60:</code></td><td>Comparison is true</td></tr><tr><td><code>if items:</code></td><td>Collection is non-empty</td></tr></table><p>Common mistakes include omitting the colon, inconsistent indentation, using <code>=</code> instead of <code>==</code>, or writing a condition that is always truthy. Keep branch bodies focused and avoid deep nesting when an early return or combined test is clearer.</p>`,
    examples: [
    {
    title: "Run a block when a condition is true",
    code: String.raw`temperature = 32
if temperature > 30:
    print("It is a warm day")
    print("Drink some water")
print("Weather check complete")`,
    explanation: `The comparison is true, so both indented messages print. The final message is outside the block and prints regardless. Output: <code>It is a warm day</code>, <code>Drink some water</code>, and <code>Weather check complete</code>.`
  },
    {
    title: "Skip a false branch",
    code: String.raw`items_in_stock = 0
if items_in_stock > 0:
    print("Available")
print("Check another item")`,
    explanation: `Since zero is not greater than zero, the indented message is skipped. Only <code>Check another item</code> is printed.`
  }
  ]
  },
    {
    title: "Choose between alternatives with if and else",
    theory: `<p>Use <code>if</code> and <code>else</code> when one of two mutually exclusive actions should run. Python evaluates the condition once: true selects the if suite, false selects the else suite. Both headers end with colons and their bodies are indented. The else branch is optional, but including it can make the alternate behavior explicit.</p><p>Check boundary values carefully. If the pass threshold is 50, <code>score &gt;= 50</code> includes 50; <code>score &gt; 50</code> does not. Choose the comparison from the problem statement. If both branches assign a result, later code can safely use that result regardless of the path.</p><table border="1" cellpadding="4"><tr><th>Branch</th><th>Condition</th></tr><tr><td><code>if</code></td><td>Runs when condition is truthy</td></tr><tr><td><code>else</code></td><td>Runs when condition is falsy</td></tr></table><p>A frequent bug is using two independent if statements for opposite outcomes. Both could run if the tests are not exact opposites. Use if/else for one choice; avoid repeating the same condition in both suites.</p>`,
    examples: [
    {
    title: "Choose a pass message",
    code: String.raw`score = 73
if score >= 60:
    print("Passed")
else:
    print("Try again")`,
    explanation: `The score is at least 60, so the first branch runs and prints <code>Passed</code>. For a score below 60, only the else branch would print <code>Try again</code>.`
  },
    {
    title: "Check whether a number is even",
    code: String.raw`number = 11
if number % 2 == 0:
    print("Even")
else:
    print("Odd")`,
    explanation: `The remainder after division by 2 is 1, so the condition is false and the output is <code>Odd</code>.`
  }
  ]
  },
    {
    title: "Handle several cases with if, elif, and else",
    theory: `<p>An <code>if/elif/else</code> chain checks cases in order. Python evaluates the first condition, then subsequent <code>elif</code> conditions only while earlier ones are false. The first true suite runs; the rest are skipped. The optional <code>else</code> is the fallback when no earlier condition matched. This structure suits mutually exclusive categories such as ranges, grades, or status codes.</p><p>Ordering matters when conditions overlap. For grades, test the highest threshold first; otherwise a score that passes a low threshold may never reach the intended higher grade. Add an else or invalid-input check when uncovered values need a defined outcome. Test boundaries around each range.</p><table border="1" cellpadding="4"><tr><th>Score</th><th>Expected category</th></tr><tr><td>90 and above</td><td>A</td></tr><tr><td>80 through 89</td><td>B</td></tr><tr><td>Below 80</td><td>Further branch or fallback</td></tr></table><p>Use separate if statements only when multiple independent actions may occur. For one mutually exclusive choice, a chain prevents multiple branches from running.</p>`,
    diagrams: [
    {
    title: "Check cases in order",
    code: String.raw`flowchart TD
  A["Evaluate first condition"] --> B{"First condition true?"}
  B -- Yes --> X["Run first branch"]
  B -- No --> C{"Next condition true?"}
  C -- Yes --> Y["Run matching elif branch"]
  C -- No --> Z["Run else branch"]
  X --> E["Continue after chain"]
  Y --> E
  Z --> E`
  }
  ],
    examples: [
    {
    title: "Assign a letter grade",
    code: String.raw`score = 86
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "Needs more practice"
print(grade)`,
    explanation: `Python checks from top to bottom. A score of 86 fails the first test but passes the second, so it assigns and prints <code>B</code>.`
  },
    {
    title: "Classify a temperature",
    code: String.raw`temperature = 15
if temperature < 0:
    label = "freezing"
elif temperature < 20:
    label = "cool"
else:
    label = "warm"
print(label)`,
    explanation: `15 is not below zero, but it is below 20, so the middle branch prints <code>cool</code>.`
  }
  ]
  },
    {
    title: "Nested conditions and conditional expressions",
    theory: `<p>A nested conditional places one <code>if</code> inside another branch. It models dependent decisions: first check age, then check whether an eligible person has a ticket. The inner condition runs only when execution enters its containing suite. Nesting should clarify dependency; when it grows deep, combine independent conditions with <code>and</code>/<code>or</code> or return early from a function.</p><p>A conditional expression selects a value in one expression: <code>true_value if condition else false_value</code>. It is often called a ternary expression because it has three parts. Use it for short choices such as assigning “even” or “odd.” A normal if/else statement controls suites of statements; the expression produces a value. A one-line if statement is a different construct and should stay brief.</p><table border="1" cellpadding="4"><tr><th>Construct</th><th>Use</th></tr><tr><td><code>if ... else:</code></td><td>Choose blocks of actions</td></tr><tr><td><code>a if condition else b</code></td><td>Choose one concise value</td></tr><tr><td>Nested <code>if</code></td><td>Make a later decision depend on an earlier one</td></tr></table><p>Avoid nested ternaries; they are difficult to parse. Parenthesize complicated boolean logic and keep each branch responsible for a clear outcome.</p>`,
    examples: [
    {
    title: "Use a nested decision",
    code: String.raw`age = 20
has_id = True
if age >= 18:
    if has_id:
        print("Entry allowed")
    else:
        print("Please show identification")
else:
    print("Entry not allowed")`,
    explanation: `The outer condition confirms the person is at least 18, then the nested condition checks identification. Both are true, so <code>Entry allowed</code> is printed.`
  },
    {
    title: "Choose a value with a conditional expression",
    code: String.raw`score = 55
status = "pass" if score >= 60 else "try again"
print(status)`,
    explanation: `The condition is false, so the expression evaluates to its value after <code>else</code>. The program prints <code>try again</code>.`
  },
    {
    title: "Use a concise one-line if statement",
    code: String.raw`temperature = 31
if temperature > 30: print("Warm")`,
    explanation: `A simple suite may follow the colon on the same line. Because the condition is true, it prints <code>Warm</code>. For longer actions, prefer a normally indented block.`
  }
  ]
  },
    {
    title: "Pattern matching with match and case",
    theory: `<p>Structural pattern matching uses <code>match</code> and <code>case</code>, introduced in Python 3.10. Python evaluates the subject once, tries cases from top to bottom, then runs the first matching body; there is no fall-through. Literal patterns match values, <code>_</code> is a wildcard fallback, and patterns can inspect structured data.</p><p>Patterns include OR alternatives with <code>|</code>, sequence patterns for lists or tuples, mapping patterns for dictionaries, and class patterns for objects. A guard adds a condition after a successful match: <code>case value if condition:</code>. Pattern variables capture values; a bare name is a capture, not a comparison with an existing variable. Use literals or qualified constants when matching fixed values.</p><table border="1" cellpadding="4"><tr><th>Pattern</th><th>Use</th></tr><tr><td>Literal / OR</td><td>One of several command strings</td></tr><tr><td>Sequence</td><td>Match and capture coordinate values</td></tr><tr><td>Mapping</td><td>Extract required dictionary fields</td></tr><tr><td>Guard</td><td>Add a condition to a structural match</td></tr></table><p>Put broad patterns and wildcard last so specific cases remain reachable. Use match-case when shape-based branching is clearer than chained conditions; for simple ranges, if/elif is usually easier. The app runs Python 3.12 and supports this syntax.</p>`,
    examples: [
    {
    title: "Match a menu selection",
    code: String.raw`choice = "help"
match choice:
    case "start":
        print("Starting")
    case "help":
        print("Showing help")
    case "quit":
        print("Goodbye")
    case _:
        print("Unknown choice")`,
    explanation: `The value matches the second literal case, so the output is <code>Showing help</code>. Only that case body runs.`
  },
    {
    title: "Group several patterns",
    code: String.raw`day = "Saturday"
match day:
    case "Saturday" | "Sunday":
        kind = "weekend"
    case _:
        kind = "weekday"
print(kind)`,
    explanation: `The vertical bar combines alternative patterns. Saturday matches the first case, so the program prints <code>weekend</code>.`
  }
  ]
  },
    {
    title: "Truthy and falsy values",
    theory: `<p>Conditions accept any object, not just booleans. Python treats <code>False</code>, <code>None</code>, numeric zero, and empty strings or collections as falsy. Most other values are truthy, including the non-empty string <code>"False"</code>. <code>bool(value)</code> displays the conversion. This allows concise checks such as <code>if tasks:</code> to test whether a list has entries.</p><p>Truthiness should match the question. If the requirement asks whether a count is zero, write <code>count == 0</code>; if it asks whether an optional response is absent, use <code>response is None</code>. Empty list, zero, and None may all be falsy but have different meanings. Avoid truthiness when negative numbers should be rejected rather than accepted.</p><table border="1" cellpadding="4"><tr><th>Value</th><th>Truth value</th></tr><tr><td><code>0</code>, <code>0.0</code></td><td>False</td></tr><tr><td><code>""</code>, <code>[]</code>, <code>{}</code></td><td>False</td></tr><tr><td><code>None</code>, <code>False</code></td><td>False</td></tr><tr><td><code>"False"</code>, <code>[0]</code>, <code>1</code></td><td>True</td></tr></table><p>Do not compare to True when simply checking truthiness. Also do not treat text as a boolean without parsing its contents. Use explicit checks at input boundaries.</p>`,
    examples: [
    {
    title: "Check an empty collection",
    code: String.raw`tasks = []
if tasks:
    print("Tasks are ready")
else:
    print("No tasks yet")`,
    explanation: `An empty list is falsy, so the else branch prints <code>No tasks yet</code>.`
  },
    {
    title: "Compare common truth values",
    code: String.raw`values = [0, 1, "", "False", [], [0], None]
for value in values:
    print(repr(value), bool(value))`,
    explanation: `The output pairs each value with its truth value. Zero, the empty string, the empty list, and <code>None</code> are false. One, the non-empty string <code>"False"</code>, and the non-empty list are true.`
  }
  ]
  },
    {
    title: "Match-case Patterns, Guards, and Structured Values",
    theory: `<p>Pattern matching can inspect more than a command string. Sequence patterns match list or tuple structure and can capture selected elements; mapping patterns check required keys and capture values; OR patterns use <code>|</code> for alternatives. Class patterns can inspect an object's type and selected attributes. A guard adds a boolean condition after a match, for example <code>case [x, y] if x &lt; y:</code>.</p><p>Python checks cases in order and runs only the first matching body. Captured names receive matched values. A bare name in a pattern captures rather than compares, so use a literal or qualified constant for fixed values. Put broad patterns and wildcard <code>_</code> last.</p><table border="1" cellpadding="4"><tr><th>Pattern</th><th>Example purpose</th></tr><tr><td>OR</td><td>Accept several equivalent commands</td></tr><tr><td>Sequence</td><td>Match a coordinate pair</td></tr><tr><td>Mapping</td><td>Extract selected dictionary fields</td></tr><tr><td>Guard</td><td>Add a range or value condition</td></tr></table><p>Use match-case when shape-based branching is clearer than if/elif. For one boolean or simple range, ordinary conditions are usually easier. Match-case requires Python 3.10 or later.</p>`,
    examples: [
    {
    title: "Match a sequence with a guard",
    code: String.raw`point = (3, 8)
match point:
    case (x, y) if x < y:
        print("rising")
    case (x, y):
        print("not rising")
    case _:
        print("not a point")`,
    explanation: `The tuple matches the first sequence pattern and 3 is less than 8, so it prints <code>rising</code>.`
  },
    {
    title: "Extract a mapping field",
    code: String.raw`record = {"kind": "temperature", "value": 21}
match record:
    case {"kind": "temperature", "value": value} if value > 20:
        print(f"Warm: {value}")
    case _:
        print("Other reading")`,
    explanation: `The mapping contains the required keys and the value passes the guard, so output is <code>Warm: 21</code>. Extra keys do not prevent this pattern from matching.`
  }
  ]
  },
    {
    title: "Common Conditional Pitfalls and Input Validation",
    theory: `<p>Conditional bugs often come from boundary conditions, precedence, or confusing truthiness with a specific comparison. Test values exactly at each threshold. Use parentheses for mixed <code>and</code>/<code>or</code> logic, and remember that these operators short-circuit. A chained comparison such as <code>0 &lt;= score &lt;= 100</code> is readable and checks both bounds.</p><p>Input validation generally has stages: receive text, convert it, catch expected conversion errors, then check domain rules. For yes/no input, normalize and compare accepted words. For numbers, convert with <code>int</code> or <code>float</code>, then verify ranges. This app opens a prompt box for <code>input()</code>; fixed examples remain repeatable. Never use <code>eval</code> on user text.</p><table border="1" cellpadding="4"><tr><th>Mistake</th><th>Better form</th></tr><tr><td><code>score == 60 or 100</code></td><td><code>score in (60, 100)</code></td></tr><tr><td>Test zero with truthiness</td><td><code>count == 0</code></td></tr><tr><td>Convert unchecked text</td><td>Catch <code>ValueError</code> and validate range</td></tr></table><p>Keep validation separate from the action when that makes errors easier to explain. Do not silently substitute defaults for invalid data unless that behavior is deliberate.</p>`,
    examples: [
    {
    title: "Validate a numeric value",
    code: String.raw`text = "42"
try:
    value = int(text)
except ValueError:
    print("Invalid number")
else:
    if 0 <= value <= 100:
        print("Accepted")
    else:
        print("Out of range")`,
    explanation: `The value parses to 42 and is in range, so it prints <code>Accepted</code>.`
  },
    {
    title: "Compare against each accepted response",
    code: String.raw`choice = "n"
if choice == "y" or choice == "yes":
    result = "continue"
else:
    result = "stop"
print(result)`,
    explanation: `The condition checks both accepted strings; the choice is n, so it prints <code>stop</code>.`
  }
  ]
  },
    {
    title: "Mini-programs with Conditions",
    theory: `<p>Small decision programs combine comparisons, ordered branches, and validation. A grade calculator checks score validity before assigning a grade. Leap-year rules check divisibility by 400, or divisibility by 4 while not divisible by 100. An ATM or menu simulation matches an action and updates a local balance. These examples exercise conditions without requiring databases or network services.</p><p>Write down cases and their order before coding. Validate the input domain, handle edge cases, and make each branch produce a defined result. Leap-year logic is often simplified incorrectly to divisibility by 4; century years are a useful counterexample. An ATM must prevent withdrawals larger than the balance and reject non-positive amounts.</p><table border="1" cellpadding="4"><tr><th>Program</th><th>Important case</th></tr><tr><td>Grade calculator</td><td>Reject scores outside 0 through 100</td></tr><tr><td>Leap-year checker</td><td>Century must be divisible by 400</td></tr><tr><td>ATM menu</td><td>Reject invalid action or overdraft</td></tr></table><p>Use helper functions once there are several decisions. Test a normal, boundary, and invalid case so every path is intentional.</p>`,
    examples: [
    {
    title: "Check leap years",
    code: String.raw`def is_leap(year):
    return year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)

for year in (2000, 1900, 2024, 2023):
    print(year, is_leap(year))`,
    explanation: `It prints <code>2000 True</code>, <code>1900 False</code>, <code>2024 True</code>, and <code>2023 False</code>. Century years require divisibility by 400.`
  },
    {
    title: "Simulate a safe ATM decision",
    code: String.raw`balance = 100
withdrawal = 120
if withdrawal <= 0:
    print("Enter a positive amount")
elif withdrawal > balance:
    print("Insufficient funds")
else:
    balance -= withdrawal
    print(f"Balance: {balance}")`,
    explanation: `The withdrawal exceeds the balance, so it prints <code>Insufficient funds</code> and leaves the balance unchanged.`
  }
  ]
  }
  ],
    exercises: [
    {
    title: "[if] Check a positive number",
    problem: `<p>Set <code>number</code> to 7. Use an <code>if</code> statement to print <code>Positive</code> when it is greater than zero.</p>`,
    starter: String.raw`number = 7
# add the condition
`,
    hint: `Compare the number with zero and indent the print call.`,
    solution: String.raw`number = 7
if number > 0:
    print("Positive")`
  },
    {
    title: "[if-else] Choose pass or retry",
    problem: `<p>For a score of 48, print <code>Pass</code> if the score is at least 50 and <code>Retry</code> otherwise.</p>`,
    starter: String.raw`score = 48
# write if and else branches
`,
    hint: `The condition is <code>score &gt;= 50</code>.`,
    solution: String.raw`score = 48
if score >= 50:
    print("Pass")
else:
    print("Retry")`
  },
    {
    title: "[if-elif] Classify a number",
    problem: `<p>Use an <code>if</code>, <code>elif</code>, and <code>else</code> chain to print whether <code>number = 0</code> is positive, negative, or zero.</p>`,
    starter: String.raw`number = 0
# add the three cases
`,
    hint: `Test positive, then negative, and use else for the remaining case.`,
    solution: String.raw`number = 0
if number > 0:
    print("Positive")
elif number < 0:
    print("Negative")
else:
    print("Zero")`
  },
    {
    title: "[Nested if] Check membership and permission",
    problem: `<p>A user must be at least 18 and have a pass. Use nested <code>if</code> statements with <code>age = 19</code> and <code>has_pass = False</code> to print <code>Allowed</code> only when both requirements are met; otherwise print a helpful message.</p>`,
    starter: String.raw`age = 19
has_pass = False
# check the age, then the pass
`,
    hint: `Put the pass check inside the adult branch, and include an else for each failed requirement.`,
    solution: String.raw`age = 19
has_pass = False
if age >= 18:
    if has_pass:
        print("Allowed")
    else:
        print("A pass is required")
else:
    print("Must be at least 18")`
  },
    {
    title: "[Ternary] Predict a conditional expression",
    problem: `<p>Predict the output, then run the code to check your answer.</p><pre>score = 55
status = "pass" if score &gt;= 60 else "try again"
print(status)</pre>`,
    starter: String.raw`# Write the predicted output as a comment
`,
    hint: `The condition is false, so the expression selects the value after <code>else</code>.`,
    solution: String.raw`score = 55
status = "pass" if score >= 60 else "try again"
print(status)`,
    explanation: `The condition is false, so the output is <code>try again</code>.`
  },
    {
    title: "[match-case] Handle a command with match",
    problem: `<p>Use <code>match</code> and <code>case</code> to handle the command <code>"pause"</code>. Print <code>Continue</code> for <code>"start"</code>, <code>Paused</code> for <code>"pause"</code>, and <code>Unknown command</code> for any other value.</p>`,
    starter: String.raw`command = "pause"
# write match and case branches
`,
    hint: `Add one case per known string and a final <code>case _:</code> fallback.`,
    solution: String.raw`command = "pause"
match command:
    case "start":
        print("Continue")
    case "pause":
        print("Paused")
    case _:
        print("Unknown command")`
  },
    {
    title: "[Truthiness] Use truthiness safely",
    problem: `<p>Given <code>username = ""</code>, print <code>Missing username</code> when it is empty and <code>Welcome</code> when it is not. Then use an explicit comparison to report whether <code>attempts = 0</code>.</p>`,
    starter: String.raw`username = ""
attempts = 0
# check both values and print messages
`,
    hint: `An empty string is falsy. For the second check, compare specifically with zero.`,
    solution: String.raw`username = ""
attempts = 0
if not username:
    print("Missing username")
else:
    print("Welcome")
if attempts == 0:
    print("No attempts yet")`
  },
    {
    title: "[match-case] Match a structured command",
    problem: `<p>Use <code>match</code> to accept a tuple <code>("deposit", 25)</code>. For a positive amount, print the action and amount; otherwise print an invalid amount message. Include a wildcard fallback.</p>`,
    starter: String.raw`command = ("deposit", 25)
# add match cases
`,
    hint: `Use a sequence pattern with a guard on the captured amount.`,
    solution: String.raw`command = ("deposit", 25)
match command:
    case ("deposit", amount) if amount > 0:
        print(f"Deposit {amount}")
    case ("deposit", _):
        print("Invalid amount")
    case _:
        print("Unknown command")`,
    explanation: `The tuple matches the sequence pattern and positive guard, so output is <code>Deposit 25</code>.`
  },
    {
    title: "[Validation] Find the condition bug",
    problem: `<p>This code intends to accept only scores from 0 through 100 but incorrectly accepts every score. Fix the condition and test 120.</p>`,
    starter: String.raw`score = 120
if score >= 0 or score <= 100:
    print("Accepted")
else:
    print("Rejected")
`,
    hint: `A range requires both bounds to be true. Use and or a chained comparison.`,
    solution: String.raw`score = 120
if 0 <= score <= 100:
    print("Accepted")
else:
    print("Rejected")`,
    explanation: `120 is outside the inclusive range, so it prints <code>Rejected</code>.`
  },
    {
    title: "[Mini-project] Build a grade and award report",
    problem: `<p>Write a grade report for <code>score = 86</code>. Reject scores outside 0 through 100; otherwise use an ordered if/elif chain for A (90+), B (80+), C (70+), and Needs practice. Print whether the score earns an award at 85 or above. Include a function returning the grade.</p>`,
    starter: String.raw`score = 86
# define grade function and print report
`,
    hint: `Validate first, then test higher grade thresholds before lower ones.`,
    solution: String.raw`def grade_for(score):
    if not 0 <= score <= 100:
        return "Invalid score"
    if score >= 90:
        return "A"
    if score >= 80:
        return "B"
    if score >= 70:
        return "C"
    return "Needs practice"

score = 86
print(f"Grade: {grade_for(score)}")
print(f"Award: {score >= 85}")`,
    explanation: `The report prints <code>Grade: B</code> and <code>Award: True</code>.`
  }
  ]
  });
