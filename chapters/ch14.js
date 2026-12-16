registerChapter({
  id: 14,
  title: "Database Connectivity with Python",
  topics: [
    {
      title: "Databases and SQL basics",
      theory: `<p>A <strong>database</strong> stores organized data so programs can find and update it reliably. A relational database stores data in tables, with rows for records and columns for fields. A primary key identifies a row; a foreign key can refer to a row in another table. SQLite is an embedded relational database included with Python, while MySQL is a database server.</p><p><strong>SQL</strong> is the language used to define and work with relational data. Common statements include <code>CREATE TABLE</code>, <code>INSERT</code>, <code>SELECT</code>, <code>UPDATE</code>, and <code>DELETE</code>. Use <code>WHERE</code> to select rows, <code>ORDER BY</code> to sort them, and <code>GROUP BY</code> for aggregates. A query should be specific: omitting a condition from an update or delete may affect every row.</p><p>SQL clauses are evaluated conceptually in a useful order: choose rows with <code>FROM</code> and <code>JOIN</code>, filter rows with <code>WHERE</code>, group them, filter groups with <code>HAVING</code>, then select and order output. <code>LIKE</code> matches text patterns, <code>IN</code> checks membership, and <code>BETWEEN</code> includes both endpoints. Parameterize values supplied by a user, including values in <code>LIMIT</code> where the driver allows it.</p><table border="1" cellpadding="4"><tr><th>Clause</th><th>Purpose</th></tr><tr><td><code>WHERE</code></td><td>Filter source rows before grouping</td></tr><tr><td><code>GROUP BY</code></td><td>Build groups for aggregates</td></tr><tr><td><code>HAVING</code></td><td>Filter aggregate groups</td></tr><tr><td><code>ORDER BY</code></td><td>Sort final rows</td></tr></table><p>Use explicit column names rather than <code>SELECT *</code> in application code. Join conditions should name the related keys; an omitted condition can create a large Cartesian product. For an outer join, unmatched columns become <code>NULL</code>. SQL <code>NULL</code> is not compared with equals; use <code>IS NULL</code>.</p>`,
      examples: [
        { title: "Create a table and query it", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE pets (name TEXT, age INTEGER)")
connection.execute("INSERT INTO pets VALUES ('Milo', 3)")
rows = connection.execute("SELECT name, age FROM pets").fetchall()
print(rows)
connection.close()`, explanation: `The connection creates an in-memory database, then creates a table and inserts one row. The select returns a list of tuples, so the output is <code>[('Milo', 3)]</code>.` }
      ,
        { title: "Count rows with SQL", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE visits (page TEXT)")
connection.executemany("INSERT INTO visits VALUES (?)", [("home",), ("about",), ("home",)])
count = connection.execute("SELECT COUNT(*) FROM visits").fetchone()[0]
print(count)
connection.close()`, explanation: `SQL stores three visit records and calculates their count in the database. The result is <code>3</code>.` },
        { title: "Filter rows with LIKE and IN", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE products (name TEXT, category TEXT)")
connection.executemany("INSERT INTO products VALUES (?, ?)", [("blue pen", "stationery"), ("red pen", "stationery"), ("mug", "kitchen")])
rows = connection.execute("SELECT name FROM products WHERE name LIKE ? AND category IN (?, ?) ORDER BY name", ("%pen", "stationery", "office")).fetchall()
print(rows)
connection.close()`, explanation: "The query matches names ending in <code>pen</code> and categories in the supplied set, returning <code>[('blue pen',), ('red pen',)]</code>." }
      ]
    },
    {
      title: "Database connectivity and the DB-API",
      theory: `<p>Database connectivity means opening a connection, sending SQL, reading results, and closing resources. Python database drivers commonly follow the DB-API pattern: create a connection, create a cursor or execute a statement, fetch rows, commit changes, then close the connection. In SQLite, <code>connection.execute</code> is a convenient shortcut that returns a cursor. <code>fetchone</code> returns one row or <code>None</code>; <code>fetchall</code> returns remaining rows. Connections and cursors should not be left open unnecessarily.</p><p>Pyodide in this learning app includes <code>sqlite3</code>, so the runnable examples use an in-memory SQLite database. MySQL drivers require installing a package, configuring credentials, and reaching a MySQL server; those steps are unavailable in this browser. These examples are illustrative and cannot run here:<pre><code>import mysql.connector
connection = mysql.connector.connect(host="localhost", user="student", password="...", database="school")</code></pre><pre><code>import pymysql
connection = pymysql.connect(host="localhost", user="student", password="...", database="school")</code></pre>Both drivers use the same general DB-API workflow of connecting, creating a cursor, executing SQL, fetching results, committing changes, and closing resources. Placeholder styles can differ by driver. The runnable SQLite example below practices that workflow.</p><p>DB-API drivers share a broad workflow but can differ in placeholder styles, transaction defaults, return types, and connection options. For example, SQLite uses <code>?</code> placeholders, while some drivers use named or percent-style placeholders. Keep SQL values separate from SQL text and consult each driver’s documentation when porting a query. Use a cursor when you need explicit fetch methods, metadata, or a clear separation between execution and results.</p><p>For MySQL, an illustrative installed-package connection is <code>mysql.connector.connect(host="localhost", user="student", password="...", database="school")</code> from <code>mysql.connector</code>. PostgreSQL commonly uses <code>psycopg.connect("dbname=school user=student password=...")</code> from Psycopg. These require an installed driver and reachable database server, so they cannot run in this browser. The SQLite examples use the same connection, execute, fetch, commit, and close concepts against an in-memory database.</p>`,
      examples: [
        { title: "Use a cursor to read a row", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE cities (name TEXT, population INTEGER)")
connection.execute("INSERT INTO cities VALUES (?, ?)", ("Oslo", 709000))
cursor = connection.cursor()
cursor.execute("SELECT name, population FROM cities")
print(cursor.fetchone())
cursor.close()
connection.close()`, explanation: `The cursor executes a select and fetches one row. The parameter tuple is bound to the two placeholders. The output is <code>('Oslo', 709000)</code>.` }
      ,
        { title: "Iterate over query results", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE colors (name TEXT)")
connection.executemany("INSERT INTO colors VALUES (?)", [("amber",), ("indigo",)])
cursor = connection.execute("SELECT name FROM colors ORDER BY name")
for row in cursor:
    print(row[0])
connection.close()`, explanation: `The cursor can be iterated one row at a time instead of loading all rows into a list. The sorted output is <code>amber</code> followed by <code>indigo</code>.` },
        { title: "Fetch results in batches", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE readings (value INTEGER)")
connection.executemany("INSERT INTO readings VALUES (?)", [(1,), (2,), (3,), (4,)])
cursor = connection.execute("SELECT value FROM readings ORDER BY value")
print(cursor.fetchmany(2))
print(cursor.fetchone())
print(cursor.fetchall())
connection.close()`, explanation: "<code>fetchmany(2)</code> consumes the first two rows, <code>fetchone</code> takes the next, and <code>fetchall</code> returns what remains. The outputs are <code>[(1,), (2,)]</code>, <code>(3,)</code>, and <code>[(4,)]</code>." }
      ]
    },
    {
      title: "SQLite connections and CRUD operations",
      theory: `<p>The Python <code>sqlite3</code> module talks to SQLite directly. Connecting to <code>:memory:</code> creates a temporary database held in memory; it is ideal for examples and tests, and disappears when its connection closes. A file path instead keeps a database on disk.</p><p><strong>CRUD</strong> names the four basic data operations: Create (insert a row), Read (select rows), Update (change existing rows), and Delete (remove rows). SQL uses <code>INSERT</code> for creation, <code>SELECT</code> for reading, <code>UPDATE</code> for changes, and <code>DELETE</code> for removal. Check <code>cursor.rowcount</code> when you need to know how many rows an update or delete affected.</p><p>SQLite has convenient helpers in addition to the basic DB-API. <code>executemany</code> runs one parameterized statement for many parameter sets. <code>executescript</code> accepts a script containing multiple SQL statements, usually for fixed schema setup rather than untrusted input. A cursor can use <code>fetchone</code>, <code>fetchmany(size)</code>, or <code>fetchall</code>; iteration is often preferable for large results.</p><p>After an insert, <code>cursor.lastrowid</code> can report the generated row ID. <code>rowcount</code> can indicate affected rows for updates and deletes, but SELECT row counts are not universally meaningful across drivers. Check the driver behavior and do not assume all DB-API implementations match SQLite in every detail.</p>`,
      examples: [
        { title: "Perform CRUD", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, done INTEGER)")
connection.execute("INSERT INTO tasks (title, done) VALUES (?, ?)", ("Study", 0))
connection.commit()
print(connection.execute("SELECT title, done FROM tasks").fetchall())
connection.execute("UPDATE tasks SET done = ? WHERE title = ?", (1, "Study"))
connection.commit()
print(connection.execute("SELECT title, done FROM tasks").fetchall())
connection.execute("DELETE FROM tasks WHERE title = ?", ("Study",))
connection.commit()
print(connection.execute("SELECT * FROM tasks").fetchall())
connection.close()`, explanation: `The example inserts and reads a task, changes its done flag, then deletes it. The three outputs are <code>[('Study', 0)]</code>, <code>[('Study', 1)]</code>, and <code>[]</code>.` }
      ,
        { title: "Check the number of updated rows", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE jobs (name TEXT, status TEXT)")
connection.executemany("INSERT INTO jobs VALUES (?, ?)", [("report", "open"), ("backup", "open")])
cursor = connection.execute("UPDATE jobs SET status = ? WHERE name = ?", ("done", "report"))
print(cursor.rowcount)
print(connection.execute("SELECT name, status FROM jobs ORDER BY name").fetchall())
connection.close()`, explanation: `The update is limited to the matching job. It prints <code>1</code> for the affected-row count, then <code>[('backup', 'open'), ('report', 'done')]</code>.` },
        { title: "Get inserted row ID and update count", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE notes (id INTEGER PRIMARY KEY, text TEXT)")
cursor = connection.execute("INSERT INTO notes (text) VALUES (?)", ("draft",))
print(cursor.lastrowid)
updated = connection.execute("UPDATE notes SET text = ? WHERE id = ?", ("final", cursor.lastrowid))
print(updated.rowcount)
connection.close()`, explanation: "SQLite assigns the first row ID as <code>1</code>, and the matching update affects one row. The output is <code>1</code> then <code>1</code>." }
      ]
    },
    {
      title: "Parameterized queries and safe SQL",
      theory: `<p>Never build SQL by joining user-provided text into a query. An input containing SQL syntax could alter the meaning of the statement, a problem called <strong>SQL injection</strong>. Instead, use a parameterized query: put a <code>?</code> placeholder in SQLite SQL and pass values separately as a tuple or sequence. The driver treats those values as data and handles quoting correctly. Placeholder syntax differs among drivers, so check the driver documentation before moving code between databases.</p><p>Parameters are for values, not table or column names. If a query needs a dynamic identifier, select it from a fixed allowlist and construct that limited SQL structure deliberately.</p><p>Injection happens when untrusted text is concatenated into SQL and then interpreted as part of the command. A classic dangerous construction is <code>"SELECT * FROM users WHERE name = '" + name + "'"</code>; an input containing quotes and SQL operators can change the condition. Never run such a constructed query. Instead use placeholders and separately bound values. The driver escapes and transmits values as data.</p><p>Placeholders represent values only, not table names, column names, or sort direction. If a column must be selected dynamically, choose from a fixed allowlist and interpolate only that known identifier. Parameterization prevents injection through values, but does not replace authorization or validation of business rules.</p>`,
      examples: [
        { title: "Select safely using a parameter", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE users (name TEXT)")
connection.executemany("INSERT INTO users VALUES (?)", [("Ari",), ("Bea",)])
search_name = "Ari"
rows = connection.execute("SELECT name FROM users WHERE name = ?", (search_name,)).fetchall()
print(rows)
connection.close()`, explanation: `The question mark is a value placeholder, and the one-item tuple supplies the value. The matching row is returned as <code>[('Ari',)]</code>; the input is never interpreted as SQL syntax.` }
      ,
        { title: "Keep user input as data", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE users (name TEXT)")
connection.executemany("INSERT INTO users VALUES (?)", [("Ari",), ("Bea",)])
user_text = "Ari' OR 1=1 --"
unsafe_sql = "SELECT name FROM users WHERE name = '" + user_text + "'"
print("Unsafe query contains injected SQL:", "OR 1=1" in unsafe_sql)
safe_rows = connection.execute("SELECT name FROM users WHERE name = ?", (user_text,)).fetchall()
print(safe_rows)
connection.close()`, explanation: `The first line prints <code>Unsafe query contains injected SQL: True</code>; the constructed query is displayed but not executed. The parameterized query treats the same text as a literal name and prints <code>[]</code>.` },
        { title: "Keep a quote-containing name as data", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE people (name TEXT)")
connection.executemany("INSERT INTO people VALUES (?)", [("O'Brien",), ("Ari",)])
name = "O'Brien"
print(connection.execute("SELECT name FROM people WHERE name = ?", (name,)).fetchall())
connection.close()`, explanation: "The apostrophe remains part of the bound value rather than breaking SQL syntax. The selected row prints as <code>[(&quot;O'Brien&quot;,)]</code>." }
      ]
    },
    {
      title: "Queries, filtering, sorting, and aggregates",
      theory: `<p>SQL can filter with <code>WHERE</code>, order with <code>ORDER BY</code>, and limit results with <code>LIMIT</code>. <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, and <code>MAX</code> summarize data. SQL aggregation can reduce many rows to a compact answer without transferring all records into Python. A cursor can be iterated row by row for larger result sets instead of loading all rows at once with <code>fetchall</code>.</p><p>For relational reports, joins combine related tables using key columns. An inner join includes only matching pairs. A left join keeps every row from the left table and fills unmatched right-side columns with <code>NULL</code>. Aggregates such as <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, and <code>MAX</code> can be grouped by a category. <code>WHERE</code> filters rows before grouping; <code>HAVING</code> filters groups after aggregation.</p><p>Use explicit join predicates and qualify ambiguous columns with table names or aliases. Be aware that joining two one-to-many relationships can multiply rows and inflate sums; aggregate at the right level before joining when necessary. Use <code>LIMIT</code> for small previews, not as a substitute for deterministic ordering.</p>`,
      examples: [
        { title: "Filter and summarize records", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE scores (name TEXT, points INTEGER)")
connection.executemany("INSERT INTO scores VALUES (?, ?)", [("Ari", 82), ("Bea", 95), ("Cy", 76)])
rows = connection.execute("SELECT name, points FROM scores WHERE points >= ? ORDER BY points DESC", (80,)).fetchall()
average = connection.execute("SELECT AVG(points) FROM scores").fetchone()[0]
print(rows)
print(average)
connection.close()`, explanation: `The first query filters to scores at least 80 and orders highest first, giving <code>[('Bea', 95), ('Ari', 82)]</code>. The average query returns <code>84.33333333333333</code>.` }
      ,
        { title: "Group and summarize by category", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE sales (category TEXT, amount INTEGER)")
connection.executemany("INSERT INTO sales VALUES (?, ?)", [("books", 10), ("games", 20), ("books", 15)])
rows = connection.execute("SELECT category, SUM(amount) FROM sales GROUP BY category ORDER BY category").fetchall()
print(rows)
connection.close()`, explanation: `The query groups rows by category and calculates each category total. It prints <code>[('books', 25), ('games', 20)]</code>.` },
        { title: "Join two tables and count rows", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.executescript("CREATE TABLE teams (id INTEGER, name TEXT); CREATE TABLE players (team_id INTEGER, name TEXT);")
connection.executemany("INSERT INTO teams VALUES (?, ?)", [(1, "Owls"), (2, "Foxes")])
connection.executemany("INSERT INTO players VALUES (?, ?)", [(1, "Ari"), (1, "Bea"), (2, "Cy")])
rows = connection.execute("SELECT teams.name, COUNT(players.name) FROM teams LEFT JOIN players ON teams.id = players.team_id GROUP BY teams.id ORDER BY teams.name").fetchall()
print(rows)
connection.close()`, explanation: "The left join preserves each team and counts its matching players. It prints <code>[('Foxes', 1), ('Owls', 2)]</code>." }
      ]
    },
    {
      title: "Transactions, commit, and rollback",
      theory: `<p>A <strong>transaction</strong> groups related database operations so they can be treated as one unit. In SQLite, changes made in a transaction are not finalized until <code>commit()</code>. Calling <code>rollback()</code> cancels uncommitted changes. This is important when several updates must succeed together, such as transferring money between two accounts. If an operation fails, roll back so a partial change does not remain. SQLite's default connection mode starts transactions for data modifications; explicit transaction statements can also be used when their boundaries need to be clear.</p>`,
      diagrams: [
        { title: "A transaction either commits or rolls back", code: String.raw`flowchart TD
  A[Begin transaction] --> B[Perform related changes]
  B --> C{All operations succeeded?}
  C -->|Yes| D[Commit changes]
  C -->|No| E[Rollback changes]
  D --> F[Keep complete result]
  E --> G[Restore prior state]` }
      ],
      examples: [
        { title: "Commit success and rollback failure", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE inventory (item TEXT, quantity INTEGER)")
connection.execute("INSERT INTO inventory VALUES (?, ?)", ("notebook", 5))
connection.commit()
try:
    connection.execute("UPDATE inventory SET quantity = quantity - 2 WHERE item = ?", ("notebook",))
    raise ValueError("cancel this change")
except ValueError:
    connection.rollback()
print(connection.execute("SELECT quantity FROM inventory").fetchone())
connection.close()`, explanation: `The initial insert is committed. The later update is deliberately rolled back after the simulated error, so the remaining quantity is <code>(5,)</code>.` }
      ,
        { title: "Transfer between two accounts", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE accounts (name TEXT, balance INTEGER)")
connection.executemany("INSERT INTO accounts VALUES (?, ?)", [("Ari", 100), ("Bea", 40)])
try:
    connection.execute("UPDATE accounts SET balance = balance - ? WHERE name = ?", (25, "Ari"))
    connection.execute("UPDATE accounts SET balance = balance + ? WHERE name = ?", (25, "Bea"))
    connection.commit()
except Exception:
    connection.rollback()
    raise
print(connection.execute("SELECT name, balance FROM accounts ORDER BY name").fetchall())
connection.close()`, explanation: `Both sides of the transfer are committed together; if either statement fails, rollback cancels the uncommitted changes. The final balances are <code>[('Ari', 75), ('Bea', 65)]</code>.` },
        { title: "Commit a group of related changes", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE balances (name TEXT, amount INTEGER)")
with connection:
    connection.executemany("INSERT INTO balances VALUES (?, ?)", [("Ari", 15), ("Bo", 25)])
print(connection.execute("SELECT SUM(amount) FROM balances").fetchone()[0])
connection.close()`, explanation: "The connection context commits the successful inserts when it exits. The SQL sum is <code>40</code>." }
      ]
    },
    {
      title: "Managing connections with context managers",
      theory: `<p>Resource management matters because connections hold memory and other resources. A <code>with</code> block helps make cleanup predictable. SQLite connection context managers manage transactions: on normal exit they commit, and on an exception they roll back. However, the connection context manager does <strong>not</strong> close the connection when the block ends, so call <code>close()</code> explicitly or wrap it with <code>contextlib.closing</code>. A nested combination of <code>closing</code> and the connection context manager can both close the connection and commit or roll back its work.</p><p>For example, <code>with closing(sqlite3.connect(":memory:")) as connection:</code> closes the connection on exit, but does not itself provide commit behavior. For both, use <code>with closing(sqlite3.connect(":memory:")) as connection:</code> followed by <code>with connection:</code> around the transaction operations.</p><p>A transaction groups statements into a unit with atomicity: either its changes are committed together or they can be rolled back. Isolation describes how concurrent transactions observe one another; the exact guarantees and locking behavior depend on the database engine and configuration. SQLite serializes writes more strictly than many client-server systems, so its concurrency behavior should not be assumed identical to MySQL or PostgreSQL.</p><p>Keep transactions as short as practical, commit only after related statements succeed, and roll back in error handling. Do not mix unrelated work in one transaction. A successful <code>commit</code> makes changes durable according to the database’s guarantees; rollback cannot undo changes already committed.</p><p>There are two related but distinct concerns: transaction boundaries and connection lifetime. The SQLite connection context manager commits when its block exits normally and rolls back if an exception escapes, but it does not close the connection. <code>contextlib.closing</code> closes it, but does not itself define transactional behavior. Nest them when you want both.</p><p>When using <code>closing</code>, place the connection context inside the closing block. If an exception is caught inside the connection block, the manager sees a normal exit unless the error is re-raised; decide intentionally whether that transaction should commit. Close cursors and connections promptly, and use a connection pool for high-volume server applications rather than creating a new remote connection for every small query.</p>`,
      examples: [
        { title: "Close and transact safely", code: String.raw`import sqlite3
from contextlib import closing

with closing(sqlite3.connect(":memory:")) as connection:
    with connection:
        connection.execute("CREATE TABLE notes (text TEXT)")
        connection.execute("INSERT INTO notes VALUES (?)", ("Use context managers",))
    print(connection.execute("SELECT text FROM notes").fetchall())
print("connection closed")`, explanation: `The inner connection context commits the successful statements. The outer <code>closing</code> context closes the connection even if an error occurs. The query prints <code>[('Use context managers',)]</code>, followed by <code>connection closed</code>.` }
      ,
        { title: "An exception rolls back the block", code: String.raw`import sqlite3
from contextlib import closing

with closing(sqlite3.connect(":memory:")) as connection:
    connection.execute("CREATE TABLE events (name TEXT)")
    try:
        with connection:
            connection.execute("INSERT INTO events VALUES (?)", ("temporary",))
            raise ValueError("cancel this transaction")
    except ValueError:
        pass
    print(connection.execute("SELECT * FROM events").fetchall())
print("connection closed")`, explanation: `The SQLite connection context rolls back the insert when the block raises an exception. The query prints <code>[]</code>, and the outer <code>closing</code> context closes the connection and then prints <code>connection closed</code>.` },
        { title: "Use row_factory for named columns", code: String.raw`import sqlite3
from contextlib import closing

with closing(sqlite3.connect(":memory:")) as connection:
    connection.row_factory = sqlite3.Row
    with connection:
        connection.execute("CREATE TABLE books (title TEXT, pages INTEGER)")
        connection.execute("INSERT INTO books VALUES (?, ?)", ("Python", 240))
    row = connection.execute("SELECT title, pages FROM books").fetchone()
    print(row["title"], row["pages"])`, explanation: "The row factory makes selected columns addressable by name. The query prints <code>Python 240</code>; the outer closing manager closes the connection." }
      ]
    },

    {
      title: "SQL joins and reporting patterns",
      theory: "<p>A join combines related rows from two tables. An <strong>inner join</strong> returns only matching rows; a <strong>left join</strong> keeps all left-side rows and fills missing right-side values with <code>NULL</code>. A cross join combines every left row with every right row and can grow very quickly. Join on keys, not on unrelated text fields.</p><p>For summary reports, use <code>GROUP BY</code> to form categories and aggregate functions to summarize each. <code>HAVING</code> filters groups after aggregation, while <code>WHERE</code> filters individual rows before grouping. Use aliases to keep queries readable and qualify names when columns are ambiguous.</p><table border=\"1\" cellpadding=\"4\"><tr><th>Join</th><th>Rows returned</th></tr><tr><td>INNER</td><td>Matching pairs only</td></tr><tr><td>LEFT</td><td>All left rows, matching right rows when available</td></tr><tr><td>CROSS</td><td>Every combination of rows</td></tr></table><p>Watch for row multiplication when joining multiple one-to-many tables; it can inflate sums and counts. Count a non-null right-side key for left joins when you need the number of matches.</p>",
      examples: [
        { title: "Use HAVING after grouping", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE sales (category TEXT, amount INTEGER)")
connection.executemany("INSERT INTO sales VALUES (?, ?)", [("books", 10), ("books", 15), ("games", 8)])
rows = connection.execute("SELECT category, SUM(amount) FROM sales GROUP BY category HAVING SUM(amount) >= ? ORDER BY category", (20,)).fetchall()
print(rows)
connection.close()`, explanation: "Grouping calculates a sum per category, then <code>HAVING</code> keeps totals of at least 20. The result is <code>[('books', 25)]</code>." },
        { title: "Keep unmatched rows with a left join", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.executescript("CREATE TABLE teams (id INTEGER, name TEXT); CREATE TABLE players (team_id INTEGER, name TEXT);")
connection.executemany("INSERT INTO teams VALUES (?, ?)", [(1, "Owls"), (2, "Foxes")])
connection.execute("INSERT INTO players VALUES (?, ?)", (1, "Ari"))
rows = connection.execute("SELECT teams.name, players.name FROM teams LEFT JOIN players ON teams.id = players.team_id ORDER BY teams.name").fetchall()
print(rows)
connection.close()`, explanation: "A left join keeps both teams; the team without a player has a <code>None</code> value. Output: <code>[('Foxes', None), ('Owls', 'Ari')]</code>." }
      ]
    },
    {
      title: "Constraints, normalization, and indexes",
      theory: "<p>Constraints make the database reject invalid data instead of trusting every Python caller. Common constraints are <code>PRIMARY KEY</code> (row identity), <code>FOREIGN KEY</code> (reference to another table), <code>UNIQUE</code>, <code>NOT NULL</code>, and <code>DEFAULT</code>. SQLite foreign-key enforcement is commonly enabled per connection with <code>PRAGMA foreign_keys = ON</code>.</p><p>Normalization is the practice of organizing related facts to reduce duplication and update anomalies. Store one fact in one appropriate place and connect related records with keys. A separate customer table avoids repeating a customer's address on every order. Indexes speed up lookups and joins on selected columns but use storage and slow some writes; add them for measured query patterns rather than indexing every field.</p><table border=\"1\" cellpadding=\"4\"><tr><th>Feature</th><th>Benefit</th><th>Trade-off</th></tr><tr><td>Constraint</td><td>Protects data correctness</td><td>Invalid writes fail</td></tr><tr><td>Normalization</td><td>Reduces duplicate facts</td><td>Queries may need joins</td></tr><tr><td>Index</td><td>Faster matching and ordering</td><td>Extra storage and write cost</td></tr></table><p>Foreign keys must reference a suitable key. Constraints complement, but do not replace, validation in the user interface.</p>",
      examples: [
        { title: "Enforce unique and required fields", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE members (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, active INTEGER DEFAULT 1)")
connection.execute("INSERT INTO members (email) VALUES (?)", ("ari@example.test",))
print(connection.execute("SELECT email, active FROM members").fetchone())
try:
    connection.execute("INSERT INTO members (email) VALUES (?)", ("ari@example.test",))
except sqlite3.IntegrityError:
    print("duplicate rejected")
connection.close()`, explanation: "The fetched row is <code>('ari@example.test', 1)</code>, showing the default active value. Reusing the unique email raises an integrity error, caught to print <code>duplicate rejected</code>." },
        { title: "Use a foreign key constraint", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("PRAGMA foreign_keys = ON")
connection.executescript("CREATE TABLE departments (id INTEGER PRIMARY KEY); CREATE TABLE staff (department_id INTEGER REFERENCES departments(id));")
connection.execute("INSERT INTO departments VALUES (1)")
connection.execute("INSERT INTO staff VALUES (1)")
print(connection.execute("SELECT COUNT(*) FROM staff").fetchone()[0])
connection.close()`, explanation: "The department row exists, so the referenced staff row satisfies its foreign key. The count is <code>1</code>." }
      ]
    },
    {
      title: "SQLite result and batch helpers",
      theory: "<p>SQLite's <code>row_factory</code> controls how fetched rows are represented. The default is tuples; <code>sqlite3.Row</code> supports both numeric indexing and column-name access. Set it on a connection before creating cursors. Use <code>executemany</code> for repeated parameter sets, and <code>executescript</code> for trusted setup scripts containing several statements.</p><p>Fetching can be incremental: <code>fetchone</code> takes one row, <code>fetchmany(size)</code> takes a batch, and <code>fetchall</code> materializes all remaining rows. For large result sets, iterate over the cursor rather than holding all rows in memory. An insert cursor's <code>lastrowid</code> can expose SQLite's generated key; <code>rowcount</code> reports affected rows for many write statements. These details may vary in other DB-API drivers.</p><p>Use placeholders with all helpers that accept values; do not use <code>executescript</code> to splice user input into SQL.</p>",
      examples: [
        { title: "Insert many rows and fetch in batches", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.executescript("CREATE TABLE scores (name TEXT, value INTEGER);")
connection.executemany("INSERT INTO scores VALUES (?, ?)", [("Ari", 8), ("Bo", 9), ("Cy", 7)])
cursor = connection.execute("SELECT name, value FROM scores ORDER BY name")
print(cursor.fetchmany(2))
print(cursor.fetchone())
connection.close()`, explanation: "The first fetch returns two rows and the next fetch returns the remaining row: <code>[('Ari', 8), ('Bo', 9)]</code>, then <code>('Cy', 7)</code>." },
        { title: "Use named sqlite3.Row fields", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.row_factory = sqlite3.Row
connection.execute("CREATE TABLE settings (key TEXT, value TEXT)")
connection.execute("INSERT INTO settings VALUES (?, ?)", ("theme", "dark"))
row = connection.execute("SELECT key, value FROM settings").fetchone()
print(row["key"], row["value"])
connection.close()`, explanation: "The configured row factory lets the program read columns by name; the output is <code>theme dark</code>." }
      ]
    },
    {
      title: "MySQL, PostgreSQL, and ORM options",
      theory: "<p>SQLite is a lightweight embedded database, while MySQL and PostgreSQL are usually client-server systems. A Python driver opens their connections, but a server, credentials, network permissions, and installed packages are also required. This browser lesson cannot connect to those services, so connector code here is explanatory only.</p><pre><code>import mysql.connector\nconnection = mysql.connector.connect(host=\"localhost\", user=\"student\", password=\"...\", database=\"school\")\n</code></pre><pre><code>import psycopg\nconnection = psycopg.connect(\"dbname=school user=student password=...\")\n</code></pre><p>Both follow a DB-API-style workflow, but parameter placeholders and transaction behavior differ by driver. An ORM such as SQLAlchemy maps Python classes to tables and can construct queries, manage sessions, and express relationships. ORMs reduce repetitive SQL in many applications but do not remove the need to understand SQL, transactions, indexes, or injection-safe parameterization. For a small focused query, direct parameterized SQL may be simpler.</p><table border=\"1\" cellpadding=\"4\"><tr><th>Choice</th><th>Typical advantage</th><th>Consider</th></tr><tr><td>SQLite</td><td>No separate server, easy local tests</td><td>Concurrency and deployment limits</td></tr><tr><td>MySQL or PostgreSQL</td><td>Shared server and operational tools</td><td>Driver, credentials, migrations</td></tr><tr><td>ORM</td><td>Object mapping and reusable models</td><td>Learn generated SQL and session scope</td></tr></table><p>Keep secrets outside source code and configure production connections through secure configuration.</p>",
      examples: [
        { title: "Use the same parameterized pattern in SQLite", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE inventory (sku TEXT, quantity INTEGER)")
connection.execute("INSERT INTO inventory VALUES (?, ?)", ("PEN-1", 12))
row = connection.execute("SELECT quantity FROM inventory WHERE sku = ?", ("PEN-1",)).fetchone()
print(row[0])
connection.close()`, explanation: "This is the portable idea behind DB-API code: bind values separately and fetch a result. The inventory quantity is <code>12</code>." },
        { title: "Build a compact database-backed lookup", code: String.raw`import sqlite3

connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE catalog (sku TEXT PRIMARY KEY, label TEXT NOT NULL)")
connection.executemany("INSERT INTO catalog VALUES (?, ?)", [("A1", "Notebook"), ("B2", "Marker")])
for sku, label in connection.execute("SELECT sku, label FROM catalog ORDER BY sku"):
    print(sku, label)
connection.close()`, explanation: "The table has a primary key and required label. Iterating over the cursor prints <code>A1 Notebook</code> then <code>B2 Marker</code>." }
      ]
    },
  ],
  exercises: [
    { title: "[SQLite] Create an in-memory database", problem: `<p>Connect to an in-memory SQLite database, create a table named <code>books</code> with a text column named <code>title</code>, and print the table names from SQLite's schema.</p>`, starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create the table and print its name from sqlite_master
`, hint: `SQLite keeps table metadata in <code>sqlite_master</code>; select the name where type is table.`, solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE books (title TEXT)")
print(connection.execute("SELECT name FROM sqlite_master WHERE type = ?", ("table",)).fetchall())
connection.close()
` },
    { title: "[CRUD] Insert and read rows", problem: `<p>Create a table of book titles, insert <code>"Python Basics"</code> and <code>"Data Stories"</code>, then select and print the titles in alphabetical order.</p>`, starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create, insert, query, and print
`, hint: `Use <code>executemany</code> for several rows and sort with <code>ORDER BY title</code>.`, solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE books (title TEXT)")
connection.executemany("INSERT INTO books VALUES (?)", [("Python Basics",), ("Data Stories",)])
print(connection.execute("SELECT title FROM books ORDER BY title").fetchall())
connection.close()
` },
    { title: "[CRUD] Update one row", problem: `<p>Create a table with a product name and price, insert a mug costing 8, change its price to 10 using a parameterized update, and print the row.</p>`, starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create, insert, update with placeholders, then read
`, hint: `Use <code>UPDATE products SET price = ? WHERE name = ?</code> and pass values separately.`, solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE products (name TEXT, price INTEGER)")
connection.execute("INSERT INTO products VALUES (?, ?)", ("mug", 8))
connection.execute("UPDATE products SET price = ? WHERE name = ?", (10, "mug"))
print(connection.execute("SELECT name, price FROM products").fetchall())
connection.close()
` },
    { title: "[CRUD] Delete a matching row", problem: `<p>Create a table of tasks, add <code>"read"</code> and <code>"write"</code>, delete only <code>"read"</code>, and print the remaining tasks.</p>`, starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create, insert, delete one task, and query remaining tasks
`, hint: `Use <code>DELETE FROM tasks WHERE title = ?</code> with a one-item tuple.`, solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE tasks (title TEXT)")
connection.executemany("INSERT INTO tasks VALUES (?)", [("read",), ("write",)])
connection.execute("DELETE FROM tasks WHERE title = ?", ("read",))
print(connection.execute("SELECT title FROM tasks").fetchall())
connection.close()
` },
    { title: "[SQL safety] Search safely", problem: `<p>Create a table with two names, search for the value stored in <code>target</code> using a parameterized query, and print matching rows.</p>`, starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE people (name TEXT)")
connection.executemany("INSERT INTO people VALUES (?)", [("Ari",), ("Bea",)])
target = "Bea"
# Query using a placeholder
`, hint: `Pass <code>(target,)</code> as the second argument to <code>execute</code>; the comma makes a one-item tuple.`, solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE people (name TEXT)")
connection.executemany("INSERT INTO people VALUES (?)", [("Ari",), ("Bea",)])
target = "Bea"
rows = connection.execute("SELECT name FROM people WHERE name = ?", (target,)).fetchall()
print(rows)
connection.close()
` },
    { title: "[Queries] Filter and sort query results", problem: `<p>Create a table of names and ages, insert three people, then select those at least 18 years old ordered by age from youngest to oldest.</p>`, starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create and populate a people table, then filter and sort
`, hint: `Use a parameterized comparison in <code>WHERE</code> and <code>ORDER BY age</code>.`, solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE people (name TEXT, age INTEGER)")
connection.executemany("INSERT INTO people VALUES (?, ?)", [("Ari", 20), ("Bea", 16), ("Cy", 18)])
rows = connection.execute("SELECT name, age FROM people WHERE age >= ? ORDER BY age", (18,)).fetchall()
print(rows)
connection.close()
` },
    { title: "[Queries] Use an aggregate", problem: `<p>Insert the numbers 4, 8, and 12 into a table and use SQL to calculate and print their sum.</p>`, starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create table, insert values, and query SUM
`, hint: `Use <code>SELECT SUM(value) FROM measurements</code> and fetch the result row.`, solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE measurements (value INTEGER)")
connection.executemany("INSERT INTO measurements VALUES (?)", [(4,), (8,), (12,)])
print(connection.execute("SELECT SUM(value) FROM measurements").fetchone()[0])
connection.close()
` },
    { title: "[Transactions] Rollback an incomplete change", problem: `<p>Insert and commit a counter with value 10. Subtract four from it, roll back the uncommitted update, and print the value that remains.</p>`, starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create and commit the original value, then update and roll back
`, hint: `Commit the initial insert before the update so rollback restores that committed value.`, solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE counter (value INTEGER)")
connection.execute("INSERT INTO counter VALUES (?)", (10,))
connection.commit()
connection.execute("UPDATE counter SET value = value - 4")
connection.rollback()
print(connection.execute("SELECT value FROM counter").fetchone()[0])
connection.close()
` },
    { title: "[Connections] Manage transaction and connection lifetime", problem: `<p>Use <code>contextlib.closing</code> to guarantee an in-memory SQLite connection is closed, and use the connection as a context manager to create a table and insert one parameterized row. Query and print the row before leaving the closing block.</p>`, starter: String.raw`import sqlite3
from contextlib import closing

# Nest a transaction context inside a closing context
`, hint: `Use <code>with closing(connect(...)) as connection</code> outside <code>with connection</code>.`, solution: String.raw`import sqlite3
from contextlib import closing

with closing(sqlite3.connect(":memory:")) as connection:
    with connection:
        connection.execute("CREATE TABLE messages (text TEXT)")
        connection.execute("INSERT INTO messages VALUES (?)", ("saved",))
    print(connection.execute("SELECT text FROM messages").fetchall())
` },
    { title: "[SQL joins] Predict the left join rows", problem: "<p>Predict the output from this query. Why does one team have a <code>None</code> player?</p>", starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.executescript("CREATE TABLE teams (id INTEGER, name TEXT); CREATE TABLE players (team_id INTEGER, name TEXT);")
connection.executemany("INSERT INTO teams VALUES (?, ?)", [(1, "Owls"), (2, "Foxes")])
connection.execute("INSERT INTO players VALUES (?, ?)", (1, "Ari"))
print(connection.execute("SELECT teams.name, players.name FROM teams LEFT JOIN players ON teams.id = players.team_id ORDER BY teams.name").fetchall())
`, hint: "A left join preserves every left-side team; missing right-side columns become NULL, represented as None in Python.", solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.executescript("CREATE TABLE teams (id INTEGER, name TEXT); CREATE TABLE players (team_id INTEGER, name TEXT);")
connection.executemany("INSERT INTO teams VALUES (?, ?)", [(1, "Owls"), (2, "Foxes")])
connection.execute("INSERT INTO players VALUES (?, ?)", (1, "Ari"))
print(connection.execute("SELECT teams.name, players.name FROM teams LEFT JOIN players ON teams.id = players.team_id ORDER BY teams.name").fetchall())
` },
    { title: "[Constraints] Find the bug in the schema", problem: "<p>This schema permits duplicate emails even though an email should be unique, and it allows a missing email. Correct the table definition and show that a duplicate insert raises <code>IntegrityError</code>.</p>", starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE users (email TEXT)")
connection.executemany("INSERT INTO users VALUES (?)", [("ari@example.test",), ("ari@example.test",)])
print(connection.execute("SELECT COUNT(*) FROM users").fetchone()[0])
`, hint: "Add both <code>NOT NULL</code> and <code>UNIQUE</code>; handle the expected integrity error.", solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE users (email TEXT NOT NULL UNIQUE)")
connection.execute("INSERT INTO users VALUES (?)", ("ari@example.test",))
try:
    connection.execute("INSERT INTO users VALUES (?)", ("ari@example.test",))
except sqlite3.IntegrityError:
    print("duplicate rejected")
print(connection.execute("SELECT COUNT(*) FROM users").fetchone()[0])
connection.close()
` },
    { title: "[SQLite] Read named columns with row_factory", problem: "<p>Set <code>sqlite3.Row</code> as the row factory, insert a setting, then print its key and value by column name.</p>", starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Configure named rows and query a setting
`, hint: "Set <code>connection.row_factory = sqlite3.Row</code> before executing the select.", solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.row_factory = sqlite3.Row
connection.execute("CREATE TABLE settings (key TEXT, value TEXT)")
connection.execute("INSERT INTO settings VALUES (?, ?)", ("theme", "dark"))
row = connection.execute("SELECT key, value FROM settings").fetchone()
print(row["key"], row["value"])
connection.close()
` },
    { title: "[SQLite] Use lastrowid and rowcount", problem: "<p>Create a table with an integer primary key and a task title. Insert one task, save its generated ID, update the task title, and print the ID and number of rows changed.</p>", starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create table, insert a task, update it, and print useful cursor metadata
`, hint: "The insert cursor's <code>lastrowid</code> contains the new key; the update cursor's <code>rowcount</code> reports affected rows.", solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT)")
insert_cursor = connection.execute("INSERT INTO tasks (title) VALUES (?)", ("draft",))
task_id = insert_cursor.lastrowid
update_cursor = connection.execute("UPDATE tasks SET title = ? WHERE id = ?", ("review", task_id))
print(task_id, update_cursor.rowcount)
connection.close()
` },
    { title: "[Mini-project] Build a student grade database", problem: "<p>Create an in-memory student table with a primary key and a score constrained to 0 through 100. Insert three students using <code>executemany</code>, query students scoring at least 80 in descending score order, and print the honor-roll names and average score.</p>", starter: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
# Create constrained schema, insert records, select and summarize
`, hint: "Use a CHECK constraint, parameterized executemany, a filtered ordered query, and AVG for the database-side mean.", solution: String.raw`import sqlite3
connection = sqlite3.connect(":memory:")
connection.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, score INTEGER CHECK(score BETWEEN 0 AND 100))")
connection.executemany("INSERT INTO students (name, score) VALUES (?, ?)", [("Ari", 92), ("Bo", 76), ("Cy", 85)])
honor_roll = connection.execute("SELECT name, score FROM students WHERE score >= ? ORDER BY score DESC", (80,)).fetchall()
average = connection.execute("SELECT AVG(score) FROM students").fetchone()[0]
print(honor_roll)
print(average)
connection.close()
` },
  ]
});

