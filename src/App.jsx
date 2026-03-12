import { useMemo, useState } from 'react';

const sections = [
  {
    id: 'java-intro',
    title: '1) Java Introduction, Setup, and First Program',
    overview:
      'This section helps you understand what Java is, why it is platform independent, and how to run your first Java program using JDK tools.',
    detailedTopics: [
      {
        name: 'JDK, JRE, JVM (Core Runtime Stack)',
        explanation:
          'Java source code (.java) is compiled by javac into bytecode (.class). JVM executes bytecode. JRE provides JVM plus runtime libraries. JDK includes JRE and developer tools like javac, jar, and javadoc.',
        example: `// compile and run from terminal
javac Hello.java
java Hello`
      },
      {
        name: 'Class Structure and main Method',
        explanation:
          'Every Java application starts from main. The JVM looks for public static void main(String[] args). A class is the blueprint where methods and fields are defined.',
        example: `public class Hello {
  public static void main(String[] args) {
    System.out.println("Hello Java Learner!");
  }
}`
      },
      {
        name: 'Why Java Is Platform Independent',
        explanation:
          'Java follows “Write Once, Run Anywhere.” The same bytecode runs on any OS that has a compatible JVM. This makes Java ideal for enterprise, backend, Android, and distributed systems.',
        example: `// same .class runs on Windows/Linux/macOS (with JVM installed)
System.out.println("Bytecode is platform neutral");`
      }
    ],
    quiz: {
      question: 'Which component is responsible for executing Java bytecode?',
      options: ['JDK', 'JVM', 'javac source file', 'IDE'],
      answer: 1,
      explanation: 'JVM executes bytecode and provides runtime behavior for Java programs.'
    }
  },
  {
    id: 'syntax-types',
    title: '2) Java Syntax, Variables, Data Types, and Operators',
    overview:
      'Learn how Java stores data, how expressions are evaluated, and how to choose correct data types for memory and precision.',
    detailedTopics: [
      {
        name: 'Primitive vs Reference Types',
        explanation:
          'Primitive types (int, long, float, double, char, boolean, byte, short) store values directly. Reference types (String, arrays, objects) store memory addresses to objects.',
        example: `int age = 21;            // primitive
String name = "Neha";   // reference
int[] scores = {90, 80}; // reference`
      },
      {
        name: 'Type Conversion (Widening and Narrowing)',
        explanation:
          'Widening conversion happens automatically (int -> long). Narrowing conversion needs explicit cast (double -> int), and may lose data.',
        example: `int x = 10;
long y = x;      // widening
double d = 12.9;
int n = (int) d; // narrowing => 12`
      },
      {
        name: 'Operators and Expression Evaluation',
        explanation:
          'Java supports arithmetic, relational, logical, assignment, unary, and ternary operators. Understanding precedence and associativity helps avoid logic bugs.',
        example: `int a = 5, b = 2;
System.out.println(a / b);      // 2 (integer division)
System.out.println(a > b && b > 0); // true`
      }
    ],
    quiz: {
      question: 'What is the output of: int a = 5; int b = 2; System.out.println(a / b);',
      options: ['2.5', '2', '3', 'Compilation Error'],
      answer: 1,
      explanation: 'Both operands are integers, so Java performs integer division.'
    }
  },
  {
    id: 'control-flow',
    title: '3) Conditional Statements and Loops',
    overview:
      'Control flow allows your program to make decisions and repeat tasks efficiently.',
    detailedTopics: [
      {
        name: 'if-else and switch',
        explanation:
          'Use if-else for range or boolean conditions. Use switch when you have multiple fixed choices (like menu options or status codes).',
        example: `int day = 2;
switch (day) {
  case 1 -> System.out.println("Mon");
  case 2 -> System.out.println("Tue");
  default -> System.out.println("Other");
}`
      },
      {
        name: 'for, while, do-while loops',
        explanation:
          'for is best when iteration count is known. while is used for condition-based repetition. do-while executes at least once before checking condition.',
        example: `int i = 1;
do {
  System.out.print(i + " ");
  i++;
} while (i <= 3); // prints 1 2 3`
      },
      {
        name: 'break and continue',
        explanation:
          'break exits the current loop/switch immediately. continue skips current iteration and moves to the next iteration.',
        example: `for (int i = 1; i <= 5; i++) {
  if (i == 3) continue;
  if (i == 5) break;
  System.out.println(i); // 1,2,4
}`
      }
    ],
    quiz: {
      question: 'Which loop is guaranteed to execute at least once?',
      options: ['for', 'while', 'do-while', 'enhanced for'],
      answer: 2,
      explanation: 'do-while checks the condition after running the loop body once.'
    }
  },
  {
    id: 'oop',
    title: '4) Object-Oriented Programming (OOP) in Detail',
    overview:
      'Java is strongly object-oriented. OOP helps build reusable, maintainable, and extensible software.',
    detailedTopics: [
      {
        name: 'Classes, Objects, Constructors',
        explanation:
          'A class defines properties and behavior. An object is an instance of a class. Constructors initialize object state and can be overloaded.',
        example: `class Student {
  String name;
  Student(String name) {
    this.name = name;
  }
}`
      },
      {
        name: 'Encapsulation, Inheritance, Polymorphism, Abstraction',
        explanation:
          'Encapsulation protects data using private fields. Inheritance promotes reuse using extends. Polymorphism allows parent reference to child object. Abstraction hides implementation details using abstract classes/interfaces.',
        example: `class Animal { void sound() { System.out.println("..."); } }
class Dog extends Animal {
  @Override void sound() { System.out.println("Bark"); }
}`
      },
      {
        name: 'Interface vs Abstract Class',
        explanation:
          'Interface defines a contract (what to do). Abstract class can define both contract and shared behavior (what + partial how). Java supports multiple interfaces but single class inheritance.',
        example: `interface Payment { void pay(double amount); }
class UpiPayment implements Payment {
  public void pay(double amount) { System.out.println("Paid " + amount); }
}`
      }
    ],
    quiz: {
      question: 'Which OOP concept allows same method to behave differently for different objects?',
      options: ['Encapsulation', 'Abstraction', 'Polymorphism', 'Composition'],
      answer: 2,
      explanation: 'Polymorphism enables runtime method overriding behavior.'
    }
  },
  {
    id: 'collections',
    title: '5) Collections Framework and Generics',
    overview:
      'Collections simplify data storage, retrieval, and processing while generics provide compile-time type safety.',
    detailedTopics: [
      {
        name: 'List, Set, Map Fundamentals',
        explanation:
          'List keeps insertion order and allows duplicates. Set stores unique elements. Map stores key-value pairs (keys are unique).',
        example: `List<String> list = new ArrayList<>();
Set<Integer> set = new HashSet<>();
Map<Integer, String> map = new HashMap<>();`
      },
      {
        name: 'Common Implementations',
        explanation:
          'ArrayList is dynamic array; LinkedList is node-based. HashSet/HashMap offer fast average O(1) operations. TreeSet/TreeMap keep sorted order with O(log n) operations.',
        example: `Map<String, Integer> marks = new TreeMap<>();
marks.put("Aman", 92);
marks.put("Bhavna", 88);
System.out.println(marks); // sorted by key`
      },
      {
        name: 'Generics for Type Safety',
        explanation:
          'Generics prevent ClassCastException by enforcing type checks at compile time and improve code readability and reuse.',
        example: `List<String> names = new ArrayList<>();
names.add("Ravi");
// names.add(10); // compile-time error`
      }
    ],
    quiz: {
      question: 'Which collection does not allow duplicate elements?',
      options: ['List', 'Set', 'Queue', 'ArrayDeque'],
      answer: 1,
      explanation: 'Set collections enforce uniqueness.'
    }
  },
  {
    id: 'exceptions-io',
    title: '6) Exception Handling and File I/O',
    overview:
      'Robust applications handle unexpected errors gracefully and read/write files safely.',
    detailedTopics: [
      {
        name: 'Checked vs Unchecked Exceptions',
        explanation:
          'Checked exceptions (e.g., IOException) must be handled or declared. Unchecked exceptions (e.g., NullPointerException) occur at runtime and are not mandatory to catch.',
        example: `try {
  int result = 10 / 0;
} catch (ArithmeticException ex) {
  System.out.println("Invalid arithmetic: " + ex.getMessage());
}`
      },
      {
        name: 'try-catch-finally and throw/throws',
        explanation:
          'Use try-catch to handle exceptions, finally for cleanup logic, throw to raise custom exception, and throws to declare exception propagation.',
        example: `static void validateAge(int age) {
  if (age < 18) {
    throw new IllegalArgumentException("Age must be 18+");
  }
}`
      },
      {
        name: 'Reading and Writing Files',
        explanation:
          'Use java.nio.file.Files for concise I/O operations. Prefer try-with-resources to automatically close streams/readers.',
        example: `Path path = Path.of("note.txt");
Files.writeString(path, "Java I/O example");
String content = Files.readString(path);
System.out.println(content);`
      }
    ],
    quiz: {
      question: 'Which block always executes whether exception occurs or not?',
      options: ['catch', 'finally', 'throw', 'throws'],
      answer: 1,
      explanation: 'finally runs in normal and exceptional flow (except abrupt JVM termination).' 
    }
  },
  {
    id: 'advanced',
    title: '7) Multithreading, Streams, and Modern Java Features',
    overview:
      'These topics are essential for writing scalable and clean Java code in modern applications.',
    detailedTopics: [
      {
        name: 'Threads and Runnable',
        explanation:
          'A thread is a lightweight process for parallel execution. Use Runnable to define task logic and Thread to run it concurrently.',
        example: `Runnable task = () -> System.out.println("Running in: " + Thread.currentThread().getName());
new Thread(task).start();`
      },
      {
        name: 'Java Streams API',
        explanation:
          'Streams provide declarative data processing: filter, map, reduce, collect. They improve readability and reduce boilerplate loops.',
        example: `List<Integer> nums = List.of(1, 2, 3, 4, 5);
int sumEven = nums.stream()
  .filter(n -> n % 2 == 0)
  .mapToInt(Integer::intValue)
  .sum();`
      },
      {
        name: 'Optional and Lambda Expressions',
        explanation:
          'Lambdas represent anonymous functions. Optional helps avoid NullPointerException by making missing values explicit and manageable.',
        example: `Optional<String> city = Optional.ofNullable(null);
System.out.println(city.orElse("Unknown City"));`
      }
    ],
    quiz: {
      question: 'Which API is primarily used for functional-style operations on collections?',
      options: ['JDBC API', 'Servlet API', 'Streams API', 'Reflection API'],
      answer: 2,
      explanation: 'Streams API supports functional transformations such as filter/map/reduce.'
    }
  }
];

const interviewBank = {
  theory: [
    {
      q: 'Difference between == and .equals() in Java?',
      a: '== compares references for objects (and values for primitives), while .equals() compares logical/content equality when overridden (e.g., String, Integer).'
    },
    {
      q: 'What is immutability? Why is String immutable?',
      a: 'Immutable objects cannot be changed after creation. String is immutable for security, thread safety, and string pool optimization.'
    },
    {
      q: 'What are fail-fast and fail-safe iterators?',
      a: 'Fail-fast iterators throw ConcurrentModificationException on structural modification during iteration. Fail-safe iterators iterate over a cloned snapshot.'
    }
  ],
  coding: [
    {
      q: 'Find frequency of each character in a string.',
      a: `Map<Character, Integer> freq = new HashMap<>();
for (char ch : text.toCharArray()) {
  freq.put(ch, freq.getOrDefault(ch, 0) + 1);
}`
    },
    {
      q: 'Check if a string is palindrome (ignore case).',
      a: `String normalized = input.toLowerCase();
String reversed = new StringBuilder(normalized).reverse().toString();
boolean isPalindrome = normalized.equals(reversed);`
    },
    {
      q: 'Sort a list of custom objects by field using Comparator.',
      a: `students.sort(Comparator.comparing(Student::getMarks).reversed());`
    }
  ],
  dsa: [
    {
      q: 'When should you use HashMap vs TreeMap?',
      a: 'Use HashMap for fast average O(1) operations without ordering. Use TreeMap when sorted key order is required (O(log n)).'
    },
    {
      q: 'Explain BFS and DFS briefly.',
      a: 'BFS explores level by level using a queue; DFS explores depth-first using recursion/stack. BFS is often used for shortest path in unweighted graphs.'
    },
    {
      q: 'How does dynamic programming optimize recursion?',
      a: 'By storing subproblem results (memoization/tabulation), DP avoids repeated computations and improves time complexity.'
    }
  ]
};

function QuizCard({ sectionId, quiz, onAnswered, result }) {
  const [selected, setSelected] = useState(null);
  const isSubmitted = result !== null;

  const submitAnswer = () => {
    if (selected === null) return;
    onAnswered(sectionId, selected === quiz.answer);
  };

  return (
    <div className="quiz-card">
      <h4>MCQ Quiz</h4>
      <p>{quiz.question}</p>
      <div className="option-grid">
        {quiz.options.map((option, index) => (
          <label key={option} className={`option ${selected === index ? 'selected' : ''}`}>
            <input
              type="radio"
              name={`${sectionId}-quiz`}
              checked={selected === index}
              onChange={() => setSelected(index)}
              disabled={isSubmitted}
            />
            {option}
          </label>
        ))}
      </div>
      <button type="button" className="btn" onClick={submitAnswer} disabled={isSubmitted || selected === null}>
        Submit Answer
      </button>
      {isSubmitted && (
        <p className={`feedback ${result ? 'correct' : 'wrong'}`}>
          {result ? 'Correct! ' : 'Incorrect. '}
          {quiz.explanation}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [quizResults, setQuizResults] = useState({});

  const answeredCount = useMemo(() => Object.keys(quizResults).length, [quizResults]);
  const score = useMemo(() => Object.values(quizResults).filter(Boolean).length, [quizResults]);

  const handleAnswered = (sectionId, isCorrect) => {
    setQuizResults((prev) => ({ ...prev, [sectionId]: isCorrect }));
  };

  return (
    <div className="page">
      <header className="hero">
        <p className="tag">ReactJS Java Learning Website</p>
        <h1>Complete Java Learning Tutorial</h1>
        <p>
          Learn Java from basics to advanced concepts with detailed topic-by-topic explanation,
          practical examples, section quizzes, and interview preparation.
        </p>
      </header>

      <main className="container">
        <section>
          <h2>Detailed Java Tutorial Topics</h2>
          <p>
            Each module includes concept explanation, examples, and one MCQ to test understanding.
          </p>

          {sections.map((section) => (
            <article className="card" key={section.id}>
              <h3>{section.title}</h3>
              <p>{section.overview}</p>

              <div className="topic-grid">
                {section.detailedTopics.map((topic) => (
                  <div className="topic-item" key={topic.name}>
                    <h4>{topic.name}</h4>
                    <p>{topic.explanation}</p>
                    <pre>
                      <code>{topic.example}</code>
                    </pre>
                  </div>
                ))}
              </div>

              <QuizCard
                sectionId={section.id}
                quiz={section.quiz}
                onAnswered={handleAnswered}
                result={quizResults[section.id] ?? null}
              />
            </article>
          ))}
        </section>

        <section className="card score-card">
          <h2>Quiz Progress Dashboard</h2>
          <p>
            Attempted quizzes: <strong>{answeredCount}</strong> / <strong>{sections.length}</strong>
          </p>
          <p>
            Correct answers: <strong>{score}</strong>
          </p>
        </section>

        <section>
          <h2>Java Interview Questions and Answers</h2>
          <p>Theory, coding, and DSA interview preparation in one place.</p>

          <div className="qa-grid">
            <article className="card">
              <h3>Theory</h3>
              {interviewBank.theory.map((item) => (
                <div className="qa-item" key={item.q}>
                  <h4>{item.q}</h4>
                  <p>{item.a}</p>
                </div>
              ))}
            </article>

            <article className="card">
              <h3>Coding</h3>
              {interviewBank.coding.map((item) => (
                <div className="qa-item" key={item.q}>
                  <h4>{item.q}</h4>
                  <pre>
                    <code>{item.a}</code>
                  </pre>
                </div>
              ))}
            </article>

            <article className="card">
              <h3>DSA</h3>
              {interviewBank.dsa.map((item) => (
                <div className="qa-item" key={item.q}>
                  <h4>{item.q}</h4>
                  <p>{item.a}</p>
                </div>
              ))}
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
