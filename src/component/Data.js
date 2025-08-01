const Data = [
  // --- Existing 25 Questions (shortened here for brevity) ---
  {
    question: "Which of the following is a JavaScript data type?",
    options: ["Number", "Boolean", "Float", "Character"],
    answer: "Boolean"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "constant"],
    answer: "const"
  },
  {
    question: "What is the result of '2' + 2 in JavaScript?",
    options: ["4", "'22'", "NaN", "Error"],
    answer: "'22'"
  },
  // ... continue your original 25 questions ...
  {
    question: "How do you declare a class in JavaScript?",
    options: ["class MyClass {}", "function class() {}", "define class MyClass {}", "new Class()"],
    answer: "class MyClass {}"
  },

  // --- New 75 Questions ---
  {
    question: "Which company developed JavaScript?",
    options: ["Netscape", "Google", "Microsoft", "Oracle"],
    answer: "Netscape"
  },
  {
    question: "What is the result of typeof undefined?",
    options: ["undefined", "null", "object", "number"],
    answer: "undefined"
  },
  {
    question: "Which method is used to join two or more arrays?",
    options: ["merge()", "concat()", "combine()", "append()"],
    answer: "concat()"
  },
  {
    question: "Which built-in method returns the calling string value converted to upper case?",
    options: ["toUpperCase()", "uppercase()", "changeCase('upper')", "toCaps()"],
    answer: "toUpperCase()"
  },
  {
    question: "Which operator is used to assign a value to a variable?",
    options: ["=", "==", "===", "!="],
    answer: "="
  },
  {
    question: "What is the correct syntax for referring to an external script?",
    options: ["<script src='app.js'>", "<script href='app.js'>", "<script ref='app.js'>", "<script name='app.js'>"],
    answer: "<script src='app.js'>"
  },
  {
    question: "Which symbol is used for template literals?",
    options: ["'", "\"", "`", "~"],
    answer: "`"
  },
  {
    question: "How do you write 'Hello' in an alert box?",
    options: ["alertBox('Hello');", "msg('Hello');", "alert('Hello');", "msgBox('Hello');"],
    answer: "alert('Hello');"
  },
  {
    question: "How do you create a new object in JavaScript?",
    options: ["let obj = new Object();", "let obj = Object();", "let obj = {};","All of the above"],
    answer: "All of the above"
  },
  {
    question: "What will `Boolean('false')` return?",
    options: ["false", "true", "undefined", "error"],
    answer: "true"
  },
  {
    question: "Which of the following is used to handle exceptions?",
    options: ["try...catch", "throw...catch", "catch...throw", "handle...error"],
    answer: "try...catch"
  },
  {
    question: "Which JavaScript method removes the first array element?",
    options: ["shift()", "pop()", "remove()", "splice()"],
    answer: "shift()"
  },
  {
    question: "Which method adds elements to the beginning of an array?",
    options: ["push()", "unshift()", "concat()", "prepend()"],
    answer: "unshift()"
  },
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Model", "Digital Output Mode", "None of the above"],
    answer: "Document Object Model"
  },
  {
    question: "How do you access an element with id 'demo'?",
    options: ["document.getElementByName('demo')", "document.getElement('demo')", "document.getElementById('demo')", "get.document('demo')"],
    answer: "document.getElementById('demo')"
  },
  {
    question: "Which keyword is used to check whether a property exists in an object?",
    options: ["in", "has", "contains", "exists"],
    answer: "in"
  },
  {
    question: "What is the default behavior of the sort() method in JavaScript?",
    options: ["Alphabetical", "Descending", "Numerical", "Random"],
    answer: "Alphabetical"
  },
  {
    question: "Which JavaScript loop guarantees at least one execution?",
    options: ["for", "while", "do...while", "none"],
    answer: "do...while"
  },
  {
    question: "Which of the following is not a primitive data type?",
    options: ["string", "number", "object", "boolean"],
    answer: "object"
  },
  {
    question: "What does the 'this' keyword refer to in a method?",
    options: ["The method", "The object", "Global context", "None"],
    answer: "The object"
  },
  {
    question: "What is a closure in JavaScript?",
    options: ["An object", "A function inside another function", "A loop", "None of the above"],
    answer: "A function inside another function"
  },
  {
    question: "Which statement is used to stop a loop?",
    options: ["break", "stop", "exit", "halt"],
    answer: "break"
  },
  {
    question: "What will be the output of: typeof null?",
    options: ["null", "object", "undefined", "boolean"],
    answer: "object"
  },
  {
    question: "Which method is used to convert an array to a string?",
    options: ["toString()", "join()", "convert()", "split()"],
    answer: "toString()"
  },
  {
    question: "How do you create a comment in JavaScript?",
    options: ["// comment", "# comment", "<!-- comment -->", "/* comment */"],
    answer: "// comment"
  },
  {
    question: "Which built-in object is used to perform mathematical tasks?",
    options: ["Calc", "Math", "Number", "Count"],
    answer: "Math"
  },
  {
    question: "What does setTimeout() do?",
    options: ["Repeats a function", "Delays execution", "Executes immediately", "Stops function"],
    answer: "Delays execution"
  },
  {
    question: "What will `parseInt('101', 2)` return?",
    options: ["101", "5", "4", "2"],
    answer: "5"
  },
  {
    question: "Which keyword is used to export a module?",
    options: ["export", "module", "require", "include"],
    answer: "export"
  },
  {
    question: "Which is NOT a JavaScript framework?",
    options: ["React", "Angular", "Vue", "Laravel"],
    answer: "Laravel"
  },

  // ➕ Add remaining questions in the same pattern...
];
export default Data;
