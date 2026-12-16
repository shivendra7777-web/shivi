registerChapter({
    id: 3,
    title: "Operators in Python",
    topics: [
    {
    title: "Arithmetic operators",
    theory: `<p>Arithmetic operators express calculations: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>//</code>, <code>%</code>, and <code>**</code>. True division returns a float. Floor division rounds down toward negative infinity, not toward zero. For integer operands with a nonzero divisor, quotient and remainder satisfy <code>a == (a // b) * b + (a % b)</code>. Exponentiation groups from the right, so <code>2 ** 3 ** 2</code> means 2 to the ninth power.</p><table border="1" cellpadding="4"><tr><th>Operator</th><th>Purpose</th><th>Example</th></tr><tr><td><code>/</code></td><td>True division</td><td><code>7 / 2 == 3.5</code></td></tr><tr><td><code>//</code></td><td>Floor quotient</td><td><code>-7 // 2 == -4</code></td></tr><tr><td><code>%</code></td><td>Remainder</td><td><code>-7 % 2 == 1</code></td></tr><tr><td><code>**</code></td><td>Power</td><td><code>2 ** 3 == 8</code></td></tr></table><p>Division by zero raises <code>ZeroDivisionError</code>. Use <code>divmod(a, b)</code> to obtain quotient and remainder together; <code>pow(a, b, modulus)</code> computes modular powers efficiently. Negative floor division can surprise when translating formulas from languages that truncate toward zero. Use parentheses to make grouping and negative operands clear.</p>`,
    examples: [
    {
    title: "Use the basic arithmetic operators",
    code: String.raw`a = 17
b = 5
print(a + b, a - b, a * b)
print(a / b, a // b, a % b)
print(2 ** 3)`,
    explanation: `The first line of results is <code>22 12 85</code>. Ordinary division gives <code>3.4</code>, floor division gives <code>3</code>, and the remainder is <code>2</code>. The power calculation prints <code>8</code>.`
  },
    {
    title: "Group calculations explicitly",
    code: String.raw`subtotal = 4 * (3 + 2)
print(subtotal)`,
    explanation: `Parentheses make the addition happen first: 3 + 2 is 5, then multiplication gives <code>20</code>.`
  }
  ]
  },
    {
    title: "Assignment and augmented assignment",
    theory: `<p><code>=</code> binds a value to a name; it is not an equality test. Comparisons use <code>==</code>. Augmented assignment, such as <code>count += 1</code>, applies an operation and updates the target. Related forms include <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>, and <code>**=</code>. The target must already have a value when the operation reads it.</p><p>For immutable values, <code>x += y</code> behaves much like calculating a result and rebinding x. Mutable objects may update in place; a list shared by two names can change through either reference. This distinction matters when passing collections to functions or retaining aliases.</p><table border="1" cellpadding="4"><tr><th>Form</th><th>Idea</th></tr><tr><td><code>x += 2</code></td><td>Add and rebind/update x</td></tr><tr><td><code>items += [3]</code></td><td>Extend a mutable list</td></tr><tr><td><code>x == 2</code></td><td>Compare; result is boolean</td></tr></table><p>Do not confuse assignment with comparison in a condition. Prefer visible state changes and remember that augmented assignment can mutate shared objects.</p>`,
    examples: [
    {
    title: "Update a running total",
    code: String.raw`total = 10
total += 4
total *= 2
print(total)`,
    explanation: `<code>total += 4</code> changes the value to 14; multiplying by 2 then changes it to 28. Output: <code>28</code>.`
  },
    {
    title: "Accumulate list items",
    code: String.raw`values = [1, 2]
values += [3, 4]
print(values)`,
    explanation: `The augmented operation extends the list with the right-side items. The resulting list is <code>[1, 2, 3, 4]</code>.`
  }
  ]
  },
    {
    title: "Comparison and logical operators",
    theory: `<p>Comparisons <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, and <code>&gt;=</code> produce booleans. Python supports chains such as <code>0 &lt; score &lt;= 100</code>, which reads like mathematics and evaluates the middle expression once. Use value comparisons for values and identity only when object identity is intended.</p><p><code>and</code>, <code>or</code>, and <code>not</code> combine truth tests. <code>and</code> stops when its left operand is falsy; <code>or</code> stops when it is truthy. This short-circuiting can guard an operation, such as testing a list is non-empty before accessing its first item. The result is one operand, not necessarily a bool; in conditions this is usually fine.</p><table border="1" cellpadding="4"><tr><th>Operator</th><th>Meaning</th><th>Short-circuit</th></tr><tr><td><code>and</code></td><td>Both operands truthy</td><td>Stops at first falsy operand</td></tr><tr><td><code>or</code></td><td>At least one truthy</td><td>Stops at first truthy operand</td></tr><tr><td><code>not</code></td><td>Negate truthiness</td><td>Evaluates its operand</td></tr></table><p>A common error is <code>age == 18 or 21</code>, which tests the truthiness of 21. Write <code>age == 18 or age == 21</code> or use membership in a tuple. Parenthesize complicated logic and avoid side effects in short-circuited expressions.</p>`,
    examples: [
    {
    title: "Compare values",
    code: String.raw`score = 84
print(score >= 60)
print(0 <= score <= 100)
print(score == 100)`,
    explanation: `The score passes the first comparison and is within the chained range, so the first two lines are <code>True</code>. It is not exactly 100, so the last line is <code>False</code>.`
  },
    {
    title: "Combine conditions",
    code: String.raw`age = 20
has_ticket = True
allowed = age >= 18 and has_ticket
print(allowed)
print(not has_ticket)`,
    explanation: `Both parts of <code>allowed</code> are true, so it prints <code>True</code>. Negating <code>has_ticket</code> prints <code>False</code>.`
  }
  ]
  },
    {
    title: "Bitwise operators",
    theory: `<p>Bitwise operators manipulate binary digits of integers: AND <code>&amp;</code>, OR <code>|</code>, XOR <code>^</code>, inversion <code>~</code>, and shifts <code>&lt;&lt;</code> and <code>&gt;&gt;</code>. They are useful for compact flags, masks, and low-level formats. They are different from logical operators: bitwise <code>&amp;</code> combines integer bits; logical <code>and</code> combines truth conditions.</p><p>For non-negative integers, shifting left one place corresponds to multiplying by two and shifting right corresponds to floor-dividing by two. A mask checks selected flags with <code>(flags &amp; required) == required</code>. OR combines flags; XOR toggles bits. Python integers have arbitrary precision, and negative bitwise behavior acts as if sign bits extend indefinitely, so fixed-width assumptions from other languages do not directly apply.</p><table border="1" cellpadding="4"><tr><th>Operation</th><th>Per-bit meaning</th></tr><tr><td><code>a &amp; b</code></td><td>1 only if both bits are 1</td></tr><tr><td><code>a | b</code></td><td>1 if either bit is 1</td></tr><tr><td><code>a ^ b</code></td><td>1 if the bits differ</td></tr><tr><td><code>a &lt;&lt; n</code></td><td>Shift left n places</td></tr></table><p>Parenthesize bitwise expressions in comparisons because precedence may surprise. Prefer ordinary boolean conditions when they communicate intent more clearly.</p>`,
    examples: [
    {
    title: "Combine binary flags",
    code: String.raw`a = 0b1100
b = 0b1010
print(bin(a & b))
print(bin(a | b))
print(bin(a ^ b))`,
    explanation: `AND keeps bits set in both operands (<code>0b1000</code>), OR keeps bits set in either (<code>0b1110</code>), and XOR keeps bits set in exactly one (<code>0b110</code>).`
  },
    {
    title: "Shift integer bits",
    code: String.raw`value = 6
print(value << 1)
print(value >> 1)`,
    explanation: `Shifting 6 left once gives 12; shifting it right once gives 3. The output is <code>12</code> and <code>3</code>.`
  }
  ]
  },
    {
    title: "Membership and identity operators",
    theory: `<p><code>in</code> and <code>not in</code> test membership in strings, lists, tuples, sets, and dictionaries. For dictionaries, membership checks keys by default. String membership checks a substring, not necessarily a whole word. Sets are usually efficient for repeated membership tests; a list checks items one by one.</p><p><code>is</code> and <code>is not</code> test whether references point to the same object. Use <code>==</code> to compare ordinary values and <code>value is None</code> for the None singleton. CPython may reuse some small integers or strings as an optimization, but that is not a language guarantee and must not be used for comparisons.</p><table border="1" cellpadding="4"><tr><th>Expression</th><th>Question asked</th></tr><tr><td><code>"x" in names</code></td><td>Does the collection contain this value?</td></tr><tr><td><code>key in mapping</code></td><td>Is the dictionary key present?</td></tr><tr><td><code>a == b</code></td><td>Are values equal?</td></tr><tr><td><code>a is b</code></td><td>Are references identical?</td></tr></table><p>Do not write <code>value is 5</code> or compare strings with <code>is</code>; behavior may appear to work by accident. Choose the operator that matches your question.</p>`,
    examples: [
    {
    title: "Test collection membership",
    code: String.raw`colors = ["blue", "green", "gold"]
print("green" in colors)
print("red" not in colors)
print("ee" in "green")`,
    explanation: `The first two membership tests are true. The characters <code>ee</code> occur as a substring of <code>green</code>, so the third is also <code>True</code>.`
  },
    {
    title: "Distinguish equality and identity",
    code: String.raw`first = {"x": 1}
second = {"x": 1}
alias = first
print(first == second)
print(first is second)
print(first is alias)`,
    explanation: `The dictionaries have equal values, but are separate objects: the first result is true and the second false. <code>alias</code> refers to <code>first</code>, so the final result is true.`
  },
    {
    title: "Check for None",
    code: String.raw`result = None
print(result is None)`,
    explanation: `This is the recommended identity check for the <code>None</code> singleton. It prints <code>True</code>.`
  }
  ]
  },
    {
    title: "Precedence, associativity, and practical expressions",
    theory: `<p>Precedence determines grouping when an expression has no parentheses. In broad order, exponentiation comes before multiplication and division, then addition and subtraction; comparisons come before <code>not</code>, then <code>and</code>, then <code>or</code>. Parentheses override grouping. Most arithmetic operators associate left to right, but exponentiation associates right to left. Chained comparisons are a readable special form.</p><table border="1" cellpadding="4"><tr><th>Group, high to low</th><th>Examples</th></tr><tr><td>Power and unary</td><td><code>**</code>, <code>-x</code></td></tr><tr><td>Multiplicative</td><td><code>* / // %</code></td></tr><tr><td>Additive</td><td><code>+ -</code></td></tr><tr><td>Comparison and membership</td><td><code>== &lt; in is</code></td></tr><tr><td>Boolean logic</td><td><code>not</code>, <code>and</code>, <code>or</code></td></tr></table><p>Expressions mixing operators are harder to review; add parentheses even where precedence is known. Assignment is a statement and different from equality. Give intermediate calculations names when computing discounts, eligibility, or bounds.</p><p>Floats are approximate: decimal fractions may not be represented exactly. For computed measurements use <code>math.isclose</code> with a suitable tolerance; for money use Decimal or integer minor units. Do not round repeatedly just to hide representation error.</p>`,
    examples: [
    {
    title: "Make precedence visible",
    code: String.raw`print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 3 ** 2)`,
    explanation: `Multiplication happens before addition, so the first result is <code>14</code>. Parentheses change the next result to <code>20</code>. Exponentiation groups right to left, so the final result is <code>512</code>.`
  },
    {
    title: "Calculate a discounted price",
    code: String.raw`price = 80
discount_rate = 0.15
discount = price * discount_rate
final_price = price - discount
print(f"Discount: {discount:.2f}")
print(f"Final price: {final_price:.2f}")`,
    explanation: `The discount is 15 percent of 80, or 12. The final price is 68. Both values are formatted with two decimal places: <code>Discount: 12.00</code> and <code>Final price: 68.00</code>.`
  }
  ]
  },
    {
    title: "Negative Floor Division and divmod",
    theory: `<p>Floor division <code>//</code> rounds down toward negative infinity, not toward zero. Thus <code>-7 // 2</code> is -4. Modulo follows the same rule, and for integer operands with nonzero divisor, <code>a == (a // b) * b + (a % b)</code>. With positive divisor, remainder is non-negative and smaller than it.</p><p>This behavior is useful for cyclic positions but can surprise when porting from languages that truncate. <code>divmod(a, b)</code> returns quotient and remainder together. Division by zero raises <code>ZeroDivisionError</code>. Use integer arithmetic for whole units; do not use floor division when rounded measurements are required.</p><table border="1" cellpadding="4"><tr><th>Expression</th><th>Result</th><th>Reason</th></tr><tr><td><code>7 // 2</code></td><td><code>3</code></td><td>Floor quotient</td></tr><tr><td><code>-7 // 2</code></td><td><code>-4</code></td><td>Floor toward negative infinity</td></tr><tr><td><code>divmod(-7, 2)</code></td><td><code>(-4, 1)</code></td><td>Matching quotient and remainder</td></tr></table>`,
    examples: [
    {
    title: "Get quotient and remainder",
    code: String.raw`print(divmod(17, 5))
print(divmod(-7, 2))`,
    explanation: `Results are <code>(3, 2)</code> and <code>(-4, 1)</code>; both satisfy the quotient-remainder identity.`
  },
    {
    title: "Wrap positions around a cycle",
    code: String.raw`for position in (-1, 0, 1, 4):
    print(position % 4)`,
    explanation: `Modulo maps positions to <code>3</code>, <code>0</code>, <code>1</code>, and <code>0</code>, so -1 wraps to the last position.`
  }
  ]
  },
    {
    title: "Chained Comparisons and Short-Circuit Evaluation",
    theory: `<p>Comparison chains like <code>low &lt; value &lt; high</code> check both bounds and evaluate the middle expression once. A common error is <code>value == 1 or 2</code>; it is truthy because 2 is truthy. Compare the variable twice or write <code>value in (1, 2)</code>.</p><p><code>and</code> and <code>or</code> short-circuit, so the second operand runs only when needed. This safely guards operations, for example checking a list is non-empty before indexing it. These operators return an operand rather than necessarily a bool. Do not hide side effects in the second operand because it may never execute.</p><p>Python 3.8 added <code>:=</code>, the assignment expression or walrus operator. It assigns within an expression and evaluates to that value. It can avoid repeating a calculation, but ordinary assignment is clearer for straightforward steps. Use it only when it improves readability.</p><table border="1" cellpadding="4"><tr><th>Form</th><th>Purpose</th></tr><tr><td><code>0 &lt;= score &lt;= 100</code></td><td>Inclusive range</td></tr><tr><td><code>items and items[0]</code></td><td>Guard an index access</td></tr><tr><td><code>(n := len(text))</code></td><td>Assign within an expression</td></tr></table>`,
    examples: [
    {
    title: "Check a range clearly",
    code: String.raw`score = 88
print(0 <= score <= 100)
print(score == 0 or score == 100)`,
    explanation: `The score is in range but equals neither endpoint, so output is <code>True</code> then <code>False</code>.`
  },
    {
    title: "Short-circuit before indexing",
    code: String.raw`items = []
if items and items[0] == "ready":
    print("Ready")
else:
    print("No first item")`,
    explanation: `The empty list is falsy, so Python never indexes it and prints <code>No first item</code> without an error.`
  },
    {
    title: "Save a calculation with walrus",
    code: String.raw`words = ["sun", "mountain", "sky"]
long_words = [word for word in words if (length := len(word)) > 3]
print(long_words)
print(length)`,
    explanation: `Only <code>mountain</code> meets the condition. The last evaluated length is 3 for <code>sky</code>, so output is <code>['mountain']</code> then <code>3</code>.`
  }
  ]
  },
    {
    title: "Floating-Point Comparisons and math.isclose",
    theory: `<p>Most decimal fractions are approximations in binary floating-point, so <code>0.1 + 0.2</code> may not exactly equal <code>0.3</code>. Exact equality remains suitable for integers and values guaranteed exact; for computed measurements compare within a tolerance.</p><p><code>math.isclose(a, b)</code> compares using relative and absolute tolerances. The default suits many simple cases, but scientific software should choose tolerances based on units and acceptable error. Absolute tolerance matters near zero. For money use Decimal or integer cents rather than tolerating float error.</p><table border="1" cellpadding="4"><tr><th>Method</th><th>Best fit</th></tr><tr><td><code>==</code></td><td>Exact discrete values such as counts</td></tr><tr><td><code>math.isclose</code></td><td>Approximate measurements and calculations</td></tr><tr><td><code>Decimal</code></td><td>Base-ten financial rules</td></tr></table><p>Do not round intermediate values merely to make comparisons pass; that can accumulate error. Define precision requirements and select a suitable numeric representation.</p>`,
    examples: [
    {
    title: "Compare an approximate result",
    code: String.raw`import math
value = 0.1 + 0.2
print(value == 0.3)
print(math.isclose(value, 0.3))`,
    explanation: `Exact equality is <code>False</code>, while the tolerance-based comparison is <code>True</code>.`
  },
    {
    title: "Keep a total in integer cents",
    code: String.raw`prices_cents = [1299, 250]
total_cents = sum(prices_cents)
print(total_cents)
print("USD {}.{:02d}".format(total_cents // 100, total_cents % 100))`,
    explanation: `Integer addition gives <code>1549</code> cents. Formatting dollars and cents prints <code>USD 15.49</code>.`
  }
  ]
  },
    {
    title: "Identity, Equality, and Integer Caching",
    theory: `<p><code>==</code> asks whether objects compare equal; <code>is</code> asks whether references point to the same object. Use equality for strings, numbers, and collection contents. Use identity for the None singleton and deliberate alias checks. Identity of immutable values is not a substitute for equality.</p><p>CPython may reuse some small integers or strings as an optimization. Separately written values may sometimes share identity, depending on construction and implementation. This is not a language guarantee; never depend on an integer cache range. The built-in <code>id()</code> is guaranteed unique only during an object's lifetime and may later be reused.</p><table border="1" cellpadding="4"><tr><th>Operator</th><th>Question</th><th>Usual use</th></tr><tr><td><code>a == b</code></td><td>Equal values?</td><td>Ordinary comparison</td></tr><tr><td><code>a is b</code></td><td>Same object?</td><td>None or alias check</td></tr></table><p>Create an explicit alias and separate copy when demonstrating identity. Do not depend on incidental object caching.</p>`,
    examples: [
    {
    title: "Check equality and identity",
    code: String.raw`first = [1, 2]
alias = first
copy = [1, 2]
print(first == copy)
print(first is alias)
print(first is copy)`,
    explanation: `Equal contents print <code>True</code>; the alias is the same object and prints <code>True</code>; the separate copy gives <code>False</code>.`
  },
    {
    title: "Check for None by identity",
    code: String.raw`value = None
print(value is None)`,
    explanation: `The value is the None singleton, so the check prints <code>True</code>.`
  }
  ]
  }
  ],
    exercises: [
    {
    title: "[Arithmetic] Calculate with arithmetic",
    problem: `<p>For <code>number = 23</code> and <code>divisor = 4</code>, print the quotient using floor division and the remainder.</p>`,
    starter: String.raw`number = 23
divisor = 4
# print quotient and remainder
`,
    hint: `Use <code>//</code> for the quotient and <code>%</code> for the remainder.`,
    solution: String.raw`number = 23
divisor = 4
print(number // divisor)
print(number % divisor)`
  },
    {
    title: "[Assignment] Update a score",
    problem: `<p>Start <code>score</code> at 10, add 7 using augmented assignment, then subtract 3 using augmented assignment. Print the result.</p>`,
    starter: String.raw`score = 10
# update and print
`,
    hint: `Use the <code>+=</code> and <code>-=</code> operators.`,
    solution: String.raw`score = 10
score += 7
score -= 3
print(score)`
  },
    {
    title: "[Comparisons] Check a valid range",
    problem: `<p>Set <code>temperature</code> to 22. Print whether it is between 18 and 26 inclusive using a chained comparison.</p>`,
    starter: String.raw`temperature = 22
# print the range check
`,
    hint: `A chained comparison has the form <code>lower &lt;= value &lt;= upper</code>.`,
    solution: String.raw`temperature = 22
print(18 <= temperature <= 26)`
  },
    {
    title: "[Bitwise] Combine bit flags",
    problem: `<p>Set <code>permissions</code> to binary <code>0b1101</code> and <code>required</code> to <code>0b0101</code>. Use bitwise AND to test whether all required bits are present, then print the boolean result.</p>`,
    starter: String.raw`permissions = 0b1101
required = 0b0101
# test required bits
`,
    hint: `The condition is true when <code>permissions &amp; required</code> equals <code>required</code>.`,
    solution: String.raw`permissions = 0b1101
required = 0b0101
has_required = (permissions & required) == required
print(has_required)`
  },
    {
    title: "[Membership] Find values in data",
    problem: `<p>Given a list of three favorite fruits, print whether <code>"pear"</code> is in the list and whether <code>"plum"</code> is not in it. Also demonstrate that a dictionary membership test checks a key.</p>`,
    starter: String.raw`fruits = ["apple", "pear", "orange"]
counts = {"pear": 2}
# print the three membership results
`,
    hint: `Use <code>in</code> and <code>not in</code>; dictionary membership checks its keys.`,
    solution: String.raw`fruits = ["apple", "pear", "orange"]
counts = {"pear": 2}
print("pear" in fruits)
print("plum" not in fruits)
print("pear" in counts)`
  },
    {
    title: "[Logic] Build a price decision",
    problem: `<p>A ticket costs 25. Apply a 20 percent discount when a person is under 12 or at least 65; otherwise charge full price. Use a logical expression to decide eligibility and print the final price with two decimal places.</p>`,
    starter: String.raw`age = 10
price = 25.0
# decide eligibility, calculate price, and print
`,
    hint: `Eligibility is <code>age &lt; 12 or age &gt;= 65</code>. Multiply the price by 0.8 when eligible.`,
    solution: String.raw`age = 10
price = 25.0
eligible_for_discount = age < 12 or age >= 65
if eligible_for_discount:
    final_price = price * 0.8
else:
    final_price = price
print(f"{final_price:.2f}")`
  },
    {
    title: "[Division] Predict negative division results",
    problem: `<p>Predict the result of <code>divmod(-7, 2)</code> and print it. Add a comment about floor rounding.</p>`,
    starter: String.raw`# Write the result and explain floor behavior
`,
    hint: `Floor division rounds toward negative infinity.`,
    solution: String.raw`print(divmod(-7, 2))  # floor division rounds toward negative infinity`,
    explanation: `The result is <code>(-4, 1)</code>; the quotient rounds down and the remainder satisfies the quotient-remainder identity.`
  },
    {
    title: "[Comparisons] Find and fix the condition bug",
    problem: `<p>This code intends to label score 100 as perfect but does not behave as intended. Correct it and print the label.</p>`,
    starter: String.raw`score = 100
if score == 0 or 100:
    label = "perfect"
else:
    label = "other"
print(label)
`,
    hint: `The standalone integer 100 is truthy. Compare score on both sides or use membership.`,
    solution: String.raw`score = 100
if score == 0 or score == 100:
    label = "perfect"
else:
    label = "other"
print(label)`,
    explanation: `The corrected comparison prints <code>perfect</code>.`
  },
    {
    title: "[Mini-project] Calculate a reliable order total",
    problem: `<p>Given prices in integer cents, apply a 10% discount when subtotal is at least 5000 cents, then calculate 8% tax on the discounted amount. Print subtotal, discount, tax, and total as dollars with two decimals.</p>`,
    starter: String.raw`prices_cents = [3200, 2400]
# calculate and print amounts
`,
    hint: `Keep monetary values in cents and round tax to the nearest cent before formatting.`,
    solution: String.raw`prices_cents = [3200, 2400]
subtotal = sum(prices_cents)
discount = subtotal // 10 if subtotal >= 5000 else 0
discounted = subtotal - discount
tax = round(discounted * 0.08)
total = discounted + tax
for label, cents in (("Subtotal", subtotal), ("Discount", discount), ("Tax", tax), ("Total", total)):
    print(label + ": $" + format(cents // 100, "d") + "." + format(cents % 100, "02d"))`,
    explanation: `Output: <code>Subtotal: $56.00</code>, <code>Discount: $5.60</code>, <code>Tax: $4.03</code>, and <code>Total: $54.43</code>.`
  }
  ]
  });
