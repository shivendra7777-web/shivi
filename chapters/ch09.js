registerChapter({
  id: 9,
  title: "Object-Oriented Programming (OOPs)",
  topics: [
    {
      title: "Introduction to OOP and Procedural vs OOP",
      theory: `<p><strong>&#11088; Very important for interviews:</strong> OOP questions appear in almost every Python interview, from fresher to senior level. This chapter goes from the basics to interview-level depth. <strong>The 32 exercises are at the very bottom of the page (section "Exercises"), and each exercise title starts with the topic name in brackets.</strong></p>
<p><strong>The problem OOP solves.</strong> Imagine a program that manages students. In plain procedural code you keep a few lists or dictionaries (<code>names</code>, <code>marks</code>) and write functions that receive them. As the program grows you pass five or six related variables around, any function can change any of them, and a typo in a dictionary key silently breaks something far away. <strong>Object-Oriented Programming</strong> fixes this by grouping the <em>data</em> and the <em>functions that work on that data</em> into one unit called an <strong>object</strong>. The object protects its own data and offers a small set of methods to use it.</p>
<p><strong>Key terms</strong></p>
<ul>
<li><strong>Class</strong> - the blueprint/template (e.g. <code>Car</code>).</li>
<li><strong>Object / instance</strong> - one real thing built from the blueprint (e.g. my red Car).</li>
<li><strong>Attribute</strong> - a variable that belongs to an object or class (data / state).</li>
<li><strong>Method</strong> - a function defined inside a class (behaviour).</li>
<li><strong>Message passing</strong> - objects interact by calling each other's methods.</li>
</ul>
<table border="1" cellpadding="4">
<tr><th>Procedural</th><th>Object-Oriented</th></tr>
<tr><td>Program = a list of functions run step by step</td><td>Program = objects that collaborate</td></tr>
<tr><td>Data and functions are separate</td><td>Data and methods live together in a class</td></tr>
<tr><td>Data is easily changed by any function</td><td>Data can be protected (encapsulation)</td></tr>
<tr><td>Reuse by copying or calling functions</td><td>Reuse by inheritance and composition</td></tr>
<tr><td>Adding a new "kind" of thing means editing many if/elif chains</td><td>Add a new class; existing code keeps working (polymorphism)</td></tr>
<tr><td>Best for small scripts and simple data pipelines</td><td>Best for large applications with many related concepts</td></tr>
</table>
<p><strong>The four pillars</strong>: <strong>Encapsulation</strong> (bundle data + methods, hide internals), <strong>Inheritance</strong> (reuse and extend existing classes), <strong>Polymorphism</strong> (same interface, different behaviour), <strong>Abstraction</strong> (expose only what matters, hide how). Each has its own topic below.</p>
<p><strong>When NOT to use OOP:</strong> Python does not force you into classes. A short script, a one-off calculation, or a simple function that transforms data does not need a class. A good rule: create a class when you have <em>data that travels together</em> and <em>behaviour that belongs to it</em>, or when you need many similar objects. Otherwise a function (or a dict / dataclass) is simpler.</p>`,
      diagrams: [
        { title: "The four pillars of OOP", code: String.raw`mindmap
  root((OOP))
    Encapsulation
      bundle data and methods
      restrict direct access
    Inheritance
      reuse parent code
    Polymorphism
      one interface many forms
    Abstraction
      hide details show essentials` }
      ],
      examples: [
        {
          title: "Same task: procedural vs OOP",
          code: String.raw`# Procedural
balance = 100
def deposit(amount):
    global balance
    balance += amount
deposit(50)
print("Procedural balance:", balance)

# Object-oriented
class Account:
    def __init__(self, balance):
        self.balance = balance
    def deposit(self, amount):
        self.balance += amount

acc = Account(100)
acc.deposit(50)
print("OOP balance:", acc.balance)`,
          explanation: `<p>Both print 150: <code>Procedural balance: 150</code> and <code>OOP balance: 150</code>. The procedural version relies on a global variable, so there can be only one account. In the OOP version the balance lives inside the object together with the <code>deposit</code> method, so many accounts can exist independently.</p>`
        },
        {
          title: "Real-world: modelling a Car",
          code: String.raw`class Car:
    def __init__(self, brand, speed=0):
        self.brand = brand
        self.speed = speed

    def accelerate(self, by):
        self.speed += by
        return self          # returning self allows chaining

    def brake(self):
        self.speed = 0

c = Car("Tata")
c.accelerate(40).accelerate(20)
print(c.brand, c.speed)
c.brake()
print(c.speed)`,
          explanation: `<p>Data (<code>brand</code>, <code>speed</code>) and behaviour (<code>accelerate</code>, <code>brake</code>) live together. Output: <code>Tata 60</code> then <code>0</code>. Because <code>accelerate</code> returns <code>self</code>, calls can be chained.</p>`
        },
        {
          title: "Gotcha: procedural data has no protection",
          code: String.raw`def make_student(name, marks):
    return {"name": name, "marks": marks}

def is_pass(student):
    return student["marks"] >= 40

s = make_student("Asha", 75)
print(is_pass(s))
s["marks"] = "seventy"        # nothing stops bad data
try:
    is_pass(s)
except TypeError as e:
    print("Error:", e)`,
          explanation: `<p>First prints <code>True</code>. After the dictionary is corrupted with a string, the comparison fails: <code>Error: '&gt;=' not supported between instances of 'str' and 'int'</code>. In OOP, a class can validate marks in one place (see <em>Encapsulation</em> and <em>Properties</em>).</p>`
        }
      ]
    },
    {
      title: "Everything is an Object: type(), id(), isinstance(), dir(), vars()",
      theory: `<p>In Python <strong>everything is an object</strong>: numbers, strings, lists, functions, modules and even classes. Each object has three things: an <strong>identity</strong> (never changes, <code>id(obj)</code>), a <strong>type</strong> (<code>type(obj)</code>) and a <strong>value</strong>. Knowing the tools that inspect objects makes classes much easier to understand and debug.</p>
<table border="1" cellpadding="4">
<tr><th>Tool</th><th>What it tells you</th></tr>
<tr><td><code>type(obj)</code></td><td>the exact class of obj</td></tr>
<tr><td><code>id(obj)</code></td><td>a unique integer identity (memory address in CPython) while the object lives</td></tr>
<tr><td><code>obj is other</code></td><td>True if both names refer to the <em>same</em> object (identity)</td></tr>
<tr><td><code>obj == other</code></td><td>True if values are equal (calls <code>__eq__</code>)</td></tr>
<tr><td><code>isinstance(obj, C)</code></td><td>True if obj is an instance of C <em>or any subclass</em> of C; accepts a tuple of classes</td></tr>
<tr><td><code>issubclass(A, B)</code></td><td>True if class A derives from B (a class counts as a subclass of itself)</td></tr>
<tr><td><code>obj.__class__</code></td><td>same as <code>type(obj)</code> for normal objects</td></tr>
<tr><td><code>Cls.__name__</code></td><td>the class name as a string</td></tr>
<tr><td><code>obj.__dict__</code> / <code>vars(obj)</code></td><td>dictionary of the object's own attributes</td></tr>
<tr><td><code>dir(obj)</code></td><td>sorted list of all attribute names reachable from obj (own + inherited)</td></tr>
<tr><td><code>hasattr / getattr / setattr / delattr</code></td><td>check/read/write/delete an attribute by <em>string</em> name</td></tr>
</table>
<p><strong>Classes are objects too.</strong> A class is an instance of <code>type</code> (the "metaclass"), and <code>type</code> itself is an instance of <code>type</code>. All classes ultimately inherit from <code>object</code>.</p>
<p><strong>Common mistakes:</strong> using <code>is</code> to compare values (<code>x is 1000</code> may be False; use <code>==</code>); using <code>type(x) == Cls</code> when <code>isinstance</code> is the correct check because it respects inheritance. Remember that <code>bool</code> is a subclass of <code>int</code>, so <code>isinstance(True, int)</code> is True.</p>`,
      examples: [
        {
          title: "type, isinstance, issubclass on built-in objects",
          code: String.raw`x = 42
print(type(x), type("hi"), type([1]), type(len), type(type))
print(isinstance(x, int), isinstance(True, int), isinstance(x, object))
print(issubclass(bool, int), issubclass(int, object))
print(isinstance(3.5, (int, float)))`,
          explanation: `<p>Line 1: <code>&lt;class 'int'&gt; &lt;class 'str'&gt; &lt;class 'list'&gt; &lt;class 'builtin_function_or_method'&gt; &lt;class 'type'&gt;</code>. Line 2: <code>True True True</code> (bool is an int; everything is an object). Line 3: <code>True True</code>. Line 4: <code>True</code> (tuple of classes means "any of these").</p>`
        },
        {
          title: "Inspecting a user-defined object",
          code: String.raw`class Dog:
    sound = "woof"
    def __init__(self, name):
        self.name = name
    def bark(self):
        return self.name + " says " + self.sound

d = Dog("Rex")
print(d.__class__, d.__class__.__name__, type(d) is Dog)
print(d.__dict__)
print(vars(d) == d.__dict__)
print(sorted(k for k in Dog.__dict__ if not k.startswith("__")))
print([n for n in dir(d) if not n.startswith("__")])
print(getattr(d, "name"), hasattr(d, "age"))`,
          explanation: `<p>Output line by line: <code>&lt;class '__main__.Dog'&gt; Dog True</code>; the object's own data <code>{'name': 'Rex'}</code>; <code>True</code>; class-level names <code>['bark', 'sound']</code>; <code>dir</code> includes own and class names: <code>['bark', 'name', 'sound']</code>; finally <code>Rex False</code>. Note that <code>name</code> lives in the object's <code>__dict__</code> while <code>bark</code> and <code>sound</code> live on the class.</p>`
        },
        {
          title: "Identity vs equality and aliasing",
          code: String.raw`a = [1, 2]
b = a              # same object, second name
c = [1, 2]         # equal value, different object
print(a is b, a is c, a == c)
print(id(a) == id(b))
b.append(3)
print(a)

class Cat:
    pass
def f():
    pass
f.note = "functions are objects"
print(f.note)
print(isinstance(Cat, type), type(Cat))`,
          explanation: `<p><code>True False True</code>: <code>a</code> and <code>b</code> are the same object, <code>c</code> only equals it. Then <code>True</code>. Because <code>b</code> is an alias, appending through <code>b</code> changes <code>a</code>: <code>[1, 2, 3]</code>. A function can hold attributes: <code>functions are objects</code>. Finally the class is itself an object of type <code>type</code>: <code>True &lt;class 'type'&gt;</code>.</p>`
        },
        {
          title: "Interview gotcha: type() vs isinstance()",
          code: String.raw`class Animal:
    pass
class Dog(Animal):
    pass

d = Dog()
print(type(d) == Animal)
print(isinstance(d, Animal))
print(type(True) == int, isinstance(True, int))`,
          explanation: `<p><code>False</code> (the exact type is Dog), <code>True</code> (a Dog is an Animal), then <code>False True</code>. Prefer <code>isinstance</code> so that subclasses are accepted.</p>`
        }
      ]
    },
    {
      title: "Classes and Objects, Attributes and Methods",
      theory: `<p>A <strong>class</strong> is a blueprint; an <strong>object</strong> (instance) is a real thing built from that blueprint. Defining a class does not create any object - it only describes what objects will look like. You can build many objects from one class, and each has its own separate data.</p>
<p><strong>Step by step: what Python does</strong></p>
<ul>
<li><code>class Dog:</code> runs the class body once and creates a <em>class object</em> named <code>Dog</code>, stored in the current namespace. Names defined inside the body (variables and <code>def</code>s) become the class's attributes.</li>
<li><code>d = Dog()</code> calls the class, which creates a new empty instance and (if present) runs <code>__init__</code> on it. The result is bound to the name <code>d</code>.</li>
<li><code>d.bark()</code> looks up <code>bark</code> (first on the object, then on the class) and calls it, automatically passing <code>d</code> as the first argument <code>self</code>. So <code>d.bark()</code> is the same as <code>Dog.bark(d)</code>.</li>
</ul>
<p><strong>Attributes</strong> hold data (state): <code>d.name</code>. <strong>Methods</strong> are functions inside the class that describe behaviour: <code>d.bark()</code>. Both are accessed with the <strong>dot operator</strong>.</p>
<p><strong>Rules and naming:</strong></p>
<ul>
<li>Class names use <code>CapWords</code> (<code>BankAccount</code>); methods and attributes use <code>snake_case</code>.</li>
<li>Python lets you add attributes to an existing object at any time (<code>d.age = 3</code>) - flexible, but it makes typos silent. Set all attributes in <code>__init__</code> instead.</li>
<li>Objects are <strong>reference types</strong>: <code>q = p</code> does not copy the object, it gives it a second name. Changes through <code>q</code> are visible through <code>p</code>.</li>
<li>An empty class is legal: <code>class Empty: pass</code>.</li>
</ul>
<p><strong>Common mistakes:</strong> forgetting <code>self</code> as the first method parameter, forgetting the parentheses when creating an object (<code>d = Dog</code> binds the class itself, not an instance), and calling a method on the class instead of an object.</p>`,
      diagrams: [
        { title: "One class (blueprint), many objects", code: String.raw`classDiagram
  class Dog {
    +species
    +name
    +bark()
  }
  Dog <.. rex : instance of
  Dog <.. bruno : instance of` }
      ],
      examples: [
        {
          title: "First class",
          code: String.raw`class Dog:
    species = "Canis familiaris"

    def bark(self):
        print("Woof!")

d1 = Dog()
d2 = Dog()
d1.name = "Rex"        # attribute added to one object
d2.name = "Bruno"
d1.bark()
print(d1.name, d2.name)
print(type(d1))
print(isinstance(d1, Dog))`,
          explanation: `<p>Prints <code>Woof!</code>, <code>Rex Bruno</code>, <code>&lt;class '__main__.Dog'&gt;</code> and <code>True</code>. d1 and d2 are separate objects of the same class.</p>`
        },
        {
          title: "Attributes and methods working together; aliasing",
          code: String.raw`class Point:
    def __init__(self, x=0, y=0):
        self.x = x
        self.y = y
    def move(self, dx, dy):
        self.x += dx
        self.y += dy
    def distance_to_origin(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

p = Point(3, 4)
print(p.distance_to_origin())
p.move(3, -4)
print(p.x, p.y)
q = p            # alias, NOT a copy
q.move(1, 1)
print(p.x, p.y)`,
          explanation: `<p><code>5.0</code> (3-4-5 triangle). After <code>move(3, -4)</code> the point is <code>6 0</code>. Since <code>q</code> is just another name for the same object, <code>q.move(1, 1)</code> changes p too: <code>7 1</code>.</p>`
        },
        {
          title: "Common mistake: forgetting self",
          code: String.raw`class Greeter:
    def hello():             # forgot self
        print("hi")

g = Greeter()
try:
    g.hello()
except TypeError as e:
    print("Error:", e)
Greeter.hello()              # works only because no instance is involved`,
          explanation: `<p><code>g.hello()</code> automatically passes <code>g</code>, but the method accepts no parameters, so Python raises <code>Error: Greeter.hello() takes 0 positional arguments but 1 was given</code>. The direct call through the class prints <code>hi</code>. Fix: write <code>def hello(self):</code>.</p>`
        },
        {
          title: "Gotcha: class without parentheses is not an object",
          code: String.raw`class Box:
    def __init__(self):
        self.items = []

b = Box          # no parentheses: this is the class itself
print(b is Box, type(b))
try:
    b.items
except AttributeError as e:
    print("Error:", e)
b = Box()        # now an instance
print(b.items, type(b).__name__)`,
          explanation: `<p><code>True &lt;class 'type'&gt;</code> - <code>b</code> is just another name for the class. Accessing <code>items</code> fails because only instances created by <code>__init__</code> have it: <code>Error: type object 'Box' has no attribute 'items'</code>. With <code>Box()</code> it works: <code>[] Box</code>.</p>`
        }
      ]
    },
    {
      title: "Constructor __init__, self and Instance Variables",
      theory: `<p>If every object had to be built and then filled in line by line (<code>d.name = ...</code>, <code>d.age = ...</code>) you could forget a field and end up with half-built objects. The <strong>constructor</strong> solves this: <code>__init__</code> runs automatically right after an object is created and sets up its starting state.</p>
<p><strong>What happens on <code>Student("Asha", 90)</code></strong></p>
<ul>
<li>Python creates a new empty object (via <code>__new__</code>).</li>
<li>It calls <code>Student.__init__(new_object, "Asha", 90)</code>. The new object becomes <code>self</code>.</li>
<li>Inside <code>__init__</code>, <code>self.name = name</code> stores data on that object.</li>
<li>The finished object is returned to the caller.</li>
</ul>
<p><strong><code>self</code></strong> is the object the method is working on. It is just a normal parameter that Python fills in for you, and the name <code>self</code> is a strong convention (not a keyword). Without <code>self.</code> in front, a variable is only a temporary <em>local</em> variable and disappears when the method ends.</p>
<p><strong>Instance variables</strong> are created by assigning to <code>self.something</code>. Each object has its own copy, stored in its <code>__dict__</code>.</p>
<table border="1" cellpadding="4">
<tr><th>Concept</th><th>Rule</th></tr>
<tr><td>Parameters with defaults</td><td><code>def __init__(self, name, marks=0)</code> lets callers omit marks. Python has no constructor overloading; use defaults or <code>@classmethod</code> alternative constructors.</td></tr>
<tr><td>Return value</td><td><code>__init__</code> must return <code>None</code>; returning anything else raises <code>TypeError</code>.</td></tr>
<tr><td>Validation</td><td>Raise <code>ValueError</code>/<code>TypeError</code> in <code>__init__</code> so invalid objects are never created.</td></tr>
<tr><td>Inheritance</td><td>If a child defines <code>__init__</code>, the parent's one is not run automatically - call <code>super().__init__(...)</code>.</td></tr>
<tr><td>Not defined</td><td>If you define no <code>__init__</code>, the object is created with no attributes (the inherited <code>object.__init__</code> is used).</td></tr>
</table>
<p><strong>Best practice:</strong> define <em>every</em> instance attribute inside <code>__init__</code>, even if its first value is <code>None</code>, so readers can see the full shape of the object in one place. <strong>Common mistakes:</strong> writing <code>name = n</code> instead of <code>self.name = n</code>, and using a mutable default argument such as <code>def __init__(self, items=[])</code> (all objects would share one list - use <code>None</code> and create the list inside).</p>`,
      diagrams: [
        { title: "What happens when you write Student(...)", code: String.raw`sequenceDiagram
  participant Code
  participant Class as Student class
  participant Obj as new object
  Code->>Class: Student("Asha", 90)
  Class->>Obj: create empty object
  Class->>Obj: __init__(self, "Asha", 90)
  Obj->>Obj: set self.name and self.marks
  Class-->>Code: return the object` }
      ],
      examples: [
        {
          title: "Constructor and self",
          code: String.raw`class Student:
    def __init__(self, name, marks=0):
        self.name = name        # instance variables
        self.marks = marks

    def info(self):
        print(self.name, "scored", self.marks)

s1 = Student("Asha", 90)
s2 = Student("Ravi")
s1.info()
s2.info()
s2.marks = 55
s2.info()
print(s1.__dict__)`,
          explanation: `<p>Output: <code>Asha scored 90</code>, <code>Ravi scored 0</code>, <code>Ravi scored 55</code>, and the object's attribute dict <code>{'name': 'Asha', 'marks': 90}</code>. Each object holds its own values.</p>`
        },
        {
          title: "Default values and validation in __init__",
          code: String.raw`class Rectangle:
    def __init__(self, w=1, h=1):
        if w <= 0 or h <= 0:
            raise ValueError("sides must be positive")
        self.w, self.h = w, h

    def area(self):
        return self.w * self.h

print(Rectangle().area(), Rectangle(3).area(), Rectangle(3, 4).area())
try:
    Rectangle(-1, 2)
except ValueError as e:
    print("Error:", e)`,
          explanation: `<p>Defaults give <code>1 3 12</code>. Raising inside <code>__init__</code> stops the object from being created with bad data: <code>Error: sides must be positive</code>.</p>`
        },
        {
          title: "self is the object itself",
          code: String.raw`class Demo:
    def who(self):
        return self

d = Demo()
print(d.who() is d)
print(Demo.who(d) is d)      # what d.who() really does`,
          explanation: `<p>Both lines print <code>True</code>. <code>d.who()</code> is shorthand for <code>Demo.who(d)</code>: Python passes the object as <code>self</code>.</p>`
        },
        {
          title: "Common mistakes in __init__",
          code: String.raw`class Bad:
    def __init__(self, n):
        name = n              # local variable, lost after __init__
b = Bad("x")
print(hasattr(b, "name"))

class Returns:
    def __init__(self):
        return 5              # not allowed
try:
    Returns()
except TypeError as e:
    print("Error:", e)

class Shared:
    def __init__(self, items=[]):     # mutable default trap
        self.items = items
a, c = Shared(), Shared()
a.items.append(1)
print(c.items)`,
          explanation: `<p>First <code>False</code>: without <code>self.</code> no attribute was created. Then <code>Error: __init__() should return None, not 'int'</code>. Finally <code>[1]</code>: both objects share the single default list, so appending through <code>a</code> shows up in <code>c</code>. Use <code>items=None</code> and create a new list inside.</p>`
        }
      ]
    },
    {
      title: "Class Variables vs Instance Variables; Attribute Lookup and Shadowing",
      theory: `<p>Data in a class can live in two places, and mixing them up is one of the most common sources of OOP bugs.</p>
<table border="1" cellpadding="4">
<tr><th></th><th>Instance variable</th><th>Class variable</th></tr>
<tr><td>Defined</td><td>inside methods with <code>self.x = ...</code></td><td>directly in the class body</td></tr>
<tr><td>Stored in</td><td>the object's <code>__dict__</code></td><td>the class's <code>__dict__</code></td></tr>
<tr><td>Shared?</td><td>No - each object has its own</td><td>Yes - one copy shared by all objects</td></tr>
<tr><td>Typical use</td><td>name, balance, price (per-object state)</td><td>constants, counters, defaults (e.g. <code>interest_rate</code>)</td></tr>
<tr><td>Change for everyone</td><td>not possible with one assignment</td><td><code>ClassName.x = value</code></td></tr>
</table>
<p><strong>Attribute lookup order.</strong> When you read <code>obj.x</code> Python searches: (1) the object's own <code>__dict__</code>; (2) the object's class; (3) the class's parents in MRO order. The first match wins. If nothing is found you get <code>AttributeError</code>.</p>
<p><strong>Assignment always targets the object.</strong> <code>obj.x = 5</code> never changes a class variable; it creates (or updates) an <em>instance</em> variable that <strong>shadows</strong> the class variable for that object only. To change the shared value write <code>ClassName.x = 5</code>. Deleting the instance attribute (<code>del obj.x</code>) makes the class variable visible again.</p>
<p><strong>Two classic traps</strong></p>
<ul>
<li><strong>Mutable class attribute:</strong> <code>items = []</code> in the class body creates <em>one</em> list shared by every object. Appending through any object changes it for all. Create lists/dicts in <code>__init__</code> instead.</li>
<li><strong>Augmented assignment:</strong> <code>self.count += 1</code> means <code>self.count = self.count + 1</code>: it reads the class value, then creates an instance variable. The class counter is not changed. Use <code>ClassName.count += 1</code> (or <code>type(self).count += 1</code>).</li>
</ul>
<p>Immutable class variables (numbers, strings, tuples) used as constants or defaults are perfectly safe.</p>`,
      examples: [
        {
          title: "Counting objects with a class variable",
          code: String.raw`class Employee:
    company = "SLB"
    count = 0

    def __init__(self, name):
        self.name = name
        Employee.count += 1

a = Employee("Asha")
b = Employee("Ravi")
print(Employee.count, a.count, b.count)
print(a.company, Employee.company)`,
          explanation: `<p><code>2 2 2</code> - one shared counter, readable through the class or any instance. Then <code>SLB SLB</code>.</p>`
        },
        {
          title: "Lookup order and shadowing",
          code: String.raw`class P:
    x = "class"

p = P()
print(p.x)
p.x = "instance"          # creates an instance attribute
print(p.x, P.x)
del p.x                   # remove the shadowing attribute
print(p.x)

a = P()
b = P()
a.x = 99
print(a.x, b.x, P.x)
P.x = 20
print(a.x, b.x, P.x)`,
          explanation: `<p><code>class</code>; then <code>instance class</code>; after the delete <code>class</code> again. For a and b: <code>99 class class</code>. After changing the class variable: <code>99 20 20</code> - a keeps its own shadowing copy, b sees the new shared value.</p>`
        },
        {
          title: "Trap: self.count += 1",
          code: String.raw`class C:
    n = 0
    def inc(self):
        self.n += 1          # reads C.n, writes instance n

a = C()
a.inc()
a.inc()
print(a.n, C.n, a.__dict__)

class D:
    n = 0
    def inc(self):
        D.n += 1             # correct for a shared counter
d1, d2 = D(), D()
d1.inc(); d2.inc()
print(D.n, d1.n, d2.n)`,
          explanation: `<p>First: <code>2 0 {'n': 2}</code> - the class counter never changed; a got its own <code>n</code>. Second: <code>2 2 2</code>.</p>`
        },
        {
          title: "Trap: shared mutable class variable",
          code: String.raw`class Basket:
    items = []                 # one list shared by ALL baskets
    def add(self, x):
        self.items.append(x)

a = Basket()
b = Basket()
a.add("apple")
print(b.items)

class GoodBasket:
    def __init__(self):
        self.items = []        # each object gets its own list
    def add(self, x):
        self.items.append(x)

g1 = GoodBasket()
g2 = GoodBasket()
g1.add("apple")
print(g2.items)`,
          explanation: `<p>The first print shows <code>['apple']</code> - b sees what was added through a because the list belongs to the class. With the list created in <code>__init__</code>, g2 is unaffected: <code>[]</code>.</p>`
        }
      ]
    },
    {
      title: "Instance Methods, Class Methods (@classmethod) and Static Methods (@staticmethod)",
      theory: `<p>A class can contain three kinds of methods. The difference is <em>what the method needs to know</em>.</p>
<table border="1" cellpadding="4">
<tr><th>Kind</th><th>Decorator</th><th>First parameter</th><th>Can use</th><th>Typical use</th></tr>
<tr><td><strong>Instance method</strong></td><td>none</td><td><code>self</code> (the object)</td><td>instance data and class data</td><td>behaviour of one object: <code>acc.deposit(50)</code></td></tr>
<tr><td><strong>Class method</strong></td><td><code>@classmethod</code></td><td><code>cls</code> (the class)</td><td>class data only</td><td>alternative constructors (<code>from_string</code>), factory methods, changing class-wide settings</td></tr>
<tr><td><strong>Static method</strong></td><td><code>@staticmethod</code></td><td>nothing extra</td><td>neither self nor cls</td><td>a utility function that logically belongs to the class (validators, converters)</td></tr>
</table>
<p><strong>Instance methods</strong> are the default. Python passes the object automatically. Calling <code>Class.method()</code> without an object fails because <code>self</code> is missing.</p>
<p><strong>Class methods</strong> receive the class itself. Their killer feature: <strong>alternative constructors</strong>. Python allows only one <code>__init__</code>, so to build an object from other input (a string, a dict, a file row) you write <code>@classmethod def from_string(cls, text): ... return cls(...)</code>. Using <code>cls(...)</code> instead of the class name means subclasses automatically get objects of their own type.</p>
<p><strong>Static methods</strong> are ordinary functions placed inside a class for organisation. They get no automatic first argument. If a static method never touches the class or its objects, ask yourself whether a plain module-level function would be clearer.</p>
<p><strong>How to choose:</strong> need object data → instance method. Need only class-level data or want to create objects → class method. Need neither → static method. All three can be called on the class (<code>Cls.m()</code>) and on instances (<code>obj.m()</code>); only instance methods require an object.</p>
<p><strong>Common mistakes:</strong> forgetting the decorator (the method then expects <code>self</code>), using a static method when you need <code>cls</code> (hard-coding the class name breaks subclasses), and overusing static methods.</p>`,
      examples: [
        {
          title: "All three kinds together",
          code: String.raw`class Employee:
    company = "SLB"
    count = 0

    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
        Employee.count += 1

    def show(self):                      # instance method
        print(self.name, self.salary, self.company)

    @classmethod
    def from_string(cls, text):          # alternative constructor
        name, salary = text.split("-")
        return cls(name, int(salary))

    @staticmethod
    def is_valid_salary(x):              # utility
        return x > 0

e1 = Employee("Asha", 5000)
e2 = Employee.from_string("Ravi-6000")
e1.show(); e2.show()
print(Employee.count)
print(Employee.is_valid_salary(-5))`,
          explanation: `<p>Output: <code>Asha 5000 SLB</code>, <code>Ravi 6000 SLB</code>, <code>2</code> (shared counter), <code>False</code>. <code>from_string</code> builds an Employee from text using <code>cls</code>.</p>`
        },
        {
          title: "cls makes factories subclass-friendly",
          code: String.raw`class Shape:
    @classmethod
    def create(cls):
        return cls()
    def name(self):
        return type(self).__name__

class Circle(Shape):
    pass

print(Circle.create().name(), Shape.create().name())`,
          explanation: `<p><code>Circle.create()</code> passes <code>Circle</code> as <code>cls</code>, so the result is a Circle: output <code>Circle Shape</code>. Had the method hard-coded <code>Shape()</code>, the first answer would be <code>Shape</code>.</p>`
        },
        {
          title: "Common mistake: calling an instance method on the class",
          code: String.raw`class A:
    def m(self):
        return "m"

try:
    A.m()
except TypeError as e:
    print("Error:", e)
print(A.m(A()))           # passing the object explicitly works
print(A().m())`,
          explanation: `<p><code>Error: A.m() missing 1 required positional argument: 'self'</code>, then <code>m</code>, then <code>m</code>.</p>`
        },
        {
          title: "Static and class methods called through instances",
          code: String.raw`class MathUtil:
    @staticmethod
    def add(a, b):
        return a + b
    @classmethod
    def whoami(cls):
        return cls.__name__

m = MathUtil()
print(MathUtil.add(2, 3), m.add(2, 3))
print(MathUtil.whoami(), m.whoami())`,
          explanation: `<p><code>5 5</code> and <code>MathUtil MathUtil</code>. Both kinds work when called through the class or an instance.</p>`
        }
      ]
    },
    {
      title: "Object Lifecycle: __new__, __init__ and __del__",
      theory: `<p>An object goes through three stages. Understanding them clears up a frequent interview question: <em>"Is <code>__init__</code> really the constructor?"</em></p>
<ul>
<li><strong><code>__new__(cls, ...)</code></strong> - the real <em>creator</em>. It is a static-like method that allocates and returns a new, empty instance. You rarely override it. Typical reasons: singletons, immutable subclasses (<code>int</code>, <code>str</code>, <code>tuple</code>) and caching.</li>
<li><strong><code>__init__(self, ...)</code></strong> - the <em>initializer</em>. It receives the already-created object and fills in its attributes. Returns <code>None</code>. Called only if <code>__new__</code> returned an instance of the class.</li>
<li><strong><code>__del__(self)</code></strong> - the <em>finalizer</em>. Called when the last reference to the object disappears and it is about to be garbage-collected.</li>
</ul>
<p><strong>Order for <code>obj = Cls(args)</code>:</strong> <code>Cls.__new__(Cls, args)</code> then <code>Cls.__init__(obj, args)</code>.</p>
<p><strong>About <code>__del__</code>:</strong></p>
<ul>
<li><code>del obj</code> only removes one <em>name</em>. The object is destroyed (and <code>__del__</code> runs) only when its reference count reaches zero.</li>
<li>Timing is not guaranteed on all Python implementations, and exceptions inside <code>__del__</code> are ignored. Do not rely on it to release files, locks or connections.</li>
<li><strong>Best practice:</strong> use a context manager (<code>with</code>, see <code>__enter__</code>/<code>__exit__</code>) or <code>try/finally</code> for cleanup.</li>
</ul>
<table border="1" cellpadding="4">
<tr><th><code>__new__</code></th><th><code>__init__</code></th></tr>
<tr><td>Creates the object</td><td>Initialises the existing object</td></tr>
<tr><td>First parameter <code>cls</code>, must return an instance</td><td>First parameter <code>self</code>, returns <code>None</code></td></tr>
<tr><td>Called first</td><td>Called second</td></tr>
<tr><td>Needed for immutable types and singletons</td><td>Used in almost every class</td></tr>
</table>`,
      examples: [
        {
          title: "The three lifecycle methods in order",
          code: String.raw`class Demo:
    def __new__(cls, *args):
        print("__new__ creates the object")
        return super().__new__(cls)
    def __init__(self, v):
        print("__init__ initialises it")
        self.v = v
    def __del__(self):
        print("__del__ called")

d = Demo(1)
del d
print("after del")`,
          explanation: `<p>Output in this order: <code>__new__ creates the object</code>, <code>__init__ initialises it</code>, <code>__del__ called</code> (the only reference was removed), <code>after del</code>.</p>`
        },
        {
          title: "del removes a name, not necessarily the object",
          code: String.raw`class T:
    def __del__(self):
        print("T gone")

a = T()
b = a
del a
print("a deleted, b still alive")
del b
print("end")`,
          explanation: `<p><code>a deleted, b still alive</code> first, because <code>b</code> still references the object. After <code>del b</code> the count hits zero: <code>T gone</code>, then <code>end</code>.</p>`
        },
        {
          title: "Singleton with __new__",
          code: String.raw`class Config:
    _instance = None
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

a = Config()
b = Config()
print(a is b)

class S:
    _inst = None
    calls = 0
    def __new__(cls):
        if cls._inst is None:
            cls._inst = super().__new__(cls)
        return cls._inst
    def __init__(self):
        S.calls += 1
S(); S()
print(S.calls)`,
          explanation: `<p><code>True</code> - both names point at the one instance. Gotcha: although only one object exists, <code>__init__</code> runs on every call, so <code>S.calls</code> is <code>2</code>.</p>`
        }
      ]
    },
    {
      title: "Encapsulation: Public, Protected, Private and Name Mangling",
      theory: `<p><strong>The problem:</strong> if anyone can write <code>account.balance = -1000000</code>, the object cannot guarantee that it stays valid. <strong>Encapsulation</strong> means (1) bundling data and the methods that work on it into one class, and (2) <strong>restricting direct access</strong> to the internals so that data changes only through controlled methods that can validate and log.</p>
<table border="1" cellpadding="4">
<tr><th>Level</th><th>Syntax</th><th>Meaning in Python</th></tr>
<tr><td>Public</td><td><code>name</code></td><td>Part of the official interface. Use freely.</td></tr>
<tr><td>Protected</td><td><code>_name</code></td><td>Convention only: "internal, for this class and subclasses". Python does not stop you.</td></tr>
<tr><td>Private</td><td><code>__name</code></td><td>Name mangling: stored as <code>_ClassName__name</code>. Prevents accidental access and accidental clashes in subclasses.</td></tr>
</table>
<p><strong>Name mangling in detail.</strong> Inside <code>class Bank</code>, <code>self.__balance</code> is silently rewritten to <code>self._Bank__balance</code>. From outside, <code>acc.__balance</code> is looked up literally and fails with <code>AttributeError</code>. A subclass <code>Savings</code> that defines its own <code>__balance</code> gets <code>_Savings__balance</code>, so the two never collide. Names that start <em>and</em> end with double underscores (<code>__init__</code>) are not mangled.</p>
<p><strong>Python is not Java.</strong> There is no real private. The philosophy is "we are all consenting adults": the underscores communicate intent, and anyone who deliberately reaches in is responsible for the consequences. So encapsulation in Python is about <em>design discipline</em> rather than security.</p>
<p><strong>Good practice:</strong></p>
<ul>
<li>Make attributes public by default; use <code>_x</code> for internals; use <code>__x</code> only when you really need to avoid subclass clashes.</li>
<li>Do not write trivial getters/setters like Java. Start with a plain public attribute; if you later need validation, convert it into a <code>@property</code> without changing callers (next topics).</li>
<li>Expose behaviour (<code>deposit</code>, <code>withdraw</code>) rather than raw data.</li>
</ul>
<p><strong>Common mistakes:</strong> believing <code>__x</code> is secure, and writing <code>obj.__x = 5</code> from outside, which just creates a <em>new, unrelated</em> public attribute literally named <code>__x</code>.</p>`,
      examples: [
        {
          title: "Public, protected, private and name mangling",
          code: String.raw`class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner          # public
        self._branch = "Pune"       # protected (convention)
        self.__balance = balance    # private

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

    def get_balance(self):
        return self.__balance

acc = BankAccount("Asha", 1000)
acc.deposit(500)
print(acc.owner, acc._branch, acc.get_balance())
try:
    print(acc.__balance)
except AttributeError as e:
    print("Error:", e)
print(acc._BankAccount__balance)   # mangled name`,
          explanation: `<p>Prints <code>Asha Pune 1500</code>. Direct <code>acc.__balance</code> raises AttributeError (message: <code>'BankAccount' object has no attribute '__balance'</code>). Using the mangled name <code>_BankAccount__balance</code> still reveals <code>1500</code>, showing it is protection by convention.</p>`
        },
        {
          title: "Name mangling and subclasses",
          code: String.raw`class Base:
    def __init__(self):
        self.__secret = "base"
        self._hint = "h"
    def reveal(self):
        return self.__secret

class Child(Base):
    def __init__(self):
        super().__init__()
        self.__secret = "child"     # a different, separate attribute

c = Child()
print(c.reveal())
print(sorted(vars(c)))`,
          explanation: `<p>Each class mangles <code>__secret</code> with its own name, so Child does not overwrite Base's. <code>reveal()</code> prints <code>base</code>, and the attributes are <code>['_Base__secret', '_Child__secret', '_hint']</code>.</p>`
        },
        {
          title: "Protecting an invariant; the outside-assignment gotcha",
          code: String.raw`class Thermostat:
    def __init__(self):
        self.__target = 20
    def set_target(self, t):
        if not 10 <= t <= 30:
            raise ValueError("target must be 10-30")
        self.__target = t
    def get_target(self):
        return self.__target

t = Thermostat()
t.set_target(25)
print(t.get_target())
try:
    t.set_target(99)
except ValueError as e:
    print(e)
t.__target = 99          # creates a NEW public attribute
print(t.get_target(), t.__target)`,
          explanation: `<p><code>25</code>, then the validation message <code>target must be 10-30</code>. The assignment from outside does not touch the real private value; it creates a separate attribute, so the last line prints <code>25 99</code>.</p>`
        }
      ]
    },
    {
      title: "Getters, Setters and the @property Decorator",
      theory: `<p>Encapsulation sometimes needs <em>control</em> over reading and writing an attribute (validate on write, compute on read). Languages like Java force you to write <code>getAge()</code>/<code>setAge()</code> from day one. Python offers a better way: <strong>properties</strong>. To the caller it still looks like a plain attribute (<code>p.age</code>, <code>p.age = 5</code>), but your code runs behind the scenes.</p>
<table border="1" cellpadding="4">
<tr><th>Decorator</th><th>Runs when</th><th>Purpose</th></tr>
<tr><td><code>@property</code></td><td><code>obj.age</code> (read)</td><td>getter; also lets you create <strong>computed</strong> attributes</td></tr>
<tr><td><code>@age.setter</code></td><td><code>obj.age = value</code></td><td>setter; validate or convert the value</td></tr>
<tr><td><code>@age.deleter</code></td><td><code>del obj.age</code></td><td>deleter (rarely needed)</td></tr>
</table>
<p><strong>The pattern</strong></p>
<ul>
<li>Store the real value in a protected/private attribute (<code>self._age</code>).</li>
<li>Create the property with the <em>public</em> name (<code>age</code>).</li>
<li>In <code>__init__</code> assign through the public name (<code>self.age = age</code>) so the setter validates the initial value too.</li>
<li>The setter must have the <strong>same name</strong> as the property and be decorated with <code>@name.setter</code>.</li>
</ul>
<p><strong>Why properties beat get_/set_ methods:</strong> you can start with a plain attribute and add validation later <em>without changing any calling code</em> (backward compatibility). A property without a setter is <strong>read-only</strong>: assigning raises <code>AttributeError</code>.</p>
<p><strong>Common mistakes:</strong></p>
<ul>
<li><strong>Infinite recursion</strong> - the getter <code>return self.age</code> calls itself forever. Always read/write the underscore attribute inside the property.</li>
<li>Defining the setter with a different name, which replaces the property by accident.</li>
<li>Expensive work inside a property: callers assume attribute access is cheap. Use a normal method for slow operations.</li>
</ul>
<p><strong>When NOT to use:</strong> if an attribute needs no validation or computation, keep it a plain public attribute.</p>`,
      examples: [
        {
          title: "Property with validation",
          code: String.raw`class Person:
    def __init__(self, age):
        self.age = age          # goes through the setter

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value):
        if value < 0:
            raise ValueError("age cannot be negative")
        self._age = value

    @property
    def is_adult(self):         # computed, read-only
        return self._age >= 18

p = Person(20)
print(p.age, p.is_adult)
p.age = 10
print(p.age, p.is_adult)
try:
    p.age = -5
except ValueError as e:
    print("Error:", e)
try:
    p.is_adult = True
except AttributeError:
    print("read-only")`,
          explanation: `<p>Output: <code>20 True</code>, <code>10 False</code>, <code>Error: age cannot be negative</code>, <code>read-only</code>.</p>`
        },
        {
          title: "Property that converts units",
          code: String.raw`class Temp:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def fahrenheit(self):
        return self.celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, f):
        self.celsius = (f - 32) * 5 / 9

t = Temp(100)
print(t.fahrenheit)
t.fahrenheit = 32
print(t.celsius)`,
          explanation: `<p>The property looks like a plain attribute but computes on access. Output: <code>212.0</code>, then after setting Fahrenheit to 32, <code>0.0</code>. Only <code>celsius</code> is stored, so the two can never disagree.</p>`
        },
        {
          title: "Common mistake: property calling itself",
          code: String.raw`class Bad:
    @property
    def x(self):
        return self.x          # calls the property again, forever

try:
    Bad().x
except RecursionError:
    print("RecursionError: property calls itself")

class Good:
    def __init__(self):
        self._x = 7
    @property
    def x(self):
        return self._x
print(Good().x)`,
          explanation: `<p><code>RecursionError: property calls itself</code>, then the fixed version prints <code>7</code>. Store data in <code>_x</code>, expose it as <code>x</code>.</p>`
        },
        {
          title: "Read-only property and a deleter",
          code: String.raw`class Circle:
    def __init__(self, r):
        self._r = r
    @property
    def area(self):
        return round(3.14159 * self._r ** 2, 2)
    @property
    def radius(self):
        return self._r
    @radius.deleter
    def radius(self):
        print("radius deleted")
        self._r = None

c = Circle(2)
print(c.area, c.radius)
del c.radius
print(c.radius)
try:
    c.area = 5
except AttributeError as e:
    print("Error:", e)`,
          explanation: `<p><code>12.57 2</code>; then the deleter prints <code>radius deleted</code>, and <code>None</code>. Setting a property that has no setter fails; the message is <code>Error: property 'area' of 'Circle' object has no setter</code>.</p>`
        }
      ]
    },
    {
      title: "Inheritance: Single, Multilevel, Hierarchical",
      theory: `<p><strong>The problem:</strong> a <code>Dog</code>, a <code>Cat</code> and a <code>Cow</code> all eat, sleep and have a name. Copy-pasting those methods into each class means fixing every bug three times. <strong>Inheritance</strong> lets a <em>child (derived/sub) class</em> automatically get the attributes and methods of a <em>parent (base/super) class</em>: <code>class Dog(Animal):</code>. It models an <strong>"is-a"</strong> relationship (a Dog <em>is an</em> Animal) and is the main tool for code reuse.</p>
<p><strong>What the child can do</strong></p>
<ul>
<li><strong>Inherit</strong> everything not redefined (methods, class variables, and the parent's <code>__init__</code> if the child has none).</li>
<li><strong>Extend</strong> by adding new methods and attributes.</li>
<li><strong>Override</strong> a method by defining one with the same name; the child's version wins for child objects.</li>
<li>Reuse the parent's version inside an override via <code>super().method()</code>.</li>
</ul>
<table border="1" cellpadding="4">
<tr><th>Type</th><th>Shape</th><th>Example</th></tr>
<tr><td>Single</td><td>one parent, one child</td><td><code>class Dog(Animal)</code></td></tr>
<tr><td>Multilevel</td><td>chain A &rarr; B &rarr; C</td><td><code>Animal &rarr; Dog &rarr; Puppy</code></td></tr>
<tr><td>Hierarchical</td><td>one parent, many children</td><td><code>Dog(Animal)</code> and <code>Cat(Animal)</code></td></tr>
<tr><td>Multiple</td><td>one child, many parents</td><td><code>class Duck(Flyer, Swimmer)</code> (next topic)</td></tr>
<tr><td>Hybrid</td><td>a mix of the above (e.g. the diamond)</td><td><code>D(B, C)</code> where B, C derive from A</td></tr>
</table>
<p><strong>Useful tools:</strong> <code>issubclass(Child, Parent)</code>, <code>isinstance(obj, Parent)</code> (True for instances of subclasses too), <code>Child.__bases__</code> (direct parents) and <code>Child.__mro__</code>. Every class implicitly inherits from <code>object</code>.</p>
<p><strong>Common mistakes:</strong></p>
<ul>
<li>Overriding <code>__init__</code> and forgetting <code>super().__init__()</code>, so inherited attributes are never created.</li>
<li>Using inheritance for "has-a" relationships (a Car is not an Engine) - use composition instead.</li>
<li>Deep hierarchies (5+ levels): hard to read and fragile. Keep them shallow.</li>
</ul>
<p><strong>Liskov rule of thumb:</strong> a child object should work anywhere a parent object is expected, without surprises.</p>`,
      diagrams: [
        { title: "Multilevel (Animal, Dog, Puppy) and hierarchical (Dog and Cat)", code: String.raw`classDiagram
  Animal <|-- Dog
  Animal <|-- Cat
  Dog <|-- Puppy
  class Animal {
    +eat()
  }
  class Dog {
    +bark()
  }
  class Cat {
    +meow()
  }
  class Puppy {
    +weep()
  }` }
      ],
      examples: [
        {
          title: "Single, multilevel and hierarchical",
          code: String.raw`class Animal:
    def eat(self):
        print("eating")

class Dog(Animal):          # single inheritance
    def bark(self):
        print("woof")

class Puppy(Dog):           # multilevel: Animal -> Dog -> Puppy
    def weep(self):
        print("whimper")

class Cat(Animal):          # hierarchical: Dog and Cat share Animal
    def meow(self):
        print("meow")

p = Puppy()
p.eat(); p.bark(); p.weep()
Cat().meow()
print(issubclass(Puppy, Animal), isinstance(p, Dog))`,
          explanation: `<p>Output: <code>eating</code>, <code>woof</code>, <code>whimper</code>, <code>meow</code>, <code>True True</code>. Puppy inherits from both Dog and Animal.</p>`
        },
        {
          title: "Hierarchical inheritance: shared base class",
          code: String.raw`class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
    def annual(self):
        return self.salary * 12

class Developer(Employee):
    def bonus(self):
        return self.salary * 0.1

class Tester(Employee):
    pass

staff = [Developer("Asha", 1000), Tester("Ravi", 800)]
for s in staff:
    print(s.name, s.annual(), isinstance(s, Developer))
print(staff[0].bonus())`,
          explanation: `<p>Both children reuse <code>__init__</code> and <code>annual()</code>. Output: <code>Asha 12000 True</code>, <code>Ravi 9600 False</code>, then <code>100.0</code> (only Developer has <code>bonus</code>).</p>`
        },
        {
          title: "Extending and overriding with super()",
          code: String.raw`class Vehicle:
    def __init__(self, wheels):
        self.wheels = wheels
    def describe(self):
        return f"{self.wheels} wheels"

class Bike(Vehicle):
    def __init__(self):
        super().__init__(2)
    def describe(self):                         # override + extend
        return "Bike with " + super().describe()

print(Bike().describe())
print(Bike.__bases__, Vehicle.describe(Vehicle(4)))`,
          explanation: `<p><code>Bike with 2 wheels</code>. Then the direct parent tuple and the plain Vehicle result: <code>(&lt;class '__main__.Vehicle'&gt;,) 4 wheels</code>.</p>`
        },
        {
          title: "Common mistake: forgetting super().__init__()",
          code: String.raw`class P:
    def __init__(self):
        self.a = 1

class C(P):
    def __init__(self):
        self.b = 2                 # forgot super().__init__()

class D(P):
    pass                           # inherits P.__init__

print(vars(C()))
print(vars(D()))
try:
    C().a
except AttributeError as e:
    print("Error:", e)`,
          explanation: `<p><code>{'b': 2}</code>, then <code>{'a': 1}</code>, then the error <code>Error: 'C' object has no attribute 'a'</code>. Overriding <code>__init__</code> replaces the parent's one completely.</p>`
        }
      ]
    },
    {
      title: "Multiple and Hybrid Inheritance",
      theory: `<p><strong>Multiple inheritance</strong> means one class has more than one parent: <code>class Duck(Flyer, Swimmer):</code>. The child gets features from both. Many languages forbid it because of ambiguity; Python allows it and resolves ambiguity with a well-defined rule.</p>
<p><strong>Hybrid inheritance</strong> mixes types. The famous example is the <strong>diamond</strong>: B and C both inherit from A, and D inherits from B and C. If A, B and C each define <code>hello()</code>, which version does D get? (And with <code>__init__</code>: does A get initialised twice?) This is the <em>diamond problem</em>.</p>
<p><strong>Python's answer: the Method Resolution Order (MRO).</strong> Python computes one linear order of all ancestor classes using the <strong>C3 linearization</strong> algorithm. Its guarantees:</p>
<ul>
<li>A child always comes <em>before</em> its parents.</li>
<li>Parents appear in the order written in the class statement (<code>class D(B, C)</code> means B before C).</li>
<li>Each class appears exactly once.</li>
</ul>
<p>Attribute lookup walks this list from left to right and stops at the first match. See it with <code>D.mro()</code> or <code>D.__mro__</code>. If no consistent order exists, Python refuses to create the class with <code>TypeError: Cannot create a consistent method resolution order</code>.</p>
<table border="1" cellpadding="4">
<tr><th>Benefit</th><th>Risk</th></tr>
<tr><td>Combine small, focused abilities (mixins)</td><td>Hard-to-follow lookup order</td></tr>
<tr><td>Avoid duplicating code</td><td>Name clashes between parents</td></tr>
<tr><td>Natural for "can do" capabilities</td><td>Initialisation order problems if parents don't cooperate with <code>super()</code></td></tr>
</table>
<p><strong>Guidelines:</strong> use multiple inheritance mainly for <em>mixins</em> (small helper classes with no state); keep real "is-a" hierarchies single; always use <code>super()</code> in every class of a multiple-inheritance family so each method runs once; list the more specific / mixin classes first.</p>`,
      diagrams: [
        { title: "The diamond: D inherits from B and C, which both inherit from A", code: String.raw`classDiagram
  A <|-- B
  A <|-- C
  B <|-- D
  C <|-- D
  class A {
    +hello()
  }
  class B {
    +hello()
  }
  class C {
    +hello()
  }
  class D` },
        { title: "MRO of D: the lookup order", code: String.raw`flowchart LR
  D --> B --> C --> A --> O["object"]` }
      ],
      examples: [
        {
          title: "Multiple inheritance and diamond",
          code: String.raw`class Flyer:
    def move(self):
        print("flying")
class Swimmer:
    def move(self):
        print("swimming")
class Duck(Flyer, Swimmer):     # multiple
    pass
Duck().move()                    # Flyer is first in the MRO

class A:
    def hello(self): print("A")
class B(A):
    def hello(self): print("B")
class C(A):
    def hello(self): print("C")
class D(B, C):                   # hybrid (diamond)
    pass
D().hello()
print([k.__name__ for k in D.mro()])`,
          explanation: `<p>Duck uses the first parent that has <code>move</code>: <code>flying</code>. D finds <code>hello</code> in B first: <code>B</code>. MRO: <code>['D', 'B', 'C', 'A', 'object']</code>.</p>`
        },
        {
          title: "Hybrid: Student and Worker share Person",
          code: String.raw`class Person:
    def role(self):
        return "person"
class Student(Person):
    def role(self):
        return "student>" + super().role()
class Worker(Person):
    def role(self):
        return "worker>" + super().role()
class TA(Student, Worker):
    def role(self):
        return "ta>" + super().role()

print(TA().role())
print([c.__name__ for c in TA.__mro__])`,
          explanation: `<p><code>super()</code> follows the MRO, not just the direct parent: <code>ta&gt;student&gt;worker&gt;person</code>. Student's <code>super()</code> goes to Worker, not Person. MRO: <code>['TA', 'Student', 'Worker', 'Person', 'object']</code>.</p>`
        },
        {
          title: "Gotcha: inconsistent MRO",
          code: String.raw`class A:
    pass
class B(A):
    pass

try:
    class C(A, B):       # parent A listed before its own child B
        pass
except TypeError as e:
    print("Error:", e)

class Ok(B, A):          # specific first, general last
    pass
print([k.__name__ for k in Ok.mro()])`,
          explanation: `<p>A cannot come before B (B inherits from A), so Python raises <code>Error: Cannot create a consistent method resolution order (MRO) for bases A, B</code>. Reversing gives <code>['Ok', 'B', 'A', 'object']</code>.</p>`
        }
      ]
    },
    {
      title: "super() and Method Resolution Order (MRO)",
      theory: `<p><code>super()</code> returns a proxy that looks up methods <strong>starting after the current class in the MRO</strong>. Most often it is used to call the parent's method from an override, especially <code>__init__</code>.</p>
<p><strong>What <code>super().__init__(name)</code> does:</strong> it finds the next class in the MRO of <code>type(self)</code> after the class where the code is written, and calls its <code>__init__</code> on the same <code>self</code>. No parent name is hard-coded, so renaming a parent or adding another one does not break the code.</p>
<p><strong>Why not call <code>Parent.__init__(self)</code> directly?</strong> It works for single inheritance, but in a diamond it can run the grandparent's initialiser <em>twice</em> and breaks cooperation between classes. <code>super()</code> guarantees each class in the MRO runs exactly once.</p>
<p><strong>Cooperative inheritance rules</strong></p>
<ul>
<li>Every class in the family calls <code>super().method(...)</code>.</li>
<li>Accept <code>*args, **kwargs</code> and forward them when a class sits in the middle of a multiple-inheritance family and does not know who comes next.</li>
<li>The last class (usually the top parent or <code>object</code>) does not forward further.</li>
</ul>
<p><strong>MRO cheat-sheet</strong></p>
<table border="1" cellpadding="4">
<tr><th>Code</th><th>MRO</th></tr>
<tr><td><code>class B(A)</code></td><td>B, A, object</td></tr>
<tr><td><code>class D(B, C)</code> (B and C derive from A)</td><td>D, B, C, A, object</td></tr>
<tr><td><code>class D(C, B)</code></td><td>D, C, B, A, object</td></tr>
</table>
<p>Always inspect with <code>Cls.mro()</code> when unsure. <strong>Common mistakes:</strong> forgetting to call <code>super().__init__()</code>, passing the wrong arguments to the parent, and mixing direct <code>Parent.method(self)</code> calls with <code>super()</code> in the same hierarchy.</p>`,
      examples: [
        {
          title: "super() in __init__ and methods",
          code: String.raw`class Person:
    def __init__(self, name):
        self.name = name
    def intro(self):
        return "I am " + self.name

class Student(Person):
    def __init__(self, name, grade):
        super().__init__(name)      # reuse parent constructor
        self.grade = grade
    def intro(self):
        return super().intro() + " in grade " + str(self.grade)

s = Student("Asha", 10)
print(s.intro())
print(Student.__mro__)`,
          explanation: `<p>Prints <code>I am Asha in grade 10</code>, then the MRO tuple: <code>(&lt;class '__main__.Student'&gt;, &lt;class '__main__.Person'&gt;, &lt;class 'object'&gt;)</code>.</p>`
        },
        {
          title: "Cooperative super() in a diamond",
          code: String.raw`class A:
    def __init__(self):
        print("A init")
class B(A):
    def __init__(self):
        print("B init")
        super().__init__()
class C(A):
    def __init__(self):
        print("C init")
        super().__init__()
class D(B, C):
    def __init__(self):
        print("D init")
        super().__init__()
D()`,
          explanation: `<p>Output follows the MRO D, B, C, A: <code>D init</code>, <code>B init</code>, <code>C init</code>, <code>A init</code>. A is initialised only once.</p>`
        },
        {
          title: "Gotcha: calling parents directly in a diamond",
          code: String.raw`class A:
    def __init__(self):
        print("A")
class B(A):
    def __init__(self):
        print("B")
        A.__init__(self)
class C(A):
    def __init__(self):
        print("C")
        A.__init__(self)
class D(B, C):
    def __init__(self):
        print("D")
        B.__init__(self)
        C.__init__(self)
D()`,
          explanation: `<p>Output: <code>D</code>, <code>B</code>, <code>A</code>, <code>C</code>, <code>A</code>. A runs twice, which can double-initialise resources. The cooperative <code>super()</code> version prints A once.</p>`
        },
        {
          title: "Forwarding keyword arguments through the chain",
          code: String.raw`class Base:
    def __init__(self, **kwargs):
        print("Base got", kwargs)

class Named(Base):
    def __init__(self, name, **kwargs):
        super().__init__(**kwargs)
        self.name = name

class Aged(Base):
    def __init__(self, age, **kwargs):
        super().__init__(**kwargs)
        self.age = age

class Person(Named, Aged):
    pass

p = Person(name="Asha", age=30)
print(p.name, p.age)`,
          explanation: `<p>Each class takes its own argument and forwards the rest. Named takes <code>name</code>, Aged takes <code>age</code>, and Base receives what is left: <code>Base got {}</code>. Then <code>Asha 30</code>.</p>`
        }
      ]
    },
    {
      title: "Mixins and Multiple Inheritance in Practice",
      theory: `<p>A <strong>mixin</strong> is a small class that provides <em>one extra ability</em> and is meant to be combined with other classes through multiple inheritance. It is not a complete "thing" on its own (you would never create a plain <code>JsonMixin()</code>); it is a bundle of reusable methods: logging, JSON conversion, comparison, timestamps.</p>
<p><strong>Rules of a good mixin</strong></p>
<ul>
<li>Has a single focused purpose and a name ending in <code>Mixin</code>.</li>
<li>Has no <code>__init__</code> state of its own (or accepts <code>**kwargs</code> and forwards them).</li>
<li>Relies only on a clearly documented contract (e.g. "the object must have a <code>name</code> attribute").</li>
<li>Appears <strong>before</strong> the main base class in the parent list: <code>class User(JsonMixin, Base)</code>, so its methods take priority and <code>super()</code> reaches the base.</li>
</ul>
<table border="1" cellpadding="4">
<tr><th>Mixin</th><th>Abstract base class</th></tr>
<tr><td>Supplies ready-made behaviour</td><td>Defines a required interface</td></tr>
<tr><td>Add many to one class</td><td>Usually one main parent</td></tr>
<tr><td>"can do" (Loggable, Serializable)</td><td>"is a" (Shape, Payment)</td></tr>
</table>
<p><strong>Real-world examples:</strong> Python's <code>socketserver.ThreadingMixIn</code>, Django's <code>LoginRequiredMixin</code>, <code>collections.abc</code> mixin methods. <strong>Pitfalls:</strong> mixins that depend on each other's order, name clashes between mixins, and over-using them until nobody can tell where a method comes from. Prefer composition when the ability needs its own state.</p>`,
      examples: [
        {
          title: "Adding abilities with mixins",
          code: String.raw`class JsonMixin:
    def to_json(self):
        pairs = ", ".join(f'"{k}": "{v}"' for k, v in vars(self).items())
        return "{" + pairs + "}"

class LogMixin:
    def log(self, msg):
        print(f"[{type(self).__name__}] {msg}")

class User(JsonMixin, LogMixin):
    def __init__(self, name, role):
        self.name = name
        self.role = role

u = User("Asha", "admin")
print(u.to_json())
u.log("created")`,
          explanation: `<p>User gains two unrelated abilities from small helper classes. Output: <code>{"name": "Asha", "role": "admin"}</code> and <code>[User] created</code>.</p>`
        },
        {
          title: "A reusable __repr__ mixin",
          code: String.raw`class ReprMixin:
    def __repr__(self):
        args = ", ".join(f"{k}={v!r}" for k, v in vars(self).items())
        return f"{type(self).__name__}({args})"

class Point(ReprMixin):
    def __init__(self, x, y):
        self.x = x
        self.y = y

class Book(ReprMixin):
    def __init__(self, title):
        self.title = title

print(Point(1, 2))
print([Point(0, 0), Book("Python")])`,
          explanation: `<p>Two unrelated classes get a debug-friendly representation. <code>print</code> falls back to <code>__repr__</code> when there is no <code>__str__</code>: <code>Point(x=1, y=2)</code>, then <code>[Point(x=0, y=0), Book(title='Python')]</code>.</p>`
        },
        {
          title: "Mixin order matters",
          code: String.raw`class Base:
    def speak(self):
        return "hello"

class Loud:
    def speak(self):
        return super().speak().upper()

class A(Loud, Base):      # mixin first: it wraps Base
    pass
class B(Base, Loud):      # base first: mixin never runs
    pass

print(A().speak(), B().speak())
print([c.__name__ for c in A.mro()])`,
          explanation: `<p>In A the MRO is A, Loud, Base, so <code>Loud.speak</code> runs and calls Base through <code>super()</code>; in B, Base answers first. Output: <code>HELLO hello</code> and <code>['A', 'Loud', 'Base', 'object']</code>.</p>`
        }
      ]
    },
    {
      title: "Polymorphism: Overriding, Overloading, Operators, Duck Typing",
      theory: `<p><strong>Polymorphism</strong> ("many forms") means the <em>same call</em> works on different kinds of objects and each responds in its own way. Code like <code>for shape in shapes: shape.area()</code> does not need to know which concrete shape it holds. Adding a new shape needs <em>no change</em> to that loop. That is the big payoff: you replace long <code>if/elif type(x) == ...</code> chains with objects that know how to behave.</p>
<p>Python offers several forms:</p>
<table border="1" cellpadding="4">
<tr><th>Form</th><th>What it is</th><th>In Python</th></tr>
<tr><td><strong>Method overriding</strong></td><td>child redefines a parent method with the same name and parameters (runtime polymorphism)</td><td>fully supported; call parent version with <code>super()</code></td></tr>
<tr><td><strong>Method overloading</strong></td><td>same name, different parameter lists (compile-time in Java/C++)</td><td>NOT supported: a later <code>def</code> with the same name simply replaces the earlier. Simulate with default arguments, <code>*args</code>, type checks, or <code>functools.singledispatch</code>.</td></tr>
<tr><td><strong>Operator overloading</strong></td><td>give <code>+</code>, <code>==</code>, <code>[]</code>, <code>len()</code> meaning for your objects</td><td>implement dunder methods such as <code>__add__</code> (see "Dunder methods in depth")</td></tr>
<tr><td><strong>Duck typing</strong></td><td>"If it walks like a duck and quacks like a duck, it is a duck": behaviour matters, not the class</td><td>any object with the needed method works; no common parent required</td></tr>
<tr><td><strong>Built-in polymorphism</strong></td><td>same function on many types</td><td><code>len("abc")</code>, <code>len([1,2])</code>; <code>+</code> adds numbers, joins strings and lists</td></tr>
</table>
<p><strong>Overriding vs overloading</strong></p>
<table border="1" cellpadding="4">
<tr><th>Overriding</th><th>Overloading</th></tr>
<tr><td>Needs inheritance (parent and child)</td><td>Happens inside one class</td></tr>
<tr><td>Same name <em>and</em> same signature</td><td>Same name, different signature</td></tr>
<tr><td>Decided at run time by the object's real class</td><td>Not natively available in Python</td></tr>
</table>
<p><strong>Guidelines:</strong> keep overridden methods compatible with the parent (same parameters, same kind of return value); use <code>super()</code> when you want to extend rather than replace; prefer polymorphism over <code>isinstance</code> chains.</p>`,
      examples: [
        {
          title: "Overriding and duck typing",
          code: String.raw`class Shape:
    def area(self):
        return 0
class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self):                 # overriding
        return round(3.14159 * self.r ** 2, 2)
class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self):
        return self.s ** 2

for shape in [Circle(2), Square(3), Shape()]:
    print(type(shape).__name__, shape.area())

class Robot:                        # unrelated class
    def area(self):
        return "no area"
for thing in [Square(2), Robot()]:  # duck typing
    print(thing.area())`,
          explanation: `<p>Output: <code>Circle 12.57</code>, <code>Square 9</code>, <code>Shape 0</code>, then <code>4</code> and <code>no area</code>. Robot is not a Shape but works since it has <code>area()</code>.</p>`
        },
        {
          title: "Overloading simulated with default / variable args",
          code: String.raw`class Calc:
    def add(self, a, b=0, c=0):
        return a + b + c

    def total(self, *nums):
        return sum(nums)

c = Calc()
print(c.add(1), c.add(1, 2), c.add(1, 2, 3))
print(c.total(1, 2, 3, 4, 5))

class Demo:
    def f(self, x):
        return "first"
    def f(self, x, y):          # replaces the earlier f
        return "second"
print(Demo().f(1, 2))
try:
    Demo().f(1)
except TypeError as e:
    print("Error:", e)`,
          explanation: `<p>Prints <code>1 3 6</code>, then <code>15</code>, then <code>second</code> - the second <code>f</code> overwrote the first. Calling it with one argument fails: <code>Error: Demo.f() missing 1 required positional argument: 'y'</code>, proving real overloading is not supported.</p>`
        },
        {
          title: "Built-in polymorphism and singledispatch",
          code: String.raw`for obj in ["abc", [1, 2], {1: 2, 3: 4}, (1,)]:
    print(len(obj), end=" ")
print()
print(1 + 2, "a" + "b", [1] + [2])

from functools import singledispatch

@singledispatch
def show(x):
    return "object"

@show.register(int)
def _(x):
    return "int"

@show.register(str)
def _(x):
    return "str"

print(show(1), show("a"), show(2.5))`,
          explanation: `<p><code>len</code> works on four different types: <code>3 2 2 1</code> (printed on one line). The same <code>+</code> gives <code>3 ab [1, 2]</code>. <code>singledispatch</code> picks an implementation by argument type, a form of overloading: <code>int str object</code>.</p>`
        },
        {
          title: "Replacing if/elif chains with polymorphism",
          code: String.raw`# Without polymorphism
def speak_bad(animal):
    if animal == "dog":
        return "Woof"
    elif animal == "cat":
        return "Meow"
    else:
        return "?"

# With polymorphism: add a class, change nothing else
class Dog:
    def speak(self): return "Woof"
class Cat:
    def speak(self): return "Meow"
class Cow:
    def speak(self): return "Moo"

print(speak_bad("cow"))
print([a.speak() for a in (Dog(), Cat(), Cow())])`,
          explanation: `<p>The if/elif version does not know about cows and prints <code>?</code>. The class version just needed a new class: <code>['Woof', 'Meow', 'Moo']</code>.</p>`
        }
      ]
    },
    {
      title: "isinstance vs type, Duck Typing and Protocols",
      theory: `<p>Polymorphic code needs to decide "can I use this object?" Python gives three styles, from strictest to loosest.</p>
<table border="1" cellpadding="4">
<tr><th>Style</th><th>Check</th><th>Pros / cons</th></tr>
<tr><td><strong>Exact type</strong></td><td><code>type(x) is Dog</code></td><td>Rejects subclasses; almost never what you want.</td></tr>
<tr><td><strong>Inheritance (LBYL)</strong></td><td><code>isinstance(x, Animal)</code></td><td>Accepts subclasses; requires a shared parent or registration. "Look before you leap".</td></tr>
<tr><td><strong>Duck typing (EAFP)</strong></td><td>just call <code>x.speak()</code> inside <code>try/except AttributeError</code></td><td>Most Pythonic and flexible. "Easier to ask forgiveness than permission".</td></tr>
<tr><td><strong>Protocol</strong> (<code>typing.Protocol</code>)</td><td>structural type: "anything with a <code>speak()</code> method"</td><td>Duck typing that tools (mypy, IDEs) can verify; with <code>@runtime_checkable</code> works with <code>isinstance</code> too (checks that the methods exist).</td></tr>
</table>
<p><strong>Duck typing</strong> works because Python looks up attributes at run time. Any object that provides the methods you call is acceptable; its class does not matter. This is why a file, a <code>StringIO</code> and a socket can all be passed to code that just calls <code>.write()</code>.</p>
<p><strong>Protocols</strong> give duck typing a name and a contract without requiring inheritance. A class satisfies a protocol simply by having the right methods ("structural subtyping"); contrast with abstract base classes where the class must declare <code>class X(Base)</code> ("nominal subtyping").</p>
<p><strong>Tips:</strong> use <code>isinstance</code> with a tuple for several allowed types; for numbers use <code>numbers.Number</code>; avoid long <code>isinstance</code> ladders (use polymorphism); remember <code>bool</code> is an <code>int</code>.</p>`,
      examples: [
        {
          title: "Duck typing with EAFP",
          code: String.raw`class Duck:
    def quack(self):
        return "Quack"
class Person:
    def quack(self):
        return "I imitate a duck"
class Rock:
    pass

for x in [Duck(), Person(), Rock()]:
    try:
        print(x.quack())
    except AttributeError:
        print(type(x).__name__, "cannot quack")`,
          explanation: `<p><code>Quack</code>, <code>I imitate a duck</code>, <code>Rock cannot quack</code>. No shared parent was needed.</p>`
        },
        {
          title: "Protocol: structural typing",
          code: String.raw`from typing import Protocol, runtime_checkable

@runtime_checkable
class Speaker(Protocol):
    def speak(self) -> str: ...

class Dog:
    def speak(self):
        return "woof"
class Stone:
    pass

def talk(x: Speaker):
    return x.speak()

print(isinstance(Dog(), Speaker), isinstance(Stone(), Speaker))
print(talk(Dog()))`,
          explanation: `<p>Dog never inherits from Speaker but has a <code>speak</code> method, so it matches the protocol: <code>True False</code>, then <code>woof</code>.</p>`
        },
        {
          title: "Checking several types and the bool gotcha",
          code: String.raw`def describe(x):
    if isinstance(x, bool):          # must be tested before int
        return "bool"
    if isinstance(x, (int, float)):
        return "number"
    if isinstance(x, str):
        return "text"
    return "other"

print([describe(v) for v in (True, 3, 2.5, "a", [1])])
print(isinstance(True, int))`,
          explanation: `<p><code>['bool', 'number', 'number', 'text', 'other']</code> and then <code>True</code>. If the <code>int</code> test came first, True would be reported as a number.</p>`
        }
      ]
    },
    {
      title: "Abstraction: Abstract Classes and the abc Module",
      theory: `<p><strong>Abstraction</strong> means exposing only <em>what</em> an object does and hiding <em>how</em>. You drive a car with a steering wheel and pedals without knowing the engine details. In code, you define a clean interface and let concrete classes provide the details.</p>
<p><strong>The problem it solves:</strong> you want every payment type (<code>CardPayment</code>, <code>UpiPayment</code>) to offer <code>pay()</code>. If a developer forgets to write it, you want the error <em>when the object is created</em>, not deep inside the program later. Abstract base classes enforce this contract.</p>
<ul>
<li>An <strong>abstract class</strong> cannot be instantiated; it is a template for subclasses. Create it by inheriting from <code>ABC</code> (module <code>abc</code>).</li>
<li>An <strong>abstract method</strong> is declared with <code>@abstractmethod</code> and normally has no real body (<code>pass</code> or <code>...</code>). Subclasses <strong>must</strong> override it.</li>
<li>If a subclass does not implement <em>all</em> abstract methods, it is itself abstract and instantiating it raises <code>TypeError</code>.</li>
<li>An abstract class may also contain normal (concrete) methods, attributes and a constructor - shared code for the children. Combined with abstract steps this gives the <strong>template method pattern</strong>.</li>
<li>Abstract properties: stack <code>@property</code> above <code>@abstractmethod</code>.</li>
</ul>
<table border="1" cellpadding="4">
<tr><th>Abstract class</th><th>Interface (pure abstract class)</th></tr>
<tr><td>Mix of abstract and concrete methods, may hold state</td><td>Only abstract methods, no state (Python has no <code>interface</code> keyword; use an ABC or a Protocol)</td></tr>
<tr><td>Provides shared implementation</td><td>Defines only a contract</td></tr>
<tr><td>A class inherits from one or more</td><td>A class may implement many</td></tr>
</table>
<p><strong>Abstraction vs encapsulation:</strong> abstraction is about <em>design</em> (what the user sees: a simple interface); encapsulation is about <em>protection</em> (hiding and guarding the data). <strong>When NOT to use:</strong> in small scripts or when duck typing is enough; do not add abstract layers "just in case".</p>`,
      diagrams: [
        { title: "Abstract class and its concrete subclasses", code: String.raw`classDiagram
  class Payment {
    <<abstract>>
    +pay(amount)*
    +receipt()
  }
  class CardPayment {
    +pay(amount)
  }
  class UpiPayment {
    +pay(amount)
  }
  Payment <|-- CardPayment
  Payment <|-- UpiPayment` }
      ],
      examples: [
        {
          title: "abc in action",
          code: String.raw`from abc import ABC, abstractmethod

class Payment(ABC):
    @abstractmethod
    def pay(self, amount):
        pass

    def receipt(self):                 # concrete method
        print("Thank you!")

class CardPayment(Payment):
    def pay(self, amount):
        print("Paid", amount, "by card")

class Broken(Payment):
    pass

CardPayment().pay(250)
CardPayment().receipt()
try:
    Payment()
except TypeError as e:
    print("Error:", e)
try:
    Broken()
except TypeError:
    print("Broken must implement pay")`,
          explanation: `<p>Output: <code>Paid 250 by card</code>, <code>Thank you!</code>, then an error for instantiating the abstract class (message begins <code>Can't instantiate abstract class Payment</code>...), and <code>Broken must implement pay</code>.</p>`
        },
        {
          title: "Template method with an abstract step",
          code: String.raw`from abc import ABC, abstractmethod

class Report(ABC):
    def generate(self):                 # concrete, uses the abstract step
        return self.header() + "|" + self.body()
    def header(self):
        return "REPORT"
    @abstractmethod
    def body(self):
        pass

class Sales(Report):
    def body(self):
        return "sales data"

print(Sales().generate())
print(Report.__abstractmethods__)`,
          explanation: `<p>The base class fixes the overall steps and subclasses fill in <code>body</code>. Output: <code>REPORT|sales data</code> and <code>frozenset({'body'})</code>.</p>`
        },
        {
          title: "Missing one of several abstract methods",
          code: String.raw`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...
    @abstractmethod
    def perimeter(self): ...

class Sq(Shape):
    def __init__(self, s):
        self.s = s
    def area(self):
        return self.s ** 2

try:
    Sq(2)
except TypeError as e:
    print("Error:", e)

class Sq2(Sq):
    def perimeter(self):
        return 4 * self.s
print(Sq2(2).area(), Sq2(2).perimeter())`,
          explanation: `<p>The error names the missing method: <code>Error: Can't instantiate abstract class Sq without an implementation for abstract method 'perimeter'</code>. A further subclass that supplies it works: <code>4 8</code>.</p>`
        },
        {
          title: "Abstract property and abstract class with a constructor",
          code: String.raw`from abc import ABC, abstractmethod

class Employee(ABC):
    def __init__(self, name):
        self.name = name
    @property
    @abstractmethod
    def salary(self):
        ...
    def payslip(self):
        return f"{self.name}: {self.salary}"

class Fixed(Employee):
    @property
    def salary(self):
        return 5000

class Hourly(Employee):
    def __init__(self, name, rate, hours):
        super().__init__(name)
        self.rate, self.hours = rate, hours
    @property
    def salary(self):
        return self.rate * self.hours

print(Fixed("Asha").payslip(), "|", Hourly("Ravi", 20, 100).payslip())`,
          explanation: `<p>Both subclasses supply <code>salary</code> in their own way while sharing <code>payslip</code>. Output: <code>Asha: 5000 | Ravi: 2000</code>.</p>`
        }
      ]
    },
    {
      title: "__str__ vs __repr__",
      theory: `<p>Every object can describe itself as text in two ways, for two different audiences.</p>
<table border="1" cellpadding="4">
<tr><th></th><th><code>__str__</code></th><th><code>__repr__</code></th></tr>
<tr><td>Audience</td><td>end users</td><td>developers (debugging, logs)</td></tr>
<tr><td>Goal</td><td>readable, friendly</td><td>unambiguous; ideally valid Python that recreates the object, e.g. <code>Point(1, 2)</code></td></tr>
<tr><td>Used by</td><td><code>print(obj)</code>, <code>str(obj)</code>, <code>f"{obj}"</code></td><td><code>repr(obj)</code>, the interactive prompt, <code>f"{obj!r}"</code>, and <strong>items inside lists/dicts/tuples</strong></td></tr>
<tr><td>If missing</td><td>falls back to <code>__repr__</code></td><td>default <code>&lt;__main__.Point object at 0x...&gt;</code> (not helpful)</td></tr>
</table>
<p><strong>Rule of thumb:</strong> always write <code>__repr__</code>; add <code>__str__</code> only if you want a nicer user-facing text. Both must <em>return a string</em>. Because the fallback goes one way (<code>str</code> falls back to <code>repr</code>, never the reverse), defining only <code>__repr__</code> already improves <code>print</code> output.</p>
<p><strong>Tips:</strong> use <code>!r</code> inside f-strings in <code>__repr__</code> so strings show quotes (<code>Money(50, 'INR')</code>); a quick check of a good repr is <code>eval(repr(obj)) == obj</code>. Containers always use <code>repr</code> for their items, which is why a list of objects without <code>__repr__</code> prints ugly addresses.</p>`,
      examples: [
        {
          title: "Default representation vs custom",
          code: String.raw`class P:
    def __init__(self, x):
        self.x = x

print(repr(P(1)).startswith("<__main__.P object at"))

class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __str__(self):
        return f"Point at {self.x},{self.y}"
    def __repr__(self):
        return f"Point({self.x}, {self.y})"

p = Point(1, 2)
print(p)
print([p])
print(repr(p), str(p))`,
          explanation: `<p>First <code>True</code> (the default repr contains a memory address). Then <code>print(p)</code> uses <code>__str__</code>: <code>Point at 1,2</code>; the list shows items with <code>__repr__</code>: <code>[Point(1, 2)]</code>; finally <code>Point(1, 2) Point at 1,2</code>.</p>`
        },
        {
          title: "Fallback: only one of the two defined",
          code: String.raw`class OnlyStr:
    def __str__(self):
        return "str version"
class OnlyRepr:
    def __repr__(self):
        return "repr version"

print(OnlyStr(), OnlyRepr())
print(str(OnlyRepr()))
print(repr(OnlyStr()).startswith("<"))
print([OnlyRepr()])`,
          explanation: `<p><code>str version repr version</code>; <code>str()</code> falls back to repr: <code>repr version</code>; the reverse does not happen, so <code>OnlyStr</code>'s repr is the default <code>&lt;...&gt;</code> text: <code>True</code>; the list prints <code>[repr version]</code>.</p>`
        },
        {
          title: "A repr that round-trips with eval",
          code: String.raw`class Money:
    def __init__(self, amount, cur="INR"):
        self.amount, self.cur = amount, cur
    def __repr__(self):
        return f"Money({self.amount!r}, {self.cur!r})"
    def __str__(self):
        return f"{self.amount} {self.cur}"

m = Money(50)
print(m)
print(repr(m))
m2 = eval(repr(m))
print(m2.amount, m2.cur)
print(f"{m!r} / {m}")`,
          explanation: `<p><code>50 INR</code>, <code>Money(50, 'INR')</code>, <code>50 INR</code> (the rebuilt object), and <code>Money(50, 'INR') / 50 INR</code>.</p>`
        }
      ]
    },
    {
      title: "Dunder (Magic) Methods in Depth and Operator Overloading",
      theory: `<p><strong>Dunder</strong> = "double underscore". Special methods like <code>__len__</code> are the hooks through which Python's built-in syntax talks to your objects. You almost never call them directly; instead <code>len(obj)</code> calls <code>obj.__len__()</code>, <code>a + b</code> calls <code>a.__add__(b)</code>, and <code>for x in obj</code> calls <code>obj.__iter__()</code>. Implementing the right dunders makes your class feel like a built-in type - this is <strong>operator overloading</strong> and the <em>Python data model</em>.</p>
<table border="1" cellpadding="4">
<tr><th>Group</th><th>Methods</th><th>Triggered by</th></tr>
<tr><td>Creation / text</td><td><code>__init__</code>, <code>__new__</code>, <code>__del__</code>, <code>__str__</code>, <code>__repr__</code></td><td>object creation, <code>print</code>, <code>repr</code></td></tr>
<tr><td>Arithmetic</td><td><code>__add__</code>, <code>__sub__</code>, <code>__mul__</code>, <code>__truediv__</code>, <code>__floordiv__</code>, <code>__mod__</code>, <code>__pow__</code></td><td><code>+ - * / // % **</code></td></tr>
<tr><td>Reflected (right-hand)</td><td><code>__radd__</code>, <code>__rmul__</code>, ...</td><td><code>3 + obj</code> when <code>int.__add__</code> does not know obj</td></tr>
<tr><td>In-place</td><td><code>__iadd__</code>, <code>__isub__</code>, ...</td><td><code>obj += x</code> (should mutate and <code>return self</code>; otherwise falls back to <code>__add__</code>)</td></tr>
<tr><td>Comparison</td><td><code>__eq__</code>, <code>__ne__</code>, <code>__lt__</code>, <code>__le__</code>, <code>__gt__</code>, <code>__ge__</code></td><td><code>== != &lt; &lt;= &gt; &gt;=</code></td></tr>
<tr><td>Hashing</td><td><code>__hash__</code></td><td><code>hash(obj)</code>, using obj in sets / as dict keys</td></tr>
<tr><td>Truth / size</td><td><code>__bool__</code>, <code>__len__</code></td><td><code>if obj:</code>, <code>len(obj)</code></td></tr>
<tr><td>Containers</td><td><code>__getitem__</code>, <code>__setitem__</code>, <code>__delitem__</code>, <code>__contains__</code>, <code>__iter__</code>, <code>__next__</code></td><td><code>obj[i]</code>, <code>i in obj</code>, <code>for x in obj</code></td></tr>
<tr><td>Callable</td><td><code>__call__</code></td><td><code>obj(args)</code></td></tr>
<tr><td>Context manager</td><td><code>__enter__</code>, <code>__exit__</code></td><td><code>with obj as x:</code></td></tr>
<tr><td>Attribute access</td><td><code>__getattr__</code>, <code>__setattr__</code>, <code>__getattribute__</code></td><td><code>obj.name</code> lookups</td></tr>
</table>
<p><strong>Important rules</strong></p>
<ul>
<li>Return <code>NotImplemented</code> (not raise) from <code>__add__</code>, <code>__eq__</code>, etc. when you do not support the other operand; Python then tries the reflected method and finally raises <code>TypeError</code>.</li>
<li><strong>Equality and hashing:</strong> if you define <code>__eq__</code> without <code>__hash__</code>, Python sets <code>__hash__ = None</code> and the objects become unhashable. Objects that compare equal must have the same hash; hash only immutable fields.</li>
<li>Define <code>__eq__</code> and <code>__lt__</code> and add <code>@functools.total_ordering</code> to get the other four comparisons free.</li>
<li><code>__bool__</code> decides truthiness; if absent, <code>__len__</code> is used; if both are absent the object is always truthy.</li>
<li>Defining <code>__getitem__</code> alone already makes an object iterable (old sequence protocol); prefer a proper <code>__iter__</code>.</li>
<li><code>__exit__(exc_type, exc, tb)</code> receives exception info; returning <code>True</code> suppresses the exception.</li>
</ul>
<p><strong>Best practice:</strong> only overload operators when the meaning is obvious (adding two <code>Money</code> objects is clear; adding two <code>Employee</code> objects is not). Keep operators symmetric and side-effect free, except in-place ones.</p>`,
      examples: [
        {
          title: "Arithmetic: __add__, __radd__, __iadd__, __bool__",
          code: String.raw`class Money:
    def __init__(self, amt):
        self.amt = amt
    def __add__(self, o):
        if isinstance(o, Money):
            return Money(self.amt + o.amt)
        if isinstance(o, (int, float)):
            return Money(self.amt + o)
        return NotImplemented
    __radd__ = __add__                       # 3 + Money works
    def __iadd__(self, o):
        self.amt += o.amt if isinstance(o, Money) else o
        return self
    def __bool__(self):
        return self.amt != 0
    def __repr__(self):
        return f"Money({self.amt})"

print(Money(5) + Money(7), Money(5) + 3, 3 + Money(5))
print(sum([Money(1), Money(2), Money(3)]))
m = Money(1)
alias = m
m += 9
print(m, alias is m)
print(bool(Money(0)), bool(Money(1)))
try:
    Money(1) + "x"
except TypeError as e:
    print("Error:", e)`,
          explanation: `<p><code>Money(12) Money(8) Money(8)</code>. <code>sum</code> starts at the int 0, so it relies on <code>__radd__</code>: <code>Money(6)</code>. In-place add mutates the same object: <code>Money(10) True</code>. Truthiness: <code>False True</code>. Unsupported operand: <code>Error: unsupported operand type(s) for +: 'Money' and 'str'</code>.</p>`
        },
        {
          title: "Comparison, total_ordering and hashing",
          code: String.raw`from functools import total_ordering

@total_ordering
class Version:
    def __init__(self, s):
        self.parts = tuple(int(p) for p in s.split("."))
    def __eq__(self, o):
        return self.parts == o.parts
    def __lt__(self, o):
        return self.parts < o.parts
    def __hash__(self):
        return hash(self.parts)
    def __repr__(self):
        return "v" + ".".join(map(str, self.parts))

vs = [Version("1.10.0"), Version("1.2.0"), Version("1.9.5")]
print(sorted(vs))
print(max(vs))
print(Version("1.2.0") <= Version("1.2.0"), Version("2.0") > Version("1.9"))
print(len({Version("1.0"), Version("1.0"), Version("2.0")}))`,
          explanation: `<p>Comparing numeric tuples avoids the string-sorting trap (1.10 sorts after 1.9): <code>[v1.2.0, v1.9.5, v1.10.0]</code>, then <code>v1.10.0</code>. <code>total_ordering</code> supplies <code>&lt;=</code> and <code>&gt;</code>: <code>True True</code>. Because <code>__hash__</code> is consistent with <code>__eq__</code>, duplicates collapse in a set: <code>2</code>.</p>`
        },
        {
          title: "Gotcha: __eq__ without __hash__",
          code: String.raw`class P:
    def __init__(self, x):
        self.x = x
    def __eq__(self, o):
        return self.x == o.x

print(P(1) == P(1))
try:
    {P(1)}
except TypeError as e:
    print("Error:", e)

class Q(P):
    def __hash__(self):
        return hash(self.x)
print(len({Q(1), Q(1)}))`,
          explanation: `<p><code>True</code>; then putting it in a set fails: <code>Error: unhashable type: 'P'</code> because defining <code>__eq__</code> removed the default hash. Adding <code>__hash__</code> fixes it: <code>1</code>.</p>`
        },
        {
          title: "Container protocol: __len__, __getitem__, __iter__, __contains__",
          code: String.raw`class Playlist:
    def __init__(self, *songs):
        self._songs = list(songs)
    def __len__(self):
        return len(self._songs)
    def __getitem__(self, i):
        return self._songs[i]
    def __iter__(self):
        return iter(self._songs)
    def __contains__(self, s):
        return s in self._songs

p = Playlist("a", "b", "c")
print(len(p), p[0], p[-1], p[0:2])
print("b" in p, "z" in p)
print([s.upper() for s in p])
print(list(reversed(p)))`,
          explanation: `<p><code>3 a c ['a', 'b']</code> (slicing works because we pass the index on to the list). <code>True False</code>. Iteration through <code>__iter__</code>: <code>['A', 'B', 'C']</code>. <code>reversed</code> uses <code>__len__</code> and <code>__getitem__</code>: <code>['c', 'b', 'a']</code>.</p>`
        },
        {
          title: "__call__ and the context manager protocol",
          code: String.raw`class Counter:
    def __init__(self):
        self.n = 0
    def __call__(self):
        self.n += 1
        return self.n

c = Counter()
c(); c()
print(c(), callable(c))

class Managed:
    def __enter__(self):
        print("enter")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("exit", exc_type.__name__ if exc_type else None)
        return True          # swallow the exception

with Managed():
    print("body")
with Managed():
    raise ValueError("boom")
print("continues")`,
          explanation: `<p>The object can be called like a function: <code>3 True</code>. Context manager: <code>enter</code>, <code>body</code>, <code>exit None</code>; second block: <code>enter</code>, <code>exit ValueError</code> (the exception is suppressed because <code>__exit__</code> returned True), then <code>continues</code>.</p>`
        }
      ]
    },
    {
      title: "__slots__ and Memory",
      theory: `<p>By default every instance stores its attributes in a per-object dictionary, <code>obj.__dict__</code>. Dictionaries are flexible (you can add any attribute at any time) but cost memory, and that adds up if you create hundreds of thousands of small objects (points, records, tree nodes).</p>
<p><code>__slots__</code> tells Python: "this class has exactly these attributes", so instances store them in a compact fixed layout <em>without</em> a <code>__dict__</code>.</p>
<table border="1" cellpadding="4">
<tr><th>Normal class</th><th>Class with <code>__slots__</code></th></tr>
<tr><td>Has <code>__dict__</code>; attributes can be added any time</td><td>No <code>__dict__</code>; only the listed names are allowed</td></tr>
<tr><td>More memory per object</td><td>Noticeably less memory, slightly faster attribute access</td></tr>
<tr><td>Typos create silent new attributes</td><td>Typos raise <code>AttributeError</code> (a handy safety net)</td></tr>
<tr><td>Supports weak references by default</td><td>Add <code>"__weakref__"</code> to the slots if needed</td></tr>
</table>
<p><strong>Rules and pitfalls</strong></p>
<ul>
<li>Declare as <code>__slots__ = ("x", "y")</code> in the class body.</li>
<li>A subclass that does not declare its own <code>__slots__</code> gets a <code>__dict__</code> again.</li>
<li>Slots cannot have class-level defaults with the same name (set defaults in <code>__init__</code>).</li>
<li>Multiple inheritance from two classes that both define non-empty slots fails (layout conflict).</li>
</ul>
<p><strong>When to use:</strong> millions of small, similar objects with a fixed set of fields. <strong>When NOT to use:</strong> everyday classes; the restriction is rarely worth it. Note that <code>dataclass(slots=True)</code> gives the same effect with less typing.</p>`,
      examples: [
        {
          title: "No __dict__, no new attributes",
          code: String.raw`class Normal:
    def __init__(self, x):
        self.x = x

class Slim:
    __slots__ = ("x",)
    def __init__(self, x):
        self.x = x

n = Normal(1)
s = Slim(1)
print(hasattr(n, "__dict__"), hasattr(s, "__dict__"))
n.extra = 5                  # allowed
print(n.extra)
try:
    s.extra = 5              # not allowed
except AttributeError as e:
    print("Error:", type(e).__name__)`,
          explanation: `<p><code>True False</code> - only the normal class has a dict. The normal object accepts a new attribute: <code>5</code>. The slotted object refuses: <code>Error: AttributeError</code>.</p>`
        },
        {
          title: "Slots catch typos; subclass gotcha",
          code: String.raw`class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(1, 2)
try:
    p.z = 3                # typo-like mistake is caught
except AttributeError:
    print("only x and y allowed")

class Point3D(Point):      # no __slots__ declared here
    pass
q = Point3D(1, 2)
q.z = 3
print(hasattr(q, "__dict__"), q.z)`,
          explanation: `<p>First <code>only x and y allowed</code>. The subclass without <code>__slots__</code> silently gets a <code>__dict__</code> again, so <code>q.z = 3</code> works: <code>True 3</code>. Add <code>__slots__ = ("z",)</code> to the subclass to keep it compact.</p>`
        },
        {
          title: "Measuring: many small objects",
          code: String.raw`import sys

class A:
    def __init__(self):
        self.a = 1
        self.b = 2
class B:
    __slots__ = ("a", "b")
    def __init__(self):
        self.a = 1
        self.b = 2

x, y = A(), B()
size_a = sys.getsizeof(x) + sys.getsizeof(x.__dict__)
size_b = sys.getsizeof(y)
print(size_a > size_b)
print(x.a + x.b, y.a + y.b)`,
          explanation: `<p>The normal object (object header plus its dict) is larger than the slotted one: <code>True</code>. Behaviour is identical: <code>3 3</code>. (Exact byte counts vary by Python version, so we compare instead of printing them.)</p>`
        }
      ]
    },
    {
      title: "Composition vs Inheritance",
      theory: `<p><strong>Inheritance</strong> models "is-a" (a Dog <em>is an</em> Animal). <strong>Composition</strong> models "has-a": a class holds <em>other objects</em> in its attributes and delegates work to them (a Car <em>has an</em> Engine, a Library <em>has</em> Books). <strong>Aggregation</strong> is the looser form where the parts can exist independently of the whole (a Team has Players, but players exist without the team); with strict composition the parts live and die with the owner.</p>
<table border="1" cellpadding="4">
<tr><th></th><th>Inheritance</th><th>Composition</th></tr>
<tr><td>Relationship</td><td>is-a</td><td>has-a / uses-a</td></tr>
<tr><td>Coupling</td><td>Tight: child depends on parent internals</td><td>Loose: depends only on the part's public methods</td></tr>
<tr><td>Changing behaviour</td><td>Fixed when the class is written</td><td>Swap the part at run time</td></tr>
<tr><td>Interface exposure</td><td>Child inherits <em>everything</em> (even unwanted methods)</td><td>Expose only what you choose</td></tr>
<tr><td>Testing</td><td>Hard to test a child without its parent</td><td>Easy: inject a fake part</td></tr>
<tr><td>Risk</td><td>Deep fragile hierarchies; "fragile base class" problem</td><td>More small classes and some delegating code</td></tr>
</table>
<p><strong>Design rule: "Favor composition over inheritance."</strong> Ask: <em>"Is every X really a Y in all situations?"</em> A <code>Stack</code> built by inheriting from <code>list</code> would expose <code>insert()</code> and <code>sort()</code>, letting users break stack behaviour; a Stack that <em>contains</em> a list exposes only <code>push</code> and <code>pop</code>.</p>
<p><strong>Use inheritance when:</strong> there is a genuine is-a relationship, the child can be used everywhere the parent is expected, and you want polymorphism. <strong>Use composition when:</strong> you want to reuse behaviour, combine several abilities, or change behaviour dynamically (strategy pattern). Often you combine them: inherit for the stable concept, compose for the varying parts.</p>`,
      diagrams: [
        { title: "Inheritance is-a versus composition has-a", code: String.raw`classDiagram
  Animal <|-- Dog : is-a
  Car *-- Engine : has-a
  class Car {
    +engine
    +start()
  }
  class Engine {
    +hp
    +start()
  }` }
      ],
      examples: [
        {
          title: "Car has an Engine",
          code: String.raw`class Engine:
    def __init__(self, hp):
        self.hp = hp
    def start(self):
        return f"Engine {self.hp}hp started"

class Car:
    def __init__(self, brand, engine):
        self.brand = brand
        self.engine = engine        # composition (has-a)
    def start(self):
        return self.brand + ": " + self.engine.start()

car = Car("Tata", Engine(120))
print(car.start())
car.engine = Engine(200)            # swap the part
print(car.start())`,
          explanation: `<p>Output: <code>Tata: Engine 120hp started</code> then <code>Tata: Engine 200hp started</code>. Car delegates to its Engine and the part is replaceable - impossible with rigid inheritance.</p>`
        },
        {
          title: "Composition with swappable parts",
          code: String.raw`class Console:
    def write(self, msg):
        print("CONSOLE:", msg)

class Buffer:
    def __init__(self):
        self.lines = []
    def write(self, msg):
        self.lines.append(msg)

class Notifier:
    def __init__(self, channel):
        self.channel = channel          # has-a channel
    def send(self, msg):
        self.channel.write(msg.upper())

Notifier(Console()).send("hi")
buf = Buffer()
Notifier(buf).send("saved")
print(buf.lines)`,
          explanation: `<p>Notifier works with any object that has <code>write</code>. Output: <code>CONSOLE: HI</code> and <code>['SAVED']</code>.</p>`
        },
        {
          title: "Why Stack should not inherit from list",
          code: String.raw`class Stack:
    def __init__(self):
        self._items = []
    def push(self, x):
        self._items.append(x)
    def pop(self):
        return self._items.pop()
    def __len__(self):
        return len(self._items)

s = Stack()
s.push(1); s.push(2)
print(s.pop(), len(s))
print(hasattr(s, "insert"))

class BadStack(list):
    def push(self, x):
        self.append(x)

b = BadStack()
b.push(1)
b.insert(0, 99)          # breaks the "last in, first out" rule
print(b)`,
          explanation: `<p><code>2 1</code>; the composed Stack exposes no <code>insert</code>: <code>False</code>. The inherited version lets anyone bypass the stack discipline: <code>[99, 1]</code>.</p>`
        },
        {
          title: "Strategy by composition",
          code: String.raw`class Tax:
    def __init__(self, rate):
        self.rate = rate
    def apply(self, price):
        return price * (1 + self.rate)

class NoTax:
    def apply(self, price):
        return price

class Order:
    def __init__(self, price, tax):
        self.price = price
        self.tax = tax              # behaviour injected, not inherited
    def total(self):
        return self.tax.apply(self.price)

print(Order(100, Tax(0.18)).total(), Order(100, NoTax()).total())`,
          explanation: `<p>The Order class never changes; its behaviour depends on the injected part: <code>118.0 100</code>.</p>`
        }
      ]
    },
    {
      title: "Class Design Principles: SOLID in Plain English",
      theory: `<p>SOLID is a set of five guidelines for writing classes that are easy to change, test and reuse. They are guidelines, not laws - apply them with judgement. They are also popular interview material.</p>
<table border="1" cellpadding="4">
<tr><th>Letter</th><th>Principle</th><th>Plain English</th></tr>
<tr><td><strong>S</strong></td><td>Single Responsibility</td><td>A class should have <em>one reason to change</em>. A class that calculates an invoice, prints it and saves it to a database has three. Split it.</td></tr>
<tr><td><strong>O</strong></td><td>Open / Closed</td><td>Open for extension, closed for modification. Add new behaviour by adding a new class, not by editing (and risking) working code with more <code>if/elif</code>.</td></tr>
<tr><td><strong>L</strong></td><td>Liskov Substitution</td><td>A subclass object must be usable wherever the parent is expected without breaking the caller's assumptions. If <code>Square</code> breaks code written for <code>Rectangle</code>, it should not inherit from it.</td></tr>
<tr><td><strong>I</strong></td><td>Interface Segregation</td><td>Prefer several small, focused interfaces over one fat one. Do not force a class to implement methods it does not need (a <code>Robot</code> should not have to implement <code>eat()</code>).</td></tr>
<tr><td><strong>D</strong></td><td>Dependency Inversion</td><td>Depend on abstractions (a "sender" with <code>send()</code>), not on concrete classes (<code>EmailSender</code>). Pass dependencies in through the constructor (<em>dependency injection</em>) so they can be swapped or faked in tests.</td></tr>
</table>
<p><strong>Related everyday rules:</strong> <strong>DRY</strong> (Don't Repeat Yourself), <strong>KISS</strong> (Keep It Simple), <strong>YAGNI</strong> (You Aren't Gonna Need It - do not build features or abstractions before they are needed), <strong>Law of Demeter</strong> (talk to your direct collaborators, not to strangers: avoid <code>a.b.c.d()</code> chains).</p>
<p><strong>Warning:</strong> over-applying SOLID creates piles of tiny classes for a simple script. Start simple; refactor when change hurts.</p>`,
      examples: [
        {
          title: "Open/Closed: add behaviour with a new class",
          code: String.raw`class Discount:
    def apply(self, price):
        return price

class Festival(Discount):
    def apply(self, price):
        return price * 0.8

class Member(Discount):
    def apply(self, price):
        return price - 50

def checkout(price, discount):          # never needs editing
    return discount.apply(price)

for d in (Discount(), Festival(), Member()):
    print(checkout(1000, d))`,
          explanation: `<p>Output: <code>1000</code>, <code>800.0</code>, <code>950</code>. A new discount type only needs a new class; <code>checkout</code> stays untouched.</p>`
        },
        {
          title: "Liskov violation: Square is not a Rectangle",
          code: String.raw`class Rectangle:
    def __init__(self, w, h):
        self.w, self.h = w, h
    def set_width(self, w):
        self.w = w
    def area(self):
        return self.w * self.h

class Square(Rectangle):
    def __init__(self, s):
        super().__init__(s, s)
    def set_width(self, w):       # must keep sides equal...
        self.w = w
        self.h = w                # ...which surprises the caller

def stretch(r):
    r.set_width(10)               # caller expects only the width to change
    return r.area()

print(stretch(Rectangle(2, 5)), stretch(Square(5)))`,
          explanation: `<p>For a 2x5 rectangle the caller expects 10 x 5 = <code>50</code>; the Square gives 10 x 10 = <code>100</code>. The subclass breaks the parent's contract: <code>50 100</code>. Fix by not inheriting (e.g. separate classes sharing a Shape interface).</p>`
        },
        {
          title: "Dependency Inversion with injection",
          code: String.raw`class EmailSender:
    def send(self, msg):
        return "email: " + msg
class SmsSender:
    def send(self, msg):
        return "sms: " + msg
class FakeSender:                  # handy in tests
    def send(self, msg):
        return "fake: " + msg

class Alert:
    def __init__(self, sender):    # depends on 'anything with send()'
        self.sender = sender
    def trigger(self, msg):
        return self.sender.send(msg)

for s in (EmailSender(), SmsSender(), FakeSender()):
    print(Alert(s).trigger("disk full"))`,
          explanation: `<p><code>email: disk full</code>, <code>sms: disk full</code>, <code>fake: disk full</code>. Alert is not tied to any concrete sender.</p>`
        },
        {
          title: "Single Responsibility: split a do-everything class",
          code: String.raw`class Invoice:                      # only knows the data and totals
    def __init__(self, items):
        self.items = items
    def total(self):
        return sum(price * qty for price, qty in self.items)

class InvoicePrinter:               # only knows formatting
    def render(self, invoice):
        return f"TOTAL: {invoice.total()}"

class InvoiceStore:                 # only knows storage
    def __init__(self):
        self.saved = []
    def save(self, invoice):
        self.saved.append(invoice.total())

inv = Invoice([(10, 2), (5, 4)])
print(InvoicePrinter().render(inv))
store = InvoiceStore()
store.save(inv)
print(store.saved)`,
          explanation: `<p>Output: <code>TOTAL: 40</code> and <code>[40]</code>. Changing the print format touches only <code>InvoicePrinter</code>; changing storage touches only <code>InvoiceStore</code>.</p>`
        }
      ]
    },
    {
      title: "Dataclasses Preview",
      theory: `<p>Many classes are just containers for data: <code>__init__</code> assigning fields, <code>__repr__</code> printing them, <code>__eq__</code> comparing them. Writing that boilerplate by hand is boring and error-prone. The <code>dataclasses</code> module generates it for you from <em>type-annotated fields</em>. (A full treatment comes in Chapter 13; this is a preview that connects directly to this chapter.)</p>
<p>What <code>@dataclass</code> writes for you: <code>__init__</code>, <code>__repr__</code>, <code>__eq__</code> and optionally ordering methods, hashing and slots.</p>
<table border="1" cellpadding="4">
<tr><th>Option</th><th>Effect</th></tr>
<tr><td><code>@dataclass</code></td><td>generate <code>__init__</code>, <code>__repr__</code>, <code>__eq__</code></td></tr>
<tr><td><code>@dataclass(frozen=True)</code></td><td>immutable instances (assignment raises <code>FrozenInstanceError</code>); also makes them hashable</td></tr>
<tr><td><code>@dataclass(order=True)</code></td><td>adds <code>&lt; &lt;= &gt; &gt;=</code>, comparing fields in order</td></tr>
<tr><td><code>@dataclass(slots=True)</code></td><td>uses <code>__slots__</code> (Python 3.10+)</td></tr>
<tr><td><code>field(default_factory=list)</code></td><td>a fresh mutable default for every object</td></tr>
</table>
<p><strong>Notes:</strong> fields with defaults must come after fields without defaults; a mutable default such as <code>[]</code> is rejected (use <code>default_factory</code>); you can still add normal methods, properties and <code>__post_init__</code> (runs after the generated <code>__init__</code>, good for validation). Dataclasses are ordinary classes, so inheritance and everything else in this chapter still applies.</p>
<p><strong>When to use:</strong> records, configuration, simple value objects. <strong>When not to:</strong> classes with complex behaviour and little data, or where you need full control of initialisation.</p>`,
      examples: [
        {
          title: "Boilerplate disappears",
          code: String.raw`from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int = 0

p = Point(1)
print(p)
print(p == Point(1, 0), p == Point(2, 0))
p.x = 10
print(p)`,
          explanation: `<p><code>Point(x=1, y=0)</code>; equality compares fields: <code>True False</code>; regular dataclasses are mutable: <code>Point(x=10, y=0)</code>.</p>`
        },
        {
          title: "frozen and order",
          code: String.raw`from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Version:
    major: int
    minor: int

v = Version(1, 2)
print(v < Version(1, 10), sorted([Version(2, 0), v]))
try:
    v.major = 5
except Exception as e:
    print(type(e).__name__)
print(len({v, Version(1, 2)}))`,
          explanation: `<p><code>True [Version(major=1, minor=2), Version(major=2, minor=0)]</code>. Assigning to a frozen field raises <code>FrozenInstanceError</code>. Frozen dataclasses are hashable, so duplicates collapse: <code>1</code>.</p>`
        },
        {
          title: "Mutable defaults and __post_init__",
          code: String.raw`from dataclasses import dataclass, field

try:
    @dataclass
    class Bad:
        items: list = []
except ValueError as e:
    print("Error:", e)

@dataclass
class Team:
    name: str
    members: list = field(default_factory=list)
    def __post_init__(self):
        self.name = self.name.title()

t1 = Team("red lions")
t2 = Team("blue")
t1.members.append("Asha")
print(t1)
print(t2.members)`,
          explanation: `<p>The mutable default is rejected: <code>Error: mutable default &lt;class 'list'&gt; for field items is not allowed: use default_factory</code>. With <code>default_factory</code> each team gets its own list: <code>Team(name='Red Lions', members=['Asha'])</code> and <code>[]</code>. <code>__post_init__</code> normalised the name.</p>`
        }
      ]
    },
    {
      title: "Mini Project: Library Management System (all four pillars)",
      theory: `<p>Time to combine everything. We build a small library system and point out where each concept appears:</p>
<table border="1" cellpadding="4">
<tr><th>Concept</th><th>Where</th></tr>
<tr><td><strong>Abstraction</strong></td><td><code>Item</code> is an abstract class: every item must define <code>loan_days()</code>.</td></tr>
<tr><td><strong>Encapsulation</strong></td><td>The loan state is private (<code>__on_loan</code>); it changes only through <code>check_out()</code> / <code>check_in()</code>, which enforce the rules. Read access is via properties.</td></tr>
<tr><td><strong>Inheritance</strong></td><td><code>Book</code> and <code>DVD</code> inherit shared behaviour from <code>Item</code>; <code>Book</code> extends <code>__init__</code> with <code>super()</code>.</td></tr>
<tr><td><strong>Polymorphism</strong></td><td><code>borrow()</code> calls <code>item.loan_days()</code> without caring whether it is a Book or a DVD.</td></tr>
<tr><td><strong>Composition</strong></td><td><code>Library</code> has Items; <code>Member</code> has a list of borrowed Items.</td></tr>
<tr><td>Class variable / classmethod ideas</td><td><code>Item.total_created</code>, <code>Member.MAX_ITEMS</code>.</td></tr>
<tr><td>Dunder methods</td><td><code>__str__</code>, <code>Library.__len__</code>, <code>Library.__iter__</code>.</td></tr>
</table>
<p>Read the code first, predict the output, then run it. Then try extending it (exercises at the end of the chapter ask for similar designs): add a <code>Magazine</code> class with 7 loan days, or a fine calculator.</p>`,
      examples: [
        {
          title: "Library system",
          code: String.raw`from abc import ABC, abstractmethod

class Item(ABC):                                   # abstraction
    total_created = 0

    def __init__(self, item_id, title):
        self._item_id = item_id
        self.title = title
        self.__on_loan = False                     # encapsulated state
        Item.total_created += 1

    @property
    def item_id(self):
        return self._item_id

    @property
    def on_loan(self):
        return self.__on_loan

    def check_out(self):
        if self.__on_loan:
            raise RuntimeError(f"'{self.title}' is already on loan")
        self.__on_loan = True

    def check_in(self):
        self.__on_loan = False

    @abstractmethod
    def loan_days(self):
        ...

    def __str__(self):
        state = "on loan" if self.__on_loan else "available"
        return f"{type(self).__name__} #{self._item_id} {self.title} [{state}]"

class Book(Item):                                  # inheritance
    def __init__(self, item_id, title, author):
        super().__init__(item_id, title)
        self.author = author
    def loan_days(self):
        return 14

class DVD(Item):
    def loan_days(self):
        return 3

class Member:
    MAX_ITEMS = 2
    def __init__(self, name):
        self.name = name
        self.borrowed = []                         # composition

    def borrow(self, item):
        if len(self.borrowed) >= self.MAX_ITEMS:
            raise RuntimeError(f"{self.name} reached the limit of {self.MAX_ITEMS}")
        item.check_out()
        self.borrowed.append(item)
        return item.loan_days()                    # polymorphism

    def give_back(self, item):
        self.borrowed.remove(item)
        item.check_in()

class Library:
    def __init__(self, name):
        self.name = name
        self._catalog = {}
    def add(self, item):
        self._catalog[item.item_id] = item
    def __len__(self):
        return len(self._catalog)
    def __iter__(self):
        return iter(self._catalog.values())
    def search(self, text):
        return [i for i in self if text.lower() in i.title.lower()]

lib = Library("City Library")
lib.add(Book(1, "Python Basics", "Guido"))
lib.add(Book(2, "Learning OOP", "Alan"))
lib.add(DVD(3, "Python Documentary"))
print(len(lib), "items,", Item.total_created, "created")

asha, ravi = Member("Asha"), Member("Ravi")
oop = lib.search("oop")[0]
print(asha.borrow(oop), "days")
print(asha.borrow(lib.search("documentary")[0]), "days")
for who, title in [(asha, "basics"), (ravi, "oop")]:
    try:
        who.borrow(lib.search(title)[0])
    except RuntimeError as e:
        print("Error:", e)

asha.give_back(oop)
print(ravi.borrow(oop), "days")
for item in lib:
    print(item)
try:
    Item(9, "x")
except TypeError:
    print("Item is abstract")`,
          explanation: `<p>Walkthrough of the output:</p>
<ul>
<li><code>3 items, 3 created</code> - Library's <code>__len__</code> and the class counter.</li>
<li><code>14 days</code> - Asha borrows the Book (<code>Book.loan_days</code>); then <code>3 days</code> for the DVD (polymorphism).</li>
<li><code>Error: Asha reached the limit of 2</code> - the member rule; then <code>Error: 'Learning OOP' is already on loan</code> - Item's encapsulated rule.</li>
<li>Asha returns the book, so Ravi can borrow it: <code>14 days</code>.</li>
<li>The loop prints each item with <code>__str__</code>: <code>Book #1 Python Basics [available]</code>, <code>Book #2 Learning OOP [on loan]</code>, <code>DVD #3 Python Documentary [on loan]</code>.</li>
<li>Finally <code>Item is abstract</code>.</li>
</ul>`
        },
        {
          title: "Bank system: abstraction, inheritance, polymorphism",
          code: String.raw`from abc import ABC, abstractmethod

class Account(ABC):
    _next_no = 1000
    def __init__(self, owner, balance=0):
        Account._next_no += 1
        self.number = Account._next_no
        self.owner = owner
        self._balance = balance
        self._history = []
    @property
    def balance(self):
        return self._balance
    def deposit(self, amt):
        if amt <= 0:
            raise ValueError("deposit must be positive")
        self._balance += amt
        self._history.append(("deposit", amt))
    def withdraw(self, amt):
        if amt > self.available():
            raise ValueError("insufficient funds")
        self._balance -= amt
        self._history.append(("withdraw", amt))
    @abstractmethod
    def available(self):
        ...
    def __str__(self):
        return f"{type(self).__name__} {self.number} {self.owner}: {self._balance}"

class Savings(Account):
    RATE = 0.05
    def available(self):
        return self._balance
    def add_interest(self):
        self.deposit(self._balance * self.RATE)

class Current(Account):
    OVERDRAFT = 500
    def available(self):
        return self._balance + self.OVERDRAFT

class Bank:
    def __init__(self):
        self.accounts = []
    def open(self, acc):
        self.accounts.append(acc)
        return acc
    def transfer(self, src, dst, amt):
        src.withdraw(amt)
        dst.deposit(amt)
    def total(self):
        return sum(a.balance for a in self.accounts)

bank = Bank()
s = bank.open(Savings("Asha", 1000))
c = bank.open(Current("Ravi", 100))
bank.transfer(s, c, 300)
print(s)
print(c)
try:
    s.withdraw(5000)
except ValueError as e:
    print("Error:", e)
c.withdraw(800)
print(c.balance)
try:
    c.withdraw(200)
except ValueError as e:
    print("Error:", e)
s.add_interest()
print(s.balance, bank.total())`,
          explanation: `<p>Account numbers come from a shared class counter (1001, 1002). After moving 300: <code>Savings 1001 Asha: 700</code> and <code>Current 1002 Ravi: 400</code>. Savings cannot overdraw: <code>Error: insufficient funds</code>. Current may go 500 below zero, so withdrawing 800 leaves <code>-400</code>; withdrawing 200 more would need 600 below zero, so <code>Error: insufficient funds</code>. Interest adds 5% of 700 (35.0): the last line is <code>735.0 335.0</code> (735.0 plus -400 equals 335.0). <code>available()</code> is the polymorphic part.</p>`
        },
        {
          title: "Parking lot: abstract property, __len__ and __contains__",
          code: String.raw`from abc import ABC, abstractmethod

class Vehicle(ABC):
    def __init__(self, plate):
        self.plate = plate
    @property
    @abstractmethod
    def rate(self):
        ...
    def fee(self, hours):
        return self.rate * hours

class Car(Vehicle):
    @property
    def rate(self):
        return 40
class Bike(Vehicle):
    @property
    def rate(self):
        return 10

class ParkingLot:
    def __init__(self, capacity):
        self.capacity = capacity
        self._parked = {}
    def park(self, v):
        if len(self._parked) >= self.capacity:
            raise RuntimeError("lot full")
        if v.plate in self._parked:
            raise RuntimeError(v.plate + " already parked")
        self._parked[v.plate] = v
    def leave(self, plate, hours):
        return self._parked.pop(plate).fee(hours)
    def __len__(self):
        return len(self._parked)
    def __contains__(self, plate):
        return plate in self._parked

lot = ParkingLot(2)
lot.park(Car("MH12"))
lot.park(Bike("MH14"))
print(len(lot), "MH12" in lot)
try:
    lot.park(Car("MH99"))
except RuntimeError as e:
    print("Error:", e)
print(lot.leave("MH12", 3))
print(lot.leave("MH14", 5))
print(len(lot), "MH12" in lot)`,
          explanation: `<p><code>2 True</code>; the third car does not fit: <code>Error: lot full</code>. Fees come from each vehicle's own rate: <code>120</code> (3 h x 40) and <code>50</code> (5 h x 10). Finally <code>0 False</code>.</p>`
        }
      ]
    },
    {
      title: "Interview Questions on OOP (Part 1: Fundamentals)",
      theory: `<p><strong>&#11088; Q&amp;A 1-20: fundamentals asked in almost every interview</strong></p>
<p><strong>Q1. What is OOP and why use it?</strong><br>A paradigm that organises code as objects combining data and behaviour. Benefits: reuse (inheritance, composition), maintainability, modelling real-world entities, protection of data (encapsulation), flexibility (polymorphism).</p>
<p><strong>Q2. What are the four pillars?</strong><br>Encapsulation (bundle and protect data), Inheritance (reuse via is-a), Polymorphism (one interface, many behaviours), Abstraction (expose essentials, hide details).</p>
<p><strong>Q3. Class vs object?</strong><br>A class is a blueprint; an object is an instance created from it with its own state. One class, many objects.</p>
<p><strong>Q4. What is <code>self</code>?</strong><br>The first parameter of an instance method; a reference to the object the method was called on. Python passes it automatically (<code>obj.m()</code> equals <code>Class.m(obj)</code>). The name is a convention, not a keyword.</p>
<p><strong>Q5. Is <code>__init__</code> a constructor?</strong><br>It is the <em>initializer</em>. The object is created by <code>__new__</code>; then <code>__init__</code> sets its initial state. It must return <code>None</code>.</p>
<p><strong>Q6. Instance variable vs class variable?</strong><br>Instance variables belong to one object (<code>self.x</code>, stored in <code>obj.__dict__</code>); a class variable is defined in the class body and shared by all objects. Assigning <code>obj.x = v</code> creates an instance variable that shadows the class variable.</p>
<p><strong>Q7. Instance, class and static methods?</strong></p>
<table border="1" cellpadding="4">
<tr><th></th><th>Instance</th><th>Class</th><th>Static</th></tr>
<tr><td>Decorator</td><td>none</td><td><code>@classmethod</code></td><td><code>@staticmethod</code></td></tr>
<tr><td>Receives</td><td><code>self</code></td><td><code>cls</code></td><td>nothing implicit</td></tr>
<tr><td>Access instance data</td><td>yes</td><td>no</td><td>no</td></tr>
<tr><td>Access class data</td><td>yes (via <code>self</code> or class name)</td><td>yes</td><td>only by naming the class</td></tr>
<tr><td>Typical use</td><td>object behaviour</td><td>alternative constructors, class-wide state</td><td>helper utility</td></tr>
</table>
<p><strong>Q8. Why use <code>@classmethod</code> for alternative constructors?</strong><br>Python allows one <code>__init__</code>. A classmethod like <code>from_string</code> builds objects from other inputs and, because it uses <code>cls(...)</code>, returns the correct subclass automatically.</p>
<p><strong>Q9. How is encapsulation achieved in Python?</strong><br>By convention: <code>name</code> public, <code>_name</code> protected, <code>__name</code> private (name-mangled to <code>_Class__name</code>), plus properties for controlled access. Nothing is truly private; it is about intent.</p>
<p><strong>Q10. What is name mangling?</strong><br>Inside a class, any identifier starting with two underscores and not ending with two is renamed to <code>_ClassName__identifier</code>. It avoids accidental clashes with subclass attributes; it is not security.</p>
<p><strong>Q11. What is the difference between <code>_x</code> and <code>__x</code>?</strong><br><code>_x</code> is a "please do not touch" convention with no effect on the interpreter (except <code>from m import *</code> skips it). <code>__x</code> is mangled by the compiler.</p>
<p><strong>Q12. Types of inheritance?</strong><br>Single, multilevel, hierarchical, multiple, hybrid. Python supports all.</p>
<p><strong>Q13. Overriding vs overloading?</strong></p>
<table border="1" cellpadding="4">
<tr><th>Overriding</th><th>Overloading</th></tr>
<tr><td>Child redefines a parent method (same signature)</td><td>Same name, different parameters in one class</td></tr>
<tr><td>Needs inheritance; resolved at runtime</td><td>Not supported natively; later definition replaces earlier</td></tr>
<tr><td>Supported</td><td>Simulate: default args, <code>*args</code>, <code>functools.singledispatch</code></td></tr>
</table>
<p><strong>Q14. What is duck typing?</strong><br>Suitability is decided by the presence of methods/attributes, not by the class: "if it quacks like a duck, it is a duck". It makes polymorphism possible without inheritance.</p>
<p><strong>Q15. What is an abstract class and how do you create one?</strong><br>A class that cannot be instantiated and declares methods subclasses must implement. Inherit from <code>abc.ABC</code> and mark methods with <code>@abstractmethod</code>. A subclass that does not implement all of them cannot be instantiated.</p>
<p><strong>Q16. Abstract class vs interface?</strong></p>
<table border="1" cellpadding="4">
<tr><th>Abstract class</th><th>Interface</th></tr>
<tr><td>May mix abstract and concrete methods, and hold state</td><td>Only method signatures (a pure contract)</td></tr>
<tr><td>Shares code with children</td><td>Defines what, never how</td></tr>
<tr><td>Python: <code>ABC</code></td><td>Python has no keyword: use an ABC with only abstract methods, or <code>typing.Protocol</code></td></tr>
</table>
<p><strong>Q17. Abstraction vs encapsulation?</strong><br>Abstraction hides <em>complexity</em> by exposing a simple interface (design level). Encapsulation hides and guards <em>data</em> by bundling it with methods and restricting access (implementation level).</p>
<p><strong>Q18. <code>__str__</code> vs <code>__repr__</code>?</strong></p>
<table border="1" cellpadding="4">
<tr><th><code>__str__</code></th><th><code>__repr__</code></th></tr>
<tr><td>Readable, for users</td><td>Unambiguous, for developers</td></tr>
<tr><td>Used by <code>print</code>, <code>str()</code></td><td>Used by <code>repr()</code>, the REPL and inside containers</td></tr>
<tr><td>Falls back to <code>__repr__</code></td><td>No fallback (default shows an address)</td></tr>
</table>
<p><strong>Q19. Why use <code>@property</code> instead of getter/setter methods?</strong><br>Keeps the simple attribute syntax while allowing validation and computed values; you can add it later without changing callers.</p>
<p><strong>Q20. Composition vs inheritance?</strong><br>Inheritance is is-a (tight coupling); composition is has-a (loose coupling, swappable parts). Prefer composition unless the is-a relationship is genuine.</p>`,
      examples: [
        {
          title: "is vs ==, shallow vs deep copy of objects",
          code: String.raw`import copy

class Team:
    def __init__(self, name, members):
        self.name = name
        self.members = members

t1 = Team("A", ["x", "y"])
alias = t1
shallow = copy.copy(t1)
deep = copy.deepcopy(t1)

print(alias is t1, shallow is t1, deep is t1)
t1.members.append("z")
print(shallow.members, deep.members)
t1.name = "B"
print(shallow.name, deep.name)`,
          explanation: `<p><code>True False False</code> - alias is the same object; copies are new objects. The shallow copy shares the nested list, the deep copy has its own: <code>['x', 'y', 'z'] ['x', 'y']</code>. Plain attributes (strings) are independent in both copies: <code>A A</code>.</p>
<table border="1" cellpadding="4">
<tr><th><code>is</code></th><th><code>==</code></th></tr>
<tr><td>same object (identity, <code>id()</code>)</td><td>equal value (calls <code>__eq__</code>)</td></tr>
<tr><td>cannot be overloaded</td><td>can be overloaded</td></tr>
</table>
<table border="1" cellpadding="4">
<tr><th>Alias (<code>=</code>)</th><th>Shallow copy</th><th>Deep copy</th></tr>
<tr><td>no new object</td><td>new object, nested objects shared</td><td>new object, nested objects copied recursively</td></tr>
</table>`
        },
        {
          title: "Predict the output: class attribute inheritance",
          code: String.raw`class A:
    x = 1
class B(A):
    pass
class C(A):
    pass

B.x = 2
print(A.x, B.x, C.x)
A.x = 3
print(A.x, B.x, C.x)`,
          explanation: `<p>Assigning <code>B.x = 2</code> creates a new attribute on B only: <code>1 2 1</code>. Changing A.x afterwards is seen by C (which has no own x) but not by B: <code>3 2 3</code>. A favourite interview puzzle.</p>`
        },
        {
          title: "Classes are created by type (metaclass at a glance)",
          code: String.raw`def hello(self):
    return "hello from " + type(self).__name__

Dyn = type("Dyn", (object,), {"x": 10, "hello": hello})
d = Dyn()
print(d.x, d.hello())
print(type(Dyn), type(d))

class Meta(type):
    def __new__(mcs, name, bases, ns):
        ns["created_by"] = "Meta"
        return super().__new__(mcs, name, bases, ns)

class Thing(metaclass=Meta):
    pass
print(Thing.created_by)`,
          explanation: `<p>A class is an object created by <code>type(name, bases, namespace)</code>. Output: <code>10 hello from Dyn</code>, then <code>&lt;class 'type'&gt; &lt;class '__main__.Dyn'&gt;</code>. A <strong>metaclass</strong> is "the class of a class": by customising it you can modify classes as they are created: <code>Meta</code>. Metaclasses are advanced and rarely needed.</p>`
        }
      ]
    },
    {
      title: "Interview Questions on OOP (Part 2: Advanced)",
      theory: `<p><strong>&#11088; Q&amp;A 21-38: deeper questions for experienced roles</strong></p>
<p><strong>Q21. What is MRO and how is it computed?</strong><br>The Method Resolution Order is the linear order in which Python searches classes for an attribute. It uses the C3 linearization algorithm: children before parents, parents in the order listed, each class once. Inspect with <code>Cls.mro()</code> or <code>Cls.__mro__</code>.</p>
<p><strong>Q22. What is the diamond problem and how does Python solve it?</strong><br>When D inherits from B and C that both inherit from A, it is ambiguous which version of A's methods D should use. Python uses the C3 MRO (D, B, C, A) and cooperative <code>super()</code> so A's code runs once.</p>
<table border="1" cellpadding="4">
<tr><th>Multiple inheritance</th><th>Multilevel inheritance</th></tr>
<tr><td>One child, several direct parents: <code>C(A, B)</code></td><td>A chain: <code>A &rarr; B &rarr; C</code></td></tr>
<tr><td>Needs MRO to resolve conflicts</td><td>Simple linear lookup</td></tr>
</table>
<p><strong>Q23. What does <code>super()</code> return?</strong><br>A proxy object that delegates attribute lookup to the next class after the current one in the MRO of <code>type(self)</code>. It is <em>not</em> simply "the parent".</p>
<p><strong>Q24. Why use <code>super().__init__()</code> instead of <code>Parent.__init__(self)</code>?</strong><br>It avoids hard-coding the parent and works in multiple inheritance, running each initialiser once; direct calls can run a shared ancestor twice.</p>
<p><strong>Q25. <code>__new__</code> vs <code>__init__</code>?</strong></p>
<table border="1" cellpadding="4">
<tr><th><code>__new__</code></th><th><code>__init__</code></th></tr>
<tr><td>Creates and returns the instance</td><td>Initialises an existing instance</td></tr>
<tr><td>Receives <code>cls</code></td><td>Receives <code>self</code></td></tr>
<tr><td>Runs first; must return an instance</td><td>Runs second; returns <code>None</code></td></tr>
<tr><td>Used for singletons, immutable types, metaclasses</td><td>Used in nearly every class</td></tr>
</table>
<p><strong>Q26. How do you implement a singleton?</strong><br>Override <code>__new__</code> to cache one instance, or use a module-level object (modules are singletons), or a decorator/metaclass. Note <code>__init__</code> still runs on every call.</p>
<p><strong>Q27. What are dunder methods?</strong><br>Special methods with double underscores that Python calls for built-in syntax: <code>__len__</code> for <code>len()</code>, <code>__add__</code> for <code>+</code>, <code>__iter__</code> for loops, <code>__enter__/__exit__</code> for <code>with</code>.</p>
<p><strong>Q28. What is operator overloading? Return <code>NotImplemented</code> or raise?</strong><br>Giving operators meaning for your classes via dunders. For unsupported operand types return <code>NotImplemented</code> so Python can try the other operand's reflected method (<code>__radd__</code>) before raising <code>TypeError</code>.</p>
<p><strong>Q29. If I define <code>__eq__</code>, what happens to <code>__hash__</code>?</strong><br>Python sets <code>__hash__</code> to <code>None</code> (instances become unhashable) unless you define it. Equal objects must have equal hashes; hash only immutable data.</p>
<p><strong>Q30. How do you make an object iterable? What is an iterator?</strong><br>Define <code>__iter__</code> returning an iterator. An iterator defines <code>__next__</code> (returns the next value or raises <code>StopIteration</code>) and <code>__iter__</code> returning itself. A generator method with <code>yield</code> is the easiest way.</p>
<p><strong>Q31. Property vs plain getter/setter methods?</strong></p>
<table border="1" cellpadding="4">
<tr><th><code>@property</code></th><th>get_x()/set_x()</th></tr>
<tr><td>Attribute syntax: <code>obj.x = 5</code></td><td>Method calls: <code>obj.set_x(5)</code></td></tr>
<tr><td>Can start as a plain attribute and upgrade later with no caller changes</td><td>Must be used from day one</td></tr>
<tr><td>Pythonic</td><td>Java style</td></tr>
</table>
<p><strong>Q32. Class method vs static method - when to prefer which?</strong><br>Need the class (factory, subclass-aware construction, class state)? <code>@classmethod</code>. Pure helper with no class/instance data? <code>@staticmethod</code> (or a module function).</p>
<p><strong>Q33. What is <code>__slots__</code>?</strong><br>Declares a fixed set of attributes and removes the per-instance <code>__dict__</code>, saving memory and blocking accidental new attributes.</p>
<p><strong>Q34. What is a mixin?</strong><br>A small class that adds focused behaviour and is combined through multiple inheritance; it is not meant to be instantiated alone.</p>
<p><strong>Q35. Can you prevent a class from being subclassed or instantiated?</strong><br>Instantiated: make it abstract (ABC) or raise in <code>__new__</code>. Subclassing: no keyword like Java's <code>final</code>; use <code>typing.final</code> (checked by type checkers) or <code>__init_subclass__</code> to raise an error.</p>
<p><strong>Q36. What is a metaclass?</strong><br>The class of a class: <code>type</code> by default. A custom metaclass can alter classes at creation time (registries, validation, ORMs). Prefer simpler tools (decorators, <code>__init_subclass__</code>) first.</p>
<p><strong>Q37. What is the difference between a function and a method?</strong><br>A function is standalone; a method is a function stored in a class. Accessing it through an instance produces a <em>bound method</em> with <code>self</code> pre-filled.</p>
<p><strong>Q38. Explain the SOLID principles in one line each.</strong><br>Single responsibility (one reason to change); Open/closed (extend, do not edit); Liskov (subclasses are substitutable); Interface segregation (small focused interfaces); Dependency inversion (depend on abstractions, inject dependencies).</p>`,
      examples: [
        {
          title: "Bound vs unbound methods; class method access",
          code: String.raw`class Greeter:
    def hello(self, name):
        return "hello " + name

g = Greeter()
bound = g.hello
print(bound("Asha"))
print(bound.__self__ is g, bound.__func__ is Greeter.hello)
print(Greeter.hello(g, "Ravi"))
print(type(Greeter.hello).__name__, type(bound).__name__)`,
          explanation: `<p>A bound method already holds <code>self</code>: <code>hello Asha</code>, <code>True True</code>. Calling through the class needs the object explicitly: <code>hello Ravi</code>. Finally <code>function method</code> - on the class it is a plain function, on an instance it becomes a bound method.</p>`
        },
        {
          title: "Custom iterator vs generator",
          code: String.raw`class Countdown:
    def __init__(self, start):
        self.cur = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.cur <= 0:
            raise StopIteration
        self.cur -= 1
        return self.cur + 1

print(list(Countdown(3)))

class Countdown2:
    def __init__(self, start):
        self.start = start
    def __iter__(self):
        n = self.start
        while n > 0:
            yield n
            n -= 1

c = Countdown2(3)
print(list(c), list(c))`,
          explanation: `<p>The iterator class yields <code>[3, 2, 1]</code>. The generator version is shorter and re-iterable, since each <code>iter()</code> starts a fresh generator: <code>[3, 2, 1] [3, 2, 1]</code>. The first class would be exhausted after one pass.</p>`
        },
        {
          title: "Preventing subclassing with __init_subclass__",
          code: String.raw`class Sealed:
    def __init_subclass__(cls, **kwargs):
        raise TypeError(f"{Sealed.__name__} cannot be subclassed")

try:
    class Child(Sealed):
        pass
except TypeError as e:
    print("Error:", e)

class Registry:
    plugins = []
    def __init_subclass__(cls, **kwargs):
        super().__init_subclass__(**kwargs)
        Registry.plugins.append(cls.__name__)

class CsvPlugin(Registry): pass
class JsonPlugin(Registry): pass
print(Registry.plugins)`,
          explanation: `<p><code>Error: Sealed cannot be subclassed</code>. The same hook can build plugin registries automatically: <code>['CsvPlugin', 'JsonPlugin']</code>.</p>`
        },
        {
          title: "Predict the output: super() and MRO",
          code: String.raw`class A:
    def show(self):
        return "A"
class B(A):
    def show(self):
        return "B" + super().show()
class C(A):
    def show(self):
        return "C" + super().show()
class D(B, C):
    def show(self):
        return "D" + super().show()

print(D().show())
print(C().show())
print([k.__name__ for k in D.mro()])`,
          explanation: `<p>For D the MRO is D, B, C, A, so <code>DBCA</code>. For a plain C object the MRO is C, A: <code>CA</code>. Then <code>['D', 'B', 'C', 'A', 'object']</code>. Notice B's <code>super()</code> reached C, not A, when called on a D object.</p>`
        }
      ]
    },
    {
      title: "Interview Coding Questions (Whiteboard)",
      theory: `<p><strong>&#11088; Three classic "write it on a whiteboard" OOP questions</strong> with model solutions. Try to write each one yourself first (the exercises section has more practice), then compare.</p>
<ol>
<li><strong>Design a stack that also returns its minimum in O(1).</strong> Shows encapsulation, composition (the stack holds two lists) and complexity thinking.</li>
<li><strong>Design a shape hierarchy and compute the total area.</strong> Shows abstraction, inheritance and polymorphism.</li>
<li><strong>Implement a <code>Fraction</code> class with operator overloading.</strong> Shows dunder methods, normalisation and validation.</li>
</ol>
<p><strong>Interview tips</strong></p>
<ul>
<li>Clarify requirements first (what operations? what errors?). State your assumptions aloud.</li>
<li>Start with the public interface (method names), then the data, then the code.</li>
<li>Validate input, raise meaningful exceptions, and add <code>__repr__</code> for easy debugging.</li>
<li>Mention trade-offs (inheritance vs composition, time/space complexity) and how you would test it.</li>
</ul>`,
      examples: [
        {
          title: "Whiteboard 1: MinStack",
          code: String.raw`class MinStack:
    def __init__(self):
        self._data = []
        self._mins = []          # _mins[i] = minimum of _data[:i+1]

    def push(self, x):
        self._data.append(x)
        self._mins.append(x if not self._mins else min(x, self._mins[-1]))

    def pop(self):
        if not self._data:
            raise IndexError("pop from empty stack")
        self._mins.pop()
        return self._data.pop()

    def peek(self):
        return self._data[-1]

    def min(self):
        return self._mins[-1]

    def __len__(self):
        return len(self._data)

s = MinStack()
for v in (5, 3, 7, 1):
    s.push(v)
print(s.min(), len(s))
s.pop(); print(s.min())
s.pop(); print(s.min())
s.pop(); print(s.min())`,
          explanation: `<p>The second list remembers the minimum after each push, so <code>min()</code> is O(1). Pushing 5, 3, 7, 1 gives minimums [5, 3, 3, 1]. Output: <code>1 4</code>; after removing 1 the minimum is <code>3</code>; after removing 7 still <code>3</code>; after removing 3 it is <code>5</code>.</p>`
        },
        {
          title: "Whiteboard 2: Shapes with total area",
          code: String.raw`from abc import ABC, abstractmethod
import math

class Shape(ABC):
    @abstractmethod
    def area(self):
        ...
    def __repr__(self):
        return f"{type(self).__name__}(area={self.area():.2f})"

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    def area(self):
        return math.pi * self.r ** 2

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

class Square(Rectangle):
    def __init__(self, s):
        super().__init__(s, s)

def total_area(shapes):
    return sum(s.area() for s in shapes)

shapes = [Circle(1), Rectangle(2, 3), Square(2)]
print(round(total_area(shapes), 2))
print(max(shapes, key=lambda s: s.area()))
print(sorted(shapes, key=lambda s: s.area()))`,
          explanation: `<p>Total = 3.14159 + 6 + 4 = <code>13.14</code>. The largest is <code>Rectangle(area=6.00)</code>. Sorted ascending: <code>[Circle(area=3.14), Square(area=4.00), Rectangle(area=6.00)]</code>. <code>total_area</code> works for any future Shape (polymorphism).</p>`
        },
        {
          title: "Whiteboard 3: Fraction with operator overloading",
          code: String.raw`from math import gcd

class Fraction:
    def __init__(self, n, d=1):
        if d == 0:
            raise ZeroDivisionError("denominator is zero")
        if d < 0:
            n, d = -n, -d
        g = gcd(n, d)
        self.n, self.d = n // g, d // g

    def __add__(self, o):
        return Fraction(self.n * o.d + o.n * self.d, self.d * o.d)
    def __mul__(self, o):
        return Fraction(self.n * o.n, self.d * o.d)
    def __eq__(self, o):
        return (self.n, self.d) == (o.n, o.d)
    def __lt__(self, o):
        return self.n * o.d < o.n * self.d
    def __hash__(self):
        return hash((self.n, self.d))
    def __str__(self):
        return f"{self.n}/{self.d}"
    def __repr__(self):
        return f"Fraction({self.n}, {self.d})"

a, b = Fraction(1, 2), Fraction(1, 3)
print(a + b, a * b)
print(Fraction(2, 4) == a, a < b)
print(Fraction(3, -6))
print([str(f) for f in sorted([a, b, Fraction(1, 4)])])
try:
    Fraction(1, 0)
except ZeroDivisionError as e:
    print("Error:", e)`,
          explanation: `<p>1/2 + 1/3 = <code>5/6</code> and 1/2 * 1/3 = <code>1/6</code> (printed on one line as <code>5/6 1/6</code>). Fractions are normalised, so <code>True False</code>. The negative sign moves to the numerator: <code>-1/2</code>. Sorting uses <code>__lt__</code>: <code>['1/4', '1/3', '1/2']</code>. Finally <code>Error: denominator is zero</code>.</p>`
        }
      ]
    },
/*@@TOPICS_END@@*/
  ],
  exercises: [
    {
      title: "[Classes and Objects] Your first class",
      problem: `<p>Create a class <code>Dog</code> with a method <code>speak()</code> that prints <code>Woof!</code>. Create an object and call the method.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Remember <code>self</code> as the first parameter of the method, and create the object with <code>Dog()</code> (with parentheses).`,
      solution: String.raw`class Dog:
    def speak(self):
        print("Woof!")

Dog().speak()`
    },
    {
      title: "[Constructor __init__] Student with pass/fail",
      problem: `<p>Create a <code>Student</code> class with <code>name</code> and <code>marks</code> set in <code>__init__</code>, and a method <code>is_pass()</code> returning True if marks &gt;= 40. Test with two students.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Store with <code>self.name = name</code>; compare <code>self.marks &gt;= 40</code>.`,
      solution: String.raw`class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def is_pass(self):
        return self.marks >= 40

print(Student("Asha", 75).is_pass())
print(Student("Ravi", 30).is_pass())`
    },
    {
      title: "[Everything is an object] Predict the output",
      problem: `<p>Without running it, write down what the code prints. Then run it and compare. (Think: is a <code>bool</code> an <code>int</code>? Is every value an <code>object</code>? What is the type of <code>len</code>?)</p>`,
      starter: String.raw`print(type(5), isinstance(True, int), isinstance(5, object), type(len).__name__)
x = [1, 2]
y = x
z = [1, 2]
print(x is y, x is z, x == z)
# my prediction:
#
`,
      hint: `<code>type(5)</code> prints <code>&lt;class 'int'&gt;</code>. <code>y = x</code> is an alias; <code>z</code> only has an equal value.`,
      solution: String.raw`print(type(5), isinstance(True, int), isinstance(5, object), type(len).__name__)
x = [1, 2]
y = x
z = [1, 2]
print(x is y, x is z, x == z)
# Output:
# <class 'int'> True True builtin_function_or_method
# True False True`
    },
    {
      title: "[Attributes and Methods] Rectangle",
      problem: `<p>Write class <code>Rectangle(width, height)</code> with methods <code>area()</code> and <code>perimeter()</code>. Print both for 4 x 6.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Area = w*h; perimeter = 2*(w+h).`,
      solution: String.raw`class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

r = Rectangle(4, 6)
print(r.area(), r.perimeter())`
    },
    {
      title: "[Class variables] Ticket counter",
      problem: `<p>Make a class <code>Ticket</code> with a class variable <code>issued = 0</code>. Each time a Ticket is created, increment <code>issued</code> and give the ticket a unique <code>number</code> (1, 2, 3...). Create 3 tickets and print <code>Ticket.issued</code> and the number of the last ticket.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `In <code>__init__</code> use <code>Ticket.issued += 1</code> (not <code>self.issued</code>), then <code>self.number = Ticket.issued</code>.`,
      solution: String.raw`class Ticket:
    issued = 0

    def __init__(self):
        Ticket.issued += 1
        self.number = Ticket.issued

Ticket()
Ticket()
t3 = Ticket()
print(Ticket.issued, t3.number)`
    },
    {
      title: "[Attribute lookup] Predict the output: shadowing and shared lists",
      problem: `<p>Predict the four values printed, then run to check. Which assignments touch the class, and which create instance attributes?</p>`,
      starter: String.raw`class A:
    tags = []
    n = 0

a, b = A(), A()
a.tags.append("x")
a.n += 1
print(b.tags, a.n, b.n, A.n)
# my prediction:
`,
      hint: `<code>a.tags.append</code> mutates the shared list. <code>a.n += 1</code> reads the class value then creates an instance attribute.`,
      solution: String.raw`class A:
    tags = []
    n = 0

a, b = A(), A()
a.tags.append("x")
a.n += 1
print(b.tags, a.n, b.n, A.n)
# Output: ['x'] 1 0 0`
    },
    {
      title: "[Class and static methods] Temperature",
      problem: `<p>Create class <code>Temperature</code> with attribute <code>celsius</code>. Add a <code>@classmethod from_fahrenheit(cls, f)</code> that builds an object, and a <code>@staticmethod is_freezing(c)</code> returning True if c &lt;= 0. Print the celsius of <code>Temperature.from_fahrenheit(212)</code> and <code>Temperature.is_freezing(-3)</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `C = (F - 32) * 5 / 9. The class method returns <code>cls(value)</code>.`,
      solution: String.raw`class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, f):
        return cls((f - 32) * 5 / 9)

    @staticmethod
    def is_freezing(c):
        return c <= 0

print(Temperature.from_fahrenheit(212).celsius)
print(Temperature.is_freezing(-3))`
    },
    {
      title: "[Alternative constructor] Date from string",
      problem: `<p>Create class <code>Date(year, month, day)</code>. Add a <code>@classmethod from_string(cls, text)</code> that parses <code>"2024-02-29"</code>, and a <code>@staticmethod is_leap(year)</code> (divisible by 4 and not by 100, or divisible by 400). Print the three fields of the parsed date and <code>Date.is_leap(1900)</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<code>year, month, day = map(int, text.split("-"))</code> then <code>return cls(year, month, day)</code>.`,
      solution: String.raw`class Date:
    def __init__(self, year, month, day):
        self.year = year
        self.month = month
        self.day = day

    @classmethod
    def from_string(cls, text):
        year, month, day = map(int, text.split("-"))
        return cls(year, month, day)

    @staticmethod
    def is_leap(year):
        return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0

d = Date.from_string("2024-02-29")
print(d.year, d.month, d.day)
print(Date.is_leap(2024), Date.is_leap(1900))`
    },
    {
      title: "[Encapsulation] Bank account with a private balance",
      problem: `<p>Create <code>BankAccount</code> with a private balance. Methods: <code>deposit(x)</code> (ignore x &lt;= 0), <code>withdraw(x)</code> (print "Insufficient funds" if x exceeds balance) and <code>get_balance()</code>. Deposit 500, withdraw 200, withdraw 1000, print the balance.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Use <code>self.__balance</code>; check conditions before changing it.`,
      solution: String.raw`class BankAccount:
    def __init__(self, balance=0):
        self.__balance = balance

    def deposit(self, x):
        if x > 0:
            self.__balance += x

    def withdraw(self, x):
        if x > self.__balance:
            print("Insufficient funds")
        else:
            self.__balance -= x

    def get_balance(self):
        return self.__balance

a = BankAccount()
a.deposit(500)
a.withdraw(200)
a.withdraw(1000)
print(a.get_balance())`
    },
    {
      title: "[Property] Product price with validation",
      problem: `<p>Create class <code>Product</code> with a <code>price</code> property. The setter must raise <code>ValueError</code> if price &lt; 0. Set a valid price, print it, then try an invalid one and print the error message. Also add a read-only property <code>price_with_tax</code> (18% tax).</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Store in <code>self._price</code>; use <code>@property</code> and <code>@price.setter</code>. Assign through <code>self.price</code> in <code>__init__</code>.`,
      solution: String.raw`class Product:
    def __init__(self, price):
        self.price = price

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("price cannot be negative")
        self._price = value

    @property
    def price_with_tax(self):
        return round(self._price * 1.18, 2)

p = Product(100)
print(p.price, p.price_with_tax)
try:
    p.price = -1
except ValueError as e:
    print(e)`
    },
    {
      title: "[Inheritance - single, overriding] Animal sounds",
      problem: `<p>Create base class <code>Animal</code> with <code>sound()</code> returning "..." and subclasses <code>Cow</code> ("Moo") and <code>Cat</code> ("Meow"). Loop over a list of one of each plus a plain Animal and print the sounds.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Override <code>sound</code> in each subclass; the loop calls the same method on all.`,
      solution: String.raw`class Animal:
    def sound(self):
        return "..."

class Cow(Animal):
    def sound(self):
        return "Moo"

class Cat(Animal):
    def sound(self):
        return "Meow"

for a in [Cow(), Cat(), Animal()]:
    print(a.sound())`
    },
    {
      title: "[Inheritance - multilevel and hierarchical] Vehicles",
      problem: `<p>Build <code>Vehicle(brand)</code> with <code>info()</code> returning the brand. Make <code>Car(Vehicle)</code> with <code>wheels = 4</code>, and <code>ElectricCar(Car)</code> (multilevel) with <code>battery_kwh</code>. Also make <code>Bike(Vehicle)</code> (hierarchical) with <code>wheels = 2</code>. Print <code>isinstance</code> / <code>issubclass</code> facts: is an ElectricCar a Vehicle? Is a Bike a Car?</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<code>ElectricCar.__init__(self, brand, kwh)</code> should call <code>super().__init__(brand)</code>.`,
      solution: String.raw`class Vehicle:
    def __init__(self, brand):
        self.brand = brand
    def info(self):
        return self.brand

class Car(Vehicle):
    wheels = 4

class ElectricCar(Car):
    def __init__(self, brand, battery_kwh):
        super().__init__(brand)
        self.battery_kwh = battery_kwh

class Bike(Vehicle):
    wheels = 2

e = ElectricCar("Tata", 40)
b = Bike("Hero")
print(e.info(), e.wheels, e.battery_kwh)
print(b.info(), b.wheels)
print(isinstance(e, Vehicle), issubclass(Bike, Car))`
    },
    {
      title: "[super()] Employee and Manager",
      problem: `<p>Create <code>Employee(name, salary)</code> and a subclass <code>Manager</code> that adds <code>team_size</code> using <code>super().__init__</code>. Add method <code>details()</code> to Manager that returns name, salary and team size in one string. Test with Manager("Asha", 90000, 5).</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Call <code>super().__init__(name, salary)</code> then set <code>self.team_size</code>.`,
      solution: String.raw`class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

class Manager(Employee):
    def __init__(self, name, salary, team_size):
        super().__init__(name, salary)
        self.team_size = team_size

    def details(self):
        return f"{self.name} earns {self.salary} and leads {self.team_size} people"

print(Manager("Asha", 90000, 5).details())`
    },
    {
      title: "[MRO] Predict the output of a diamond",
      problem: `<p>Predict what is printed (order of the lines and the MRO list), then run it. Use the rule: children before parents, parents left to right.</p>`,
      starter: String.raw`class A:
    def __init__(self):
        print("A")
class B(A):
    def __init__(self):
        print("B")
        super().__init__()
class C(A):
    def __init__(self):
        print("C")
        super().__init__()
class D(B, C):
    def __init__(self):
        print("D")
        super().__init__()

D()
print([c.__name__ for c in D.mro()])
# my prediction:
`,
      hint: `The MRO is D, B, C, A, object, and each <code>super().__init__()</code> moves one step along it.`,
      solution: String.raw`class A:
    def __init__(self):
        print("A")
class B(A):
    def __init__(self):
        print("B")
        super().__init__()
class C(A):
    def __init__(self):
        print("C")
        super().__init__()
class D(B, C):
    def __init__(self):
        print("D")
        super().__init__()

D()
print([c.__name__ for c in D.mro()])
# Output: D, B, C, A on separate lines, then ['D', 'B', 'C', 'A', 'object']`
    },
    {
      title: "[Mixins] Add to_dict to unrelated classes",
      problem: `<p>Write a <code>ToDictMixin</code> with a method <code>to_dict()</code> returning a copy of the object's attributes (<code>vars(self)</code>). Use it in <code>User(name, role)</code> and <code>Product(title, price)</code> and print both dictionaries.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<code>return dict(vars(self))</code>. Put the mixin first: <code>class User(ToDictMixin):</code>.`,
      solution: String.raw`class ToDictMixin:
    def to_dict(self):
        return dict(vars(self))

class User(ToDictMixin):
    def __init__(self, name, role):
        self.name = name
        self.role = role

class Product(ToDictMixin):
    def __init__(self, title, price):
        self.title = title
        self.price = price

print(User("Asha", "admin").to_dict())
print(Product("Pen", 10).to_dict())`
    },
    {
      title: "[Polymorphism] Total area of mixed shapes",
      problem: `<p>Create <code>Circle(r)</code>, <code>Rectangle(w, h)</code> and <code>Triangle(base, height)</code>, each with an <code>area()</code> method (use 3.14 for pi). Put one of each in a list and print the total area using a loop that does not check the types.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Triangle area = 0.5 * base * height. Loop: <code>total += shape.area()</code>.`,
      solution: String.raw`class Circle:
    def __init__(self, r):
        self.r = r
    def area(self):
        return 3.14 * self.r ** 2

class Rectangle:
    def __init__(self, w, h):
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

class Triangle:
    def __init__(self, base, height):
        self.base, self.height = base, height
    def area(self):
        return 0.5 * self.base * self.height

shapes = [Circle(1), Rectangle(2, 3), Triangle(4, 5)]
total = 0
for s in shapes:
    total += s.area()
print(total)`
    },
    {
      title: "[Duck typing] Things that can speak",
      problem: `<p>Create classes <code>Dog</code> and <code>Robot</code>, each with a <code>speak()</code> method returning a different string, and a class <code>Table</code> with no such method. Write <code>make_speak(items)</code> that prints each item's speech, or <code>"&lt;ClassName&gt; cannot speak"</code> if it has no <code>speak</code> (use try/except AttributeError, not isinstance).</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<code>type(item).__name__</code> gives the class name. Catch <code>AttributeError</code> around <code>item.speak()</code>.`,
      solution: String.raw`class Dog:
    def speak(self):
        return "Woof"

class Robot:
    def speak(self):
        return "Beep boop"

class Table:
    pass

def make_speak(items):
    for item in items:
        try:
            print(item.speak())
        except AttributeError:
            print(type(item).__name__, "cannot speak")

make_speak([Dog(), Robot(), Table()])`
    },
    {
      title: "[Abstraction] Abstract shapes",
      problem: `<p>Using <code>abc</code>, create abstract class <code>Shape</code> with abstract method <code>area()</code>. Implement <code>Square</code> and <code>Triangle(base, height)</code>. Print areas for Square(4) and Triangle(6, 3), and show that <code>Shape()</code> raises TypeError.</p>`,
      starter: String.raw`from abc import ABC, abstractmethod
# write your code here
`,
      hint: `Inherit from <code>ABC</code> and use <code>@abstractmethod</code>. Wrap <code>Shape()</code> in try/except TypeError.`,
      solution: String.raw`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def __init__(self, s):
        self.s = s
    def area(self):
        return self.s ** 2

class Triangle(Shape):
    def __init__(self, base, height):
        self.base = base
        self.height = height
    def area(self):
        return 0.5 * self.base * self.height

print(Square(4).area())
print(Triangle(6, 3).area())
try:
    Shape()
except TypeError:
    print("Cannot instantiate abstract class")`
    },
    {
      title: "[__str__ and __repr__] Book",
      problem: `<p>Create <code>Book(title, author, pages)</code> with <code>__str__</code> returning <code>"Title by Author"</code> and <code>__repr__</code> returning something like <code>Book('Title', 'Author', 300)</code>. Print a book, a list containing it, and <code>repr</code> of it.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Use <code>!r</code> inside the f-string in <code>__repr__</code> to get quotes around strings.`,
      solution: String.raw`class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages

    def __str__(self):
        return f"{self.title} by {self.author}"

    def __repr__(self):
        return f"Book({self.title!r}, {self.author!r}, {self.pages!r})"

b = Book("Python 101", "Asha", 300)
print(b)
print([b])
print(repr(b))`
    },
    {
      title: "[Operator overloading] Money",
      problem: `<p>Create <code>Money(amount)</code> supporting <code>+</code> (returns a new Money), <code>==</code>, <code>&lt;</code> and a readable <code>__str__</code> like <code>Rs.150</code>. Test: <code>print(Money(100) + Money(50))</code>, equality and comparison.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Implement <code>__add__</code>, <code>__eq__</code>, <code>__lt__</code>, <code>__str__</code>.`,
      solution: String.raw`class Money:
    def __init__(self, amount):
        self.amount = amount
    def __add__(self, other):
        return Money(self.amount + other.amount)
    def __eq__(self, other):
        return self.amount == other.amount
    def __lt__(self, other):
        return self.amount < other.amount
    def __str__(self):
        return f"Rs.{self.amount}"

print(Money(100) + Money(50))
print(Money(5) == Money(5))
print(Money(3) < Money(9))`
    },
    {
      title: "[__eq__ and __hash__] Points in sets and as dictionary keys",
      problem: `<p>Create <code>Point(x, y)</code> so that two points with the same coordinates are equal AND the set <code>{Point(1,2), Point(1,2), Point(3,4)}</code> has length 2. Also use a Point as a dictionary key and look it up with an equal but different Point object.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Define <code>__eq__</code> comparing the tuple <code>(x, y)</code> and <code>__hash__</code> returning <code>hash((self.x, self.y))</code>.`,
      solution: String.raw`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)
    def __hash__(self):
        return hash((self.x, self.y))

print(len({Point(1, 2), Point(1, 2), Point(3, 4)}))
names = {Point(0, 0): "origin"}
print(names[Point(0, 0)])`
    },
    {
      title: "[Container dunders] A Playlist you can len, index, iterate and search",
      problem: `<p>Create <code>Playlist(*songs)</code> implementing <code>__len__</code>, <code>__getitem__</code>, <code>__iter__</code> and <code>__contains__</code>. Demonstrate <code>len</code>, indexing, a for loop, a slice and the <code>in</code> operator.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Keep the songs in a list; delegate each dunder to that list.`,
      solution: String.raw`class Playlist:
    def __init__(self, *songs):
        self._songs = list(songs)
    def __len__(self):
        return len(self._songs)
    def __getitem__(self, i):
        return self._songs[i]
    def __iter__(self):
        return iter(self._songs)
    def __contains__(self, song):
        return song in self._songs

p = Playlist("Intro", "Verse", "Outro")
print(len(p), p[0], p[-1], p[0:2])
for s in p:
    print(s)
print("Verse" in p, "Solo" in p)`
    },
    {
      title: "[__call__] Callable multiplier objects",
      problem: `<p>Create class <code>Multiplier(factor)</code> whose objects can be called like functions: <code>double = Multiplier(2); double(5)</code> returns 10. Use it with <code>map</code> on <code>[1, 2, 3]</code> with <code>Multiplier(3)</code>.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Define <code>__call__(self, x)</code> returning <code>x * self.factor</code>.`,
      solution: String.raw`class Multiplier:
    def __init__(self, factor):
        self.factor = factor
    def __call__(self, x):
        return x * self.factor

double = Multiplier(2)
print(double(5))
print(list(map(Multiplier(3), [1, 2, 3])))`
    },
    {
      title: "[Context manager] Transaction with commit and rollback",
      problem: `<p>Write class <code>Transaction</code> usable in a <code>with</code> statement. On entering print <code>begin</code>; on leaving print <code>commit</code> if no exception happened and <code>rollback</code> if there was one (let the exception propagate). Test one successful block and one block that raises ValueError, catching it outside.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `<code>__exit__(self, exc_type, exc, tb)</code>: <code>exc_type</code> is None when there was no exception. Return <code>False</code> to let the exception continue.`,
      solution: String.raw`class Transaction:
    def __enter__(self):
        print("begin")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("rollback" if exc_type else "commit")
        return False

with Transaction():
    print("work")

try:
    with Transaction():
        raise ValueError("fail")
except ValueError:
    print("error handled outside")`
    },
    {
      title: "[Composition] Library of books",
      problem: `<p>Create <code>Book(title)</code> and <code>Library</code> that holds a list of books (composition). Library has <code>add_book(book)</code>, <code>__len__</code>, and <code>list_titles()</code> returning titles. Add 3 books, print the length and titles.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Library's <code>__init__</code> creates <code>self.books = []</code>.`,
      solution: String.raw`class Book:
    def __init__(self, title):
        self.title = title

class Library:
    def __init__(self):
        self.books = []
    def add_book(self, book):
        self.books.append(book)
    def __len__(self):
        return len(self.books)
    def list_titles(self):
        return [b.title for b in self.books]

lib = Library()
for t in ["Python", "OOP", "Data"]:
    lib.add_book(Book(t))
print(len(lib))
print(lib.list_titles())`
    },
    {
      title: "[Find the bug] The shared shopping cart",
      problem: `<p>This code is supposed to give each customer their own cart, but the second customer sees the first customer's items. Run it, understand why, and fix the class so the output is <code>['milk']</code> then <code>[]</code>.</p>`,
      starter: String.raw`class Cart:
    items = []

    def add(self, item):
        self.items.append(item)

a = Cart()
b = Cart()
a.add("milk")
print(a.items)
print(b.items)
`,
      hint: `A list defined in the class body is one list shared by all objects. Create the list in <code>__init__</code> instead.`,
      solution: String.raw`class Cart:
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

a = Cart()
b = Cart()
a.add("milk")
print(a.items)
print(b.items)`
    },
    {
      title: "[Find the bug] Missing super().__init__()",
      problem: `<p>Running this code raises an <code>AttributeError</code>. Find the cause and fix <code>Dog</code> so it prints <code>Rex Labrador</code>.</p>`,
      starter: String.raw`class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        self.breed = breed

d = Dog("Rex", "Labrador")
print(d.name, d.breed)
`,
      hint: `Overriding <code>__init__</code> replaces the parent's one. Call <code>super().__init__(name)</code>.`,
      solution: String.raw`class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed

d = Dog("Rex", "Labrador")
print(d.name, d.breed)`
    },
    {
      title: "[Singleton pattern] One shared Logger",
      problem: `<p>Write a <code>Logger</code> class that is a singleton: calling <code>Logger()</code> any number of times returns the same object. It has a list <code>messages</code> and a method <code>log(msg)</code>. Create two references, log through each, and print whether they are the same object and the messages.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Override <code>__new__</code>: create the instance (and set <code>messages = []</code>) only when the class-level <code>_instance</code> is None. Do not put the list in <code>__init__</code> (it would reset every call).`,
      solution: String.raw`class Logger:
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance.messages = []
        return cls._instance

    def log(self, msg):
        self.messages.append(msg)

a = Logger()
b = Logger()
a.log("one")
b.log("two")
print(a is b, a.messages)`
    },
    {
      title: "[Data structures] Stack and Queue classes",
      problem: `<p>Implement <code>Stack</code> (<code>push</code>, <code>pop</code>, <code>peek</code>, <code>is_empty</code>, <code>__len__</code>) and <code>Queue</code> (<code>enqueue</code>, <code>dequeue</code>, <code>__len__</code>). Popping or dequeuing from an empty one must raise <code>IndexError</code> with a clear message. Push 1,2,3 on a stack and enqueue 1,2,3 on a queue, then remove one item from each and print what came out.</p>`,
      starter: String.raw`from collections import deque
# write your code here
`,
      hint: `Stack uses the end of a list; Queue uses <code>deque</code> with <code>append</code> and <code>popleft</code>. Check emptiness first and raise <code>IndexError("...")</code>.`,
      solution: String.raw`from collections import deque

class Stack:
    def __init__(self):
        self._items = []
    def push(self, x):
        self._items.append(x)
    def pop(self):
        if not self._items:
            raise IndexError("pop from empty stack")
        return self._items.pop()
    def peek(self):
        return self._items[-1]
    def is_empty(self):
        return not self._items
    def __len__(self):
        return len(self._items)

class Queue:
    def __init__(self):
        self._items = deque()
    def enqueue(self, x):
        self._items.append(x)
    def dequeue(self):
        if not self._items:
            raise IndexError("dequeue from empty queue")
        return self._items.popleft()
    def __len__(self):
        return len(self._items)

s, q = Stack(), Queue()
for n in (1, 2, 3):
    s.push(n)
    q.enqueue(n)
print(s.pop(), q.dequeue())
print(len(s), len(q), s.is_empty())
try:
    Stack().pop()
except IndexError as e:
    print("Error:", e)`
    },
    {
      title: "[Dataclass and __slots__] Inventory records",
      problem: `<p>Use <code>@dataclass</code> to create <code>Item(name, price, qty=1)</code> with a property <code>total</code> (price * qty). Create two items, print the first item, and print the total value of both. Then create a small class <code>Particle</code> with <code>__slots__ = ("x", "y")</code> and show that assigning <code>p.z = 1</code> raises AttributeError.</p>`,
      starter: String.raw`from dataclasses import dataclass
# write your code here
`,
      hint: `Fields with defaults go last. Catch <code>AttributeError</code> for the slots part.`,
      solution: String.raw`from dataclasses import dataclass

@dataclass
class Item:
    name: str
    price: float
    qty: int = 1

    @property
    def total(self):
        return self.price * self.qty

items = [Item("pen", 10, 5), Item("book", 250)]
print(items[0])
print(sum(i.total for i in items))

class Particle:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Particle(1, 2)
try:
    p.z = 1
except AttributeError:
    print("no attribute z allowed")`
    },
    {
      title: "[Mini project - parking/hotel] Hotel room booking",
      problem: `<p>Design a small hotel system using all four pillars. An abstract class <code>Room(number)</code> has abstract property <code>rate</code> and a concrete method <code>price(nights)</code>; subclasses <code>StandardRoom</code> (rate 100) and <code>SuiteRoom</code> (rate 300). The room keeps a private booked flag with <code>book()</code> (raises <code>RuntimeError</code> if already booked) and a read-only property <code>is_booked</code>. A <code>Hotel</code> holds rooms, has <code>book_room(number, nights)</code> returning the price, and <code>available_numbers()</code>. Book two rooms, try to double-book one, and print the results.</p>`,
      starter: String.raw`from abc import ABC, abstractmethod
# write your code here
`,
      hint: `Room: private <code>__booked</code>. Hotel: store rooms in a dict keyed by number. <code>book_room</code> finds the room, calls <code>room.book()</code>, returns <code>room.price(nights)</code>.`,
      solution: String.raw`from abc import ABC, abstractmethod

class Room(ABC):
    def __init__(self, number):
        self.number = number
        self.__booked = False

    @property
    @abstractmethod
    def rate(self):
        ...

    @property
    def is_booked(self):
        return self.__booked

    def book(self):
        if self.__booked:
            raise RuntimeError(f"Room {self.number} is already booked")
        self.__booked = True

    def price(self, nights):
        return self.rate * nights

class StandardRoom(Room):
    @property
    def rate(self):
        return 100

class SuiteRoom(Room):
    @property
    def rate(self):
        return 300

class Hotel:
    def __init__(self):
        self._rooms = {}

    def add_room(self, room):
        self._rooms[room.number] = room

    def book_room(self, number, nights):
        room = self._rooms[number]
        room.book()
        return room.price(nights)

    def available_numbers(self):
        return [n for n, r in self._rooms.items() if not r.is_booked]

hotel = Hotel()
hotel.add_room(StandardRoom(101))
hotel.add_room(StandardRoom(102))
hotel.add_room(SuiteRoom(201))
print(hotel.book_room(101, 2))
print(hotel.book_room(201, 3))
try:
    hotel.book_room(101, 1)
except RuntimeError as e:
    print("Error:", e)
print(hotel.available_numbers())`
    },
    {
      title: "[Mini project - inventory] Inventory system (challenge)",
      problem: `<p>Build an <code>Item(name, price, qty)</code> class with a computed property <code>total</code> (price*qty) and <code>__str__</code>. Build <code>Inventory</code> holding items, with <code>add(item)</code>, <code>total_value()</code> and a <code>@staticmethod</code> <code>format_money(x)</code> returning e.g. <code>$1,250.00</code>. Add 3 items and print each item and the formatted total.</p>`,
      starter: String.raw`# write your code here
`,
      hint: `Build the string as <code>"$" + format(x, ",.2f")</code>.`,
      solution: String.raw`class Item:
    def __init__(self, name, price, qty):
        self.name = name
        self.price = price
        self.qty = qty

    @property
    def total(self):
        return self.price * self.qty

    def __str__(self):
        return f"{self.name}: {self.qty} x {self.price} = {self.total}"

class Inventory:
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

    def total_value(self):
        return sum(i.total for i in self.items)

    @staticmethod
    def format_money(x):
        return "$" + format(x, ",.2f")

inv = Inventory()
inv.add(Item("Pen", 10, 50))
inv.add(Item("Book", 250, 3))
inv.add(Item("Bag", 0.5, 1))
for it in inv.items:
    print(it)
print(Inventory.format_money(inv.total_value()))`
    }
  ],
});
