export const INTERVIEW_DATA = {
javascript: {
  "beginner": [
    {
      "id": "beginner-01",
      "question": "What is JavaScript, and how is it different from Java?",
      "answer": "JavaScript is a high-level, interpreted programming language primarily used to create dynamic and interactive content on web pages. It's the scripting language for the web. 🌐\n\n**Key Differences from Java:**\n* **Execution:** JavaScript is **interpreted** by the browser, while Java is **compiled** into bytecode and run on the Java Virtual Machine (JVM).\n* **Typing:** JavaScript is **dynamically typed** (variable types are checked at runtime), whereas Java is **statically typed** (types are checked at compile time).\n* **Concurrency:** JavaScript is single-threaded and uses an event loop for non-blocking, asynchronous operations. Java is multi-threaded.\n* **Paradigm:** JavaScript is a multi-paradigm language that heavily uses prototype-based inheritance, while Java is primarily a class-based object-oriented language.\n* **Name:** The similar name is purely a marketing decision from the 90s; they are fundamentally different languages.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "beginner-02",
      "question": "Explain var, let, and const.",
      "answer": "These are keywords used to declare variables.\n\n* `var`: The oldest declaration keyword. It is **function-scoped**, meaning it's only confined to the function it was declared in, not to blocks like `if` statements or `for` loops. Variables declared with `var` are also hoisted.\n* `let`: Introduced in ES6, `let` is **block-scoped**. It's limited to the block (`{...}`) where it's defined. It's not initialized until its definition is evaluated (this is called the \"temporal dead zone\").\n* `const`: Also block-scoped like `let`. The key difference is that a `const` variable **cannot be reassigned** after it's declared. However, if the variable is an object or array, its contents (properties or elements) can still be modified.",
      "code_example": "// var example\nfunction run() {\n  var x = 1;\n  if (true) {\n    var x = 2; // same variable!\n    console.log(x); // 2\n  }\n  console.log(x); // 2\n}\n\n// let example\nfunction run() {\n  let x = 1;\n  if (true) {\n    let x = 2; // different variable\n    console.log(x); // 2\n  }\n  console.log(x); // 1\n}\n\n// const example\nconst PI = 3.14;\n// PI = 3.14159; // TypeError: Assignment to constant variable.\n\nconst person = { name: \"Alex\" };\nperson.name = \"Bob\"; // This is allowed!\nconsole.log(person.name); // Bob",
      "image_query": null
    },
    {
      "id": "beginner-03",
      "question": "What is null vs. undefined in JavaScript?",
      "answer": "* `undefined`: This means a variable has been **declared but has not yet been assigned a value**. It's the default value for uninitialized variables, function arguments that weren't provided, and properties that don't exist on an object.\n* `null`: This is an **intentional assignment of \"no value\"**. You, the programmer, explicitly assign `null` to a variable to signify that it has no value or is empty.\n\nInterestingly, `typeof undefined` is `'undefined'`, while `typeof null` is `'object'`, which is a long-standing bug in JavaScript.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "beginner-04",
      "question": "Explain the difference between == and ===.",
      "answer": "* `==` (**Loose Equality**): This operator compares two values for equality **after** performing type coercion, which means it converts the values to a common type before comparing them.\n* `===` (**Strict Equality**): This operator compares two values for equality **without** performing any type conversion. It checks if both the value and the type are the same.\n\n**Best practice is to always use `===`** to avoid unexpected bugs from type coercion. 👍",
      "code_example": "1 == '1';   // true (string '1' is coerced to number 1)\n1 === '1';  // false (number is not the same type as string)\n\n0 == false;   // true (boolean false is coerced to number 0)\n0 === false;  // false (number is not the same type as boolean)",
      "image_query": null
    },
    {
      "id": "beginner-05",
      "question": "How do you check the type of a variable in JavaScript?",
      "answer": "You use the `typeof` operator. It returns a string indicating the type of the unevaluated operand.",
      "code_example": "typeof 42;           // \"number\"\ntypeof \"hello\";      // \"string\"\ntypeof true;         // \"boolean\"\ntypeof undefined;    // \"undefined\"\ntypeof { a: 1 };     // \"object\"\ntypeof [1, 2, 3];    // \"object\" (use Array.isArray() for arrays)\ntypeof null;         // \"object\" (the infamous bug)\ntypeof function() {}; // \"function\"",
      "image_query": null
    },
    {
      "id": "beginner-06",
      "question": "What are template literals?",
      "answer": "Template literals are a way to create strings using backticks (`` ` ``) instead of single or double quotes. They offer two main advantages:\n1.  **String Interpolation**: You can easily embed expressions inside the string using `${expression}`.\n2.  **Multi-line Strings**: You can create strings that span multiple lines without needing to use `\\n`.",
      "code_example": "const name = \"World\";\nconst greeting = `Hello, ${name}!\nThis is a multi-line string.`;\n\nconsole.log(greeting);\n// Output:\n// Hello, World!\n// This is a multi-line string.",
      "image_query": null
    },
    {
      "id": "beginner-07",
      "question": "Explain NaN and how to check for it.",
      "answer": "`NaN` stands for **\"Not-a-Number\"**. It's a special numeric value that represents the result of an undefined or unrepresentable mathematical operation, like dividing by zero (`0/0`) or parsing a non-numeric string (`parseInt(\"hello\")`).\n\nA tricky part of `NaN` is that it doesn't equal anything, not even itself (`NaN === NaN` is `false`).\n\nTo check for `NaN`, you should use the built-in `Number.isNaN()` function.",
      "code_example": "console.log(NaN === NaN); // false\n\nconsole.log(Number.isNaN(NaN)); // true\nconsole.log(Number.isNaN(123)); // false",
      "image_query": null
    },
    {
      "id": "beginner-08",
      "question": "What is the difference between map() and forEach()?",
      "answer": "Both are array methods that iterate over each element of an array. The key difference is what they return.\n\n* `forEach()`: Executes a function once for each array element. It **does not return anything** (it returns `undefined`). It's used when you want to perform an action with each element (a \"side effect\"), like logging it to the console.\n* `map()`: Executes a function once for each array element and **returns a new array** containing the results of calling the function on every element. It's used for transforming data.",
      "code_example": "const numbers = [1, 2, 3];\n\n// forEach: performs an action, returns undefined\nconst resultForEach = numbers.forEach(n => console.log(n * 2));\n// Logs: 2, 4, 6\nconsole.log(resultForEach); // undefined\n\n// map: transforms data, returns a new array\nconst resultMap = numbers.map(n => n * 2);\nconsole.log(resultMap); // [2, 4, 6]",
      "image_query": null
    },
    {
      "id": "beginner-09",
      "question": "Explain the concept of \"hoisting\" in JavaScript.",
      "answer": "Hoisting is JavaScript's default behavior of moving declarations to the top of their containing scope during the compilation phase, before the code is executed.\n\n* `var` declarations are hoisted and initialized with `undefined`. You can access them before the line they are declared, and you'll get `undefined`.\n* `let` and `const` declarations are also hoisted, but they are not initialized. Accessing them before their declaration results in a `ReferenceError`. This is known as the **Temporal Dead Zone (TDZ)**.\n* Function declarations are fully hoisted, meaning you can call a function before you declare it in the code.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "beginner-10",
      "question": "What are arrow functions, and how are they different from regular functions?",
      "answer": "Arrow functions (`=>`) are a more concise syntax for writing function expressions.\n\nThe most significant difference is how they handle the `this` keyword.\n* **Regular Functions**: Get their own `this` value depending on how they are called (e.g., as a method of an object, in the global scope, etc.).\n* **Arrow Functions**: Do **not** have their own `this` context. They inherit `this` from their parent or surrounding (lexical) scope. This makes them predictable and great for callbacks inside methods.",
      "code_example": "function RegularPerson() {\n  this.age = 0;\n  setInterval(function growUp() {\n    // In this regular function, `this` refers to the global (window) object,\n    // which is not what we want.\n    this.age++;\n    // console.log(this.age); // Would log NaN\n  }, 1000);\n}\n\nfunction ArrowPerson() {\n  this.age = 0;\n  setInterval(() => {\n    // The arrow function inherits `this` from the ArrowPerson scope.\n    this.age++;\n    console.log(this.age); // Correctly logs 1, 2, 3...\n  }, 1000);\n}\n\n// const p1 = new RegularPerson();\nconst p2 = new ArrowPerson();",
      "image_query": null
    },
    {
      "id": "beginner-11",
      "question": "How do closures work in JavaScript?",
      "answer": "A closure is a combination of a function and the lexical environment within which that function was declared. In simple terms, a **closure gives you access to an outer function's scope from an inner function**, even after the outer function has finished executing.",
      "code_example": "function createCounter() {\n  let count = 0; // This variable is \"closed over\"\n\n  return function increment() {\n    count++;\n    console.log(count);\n  };\n}\n\nconst counter1 = createCounter(); // counter1 is now the 'increment' function\nconst counter2 = createCounter(); // counter2 has its own separate 'count'\n\ncounter1(); // 1\ncounter1(); // 2\ncounter2(); // 1 (proves it has its own scope)",
      "image_query": null
    },
    {
      "id": "beginner-12",
      "question": "What are the different types of loops in JavaScript?",
      "answer": "* `for`: The classic loop with an initializer, a condition, and a final expression.\n* `for...in`: Iterates over the **enumerable property names (keys)** of an object.\n* `for...of`: Iterates over the **values** of an iterable object (like an Array, String, or Map).\n* `while`: Creates a loop that executes as long as a specified condition evaluates to true.\n* `do...while`: Similar to `while`, but the loop body is **executed at least once** before the condition is tested.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "beginner-13",
      "question": "How does this keyword work in JavaScript?",
      "answer": "The `this` keyword refers to the object it belongs to. Its value is determined entirely by **how a function is called** (its \"call-site\").\n\n* **Global Context**: In the global scope, `this` refers to the global object (`window` in browsers).\n* **Object Method**: When a function is called as a method of an object, `this` refers to that object.\n* **Constructor**: Inside a constructor function (called with `new`), `this` refers to the newly created instance.\n* **Explicit Binding**: You can explicitly set the value of `this` using `.call()`, `.apply()`, or `.bind()`.\n* **Arrow Functions**: Inherit `this` from the parent scope.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "beginner-14",
      "question": "What is an Immediately Invoked Function Expression (IIFE)?",
      "answer": "An IIFE (pronounced \"iffy\") is a JavaScript function that is executed as soon as it is defined. It's a common pattern for creating a local scope to avoid polluting the global namespace.",
      "code_example": "(function() {\n  // All variables and functions here are private to this scope.\n  var message = \"I am private!\";\n  console.log(message);\n})();\n\n// console.log(message); // ReferenceError: message is not defined",
      "image_query": null
    },
    {
      "id": "beginner-15",
      "question": "What is event bubbling?",
      "answer": "Event bubbling is a phase of event propagation in the HTML DOM. When an event occurs on an element (e.g., a click on a button), it first runs the handlers on that element, then it \"bubbles\" up to its parent element, then to its parent's parent, and so on, up to the root of the document.\n\nThis mechanism allows for **event delegation**, where you can place a single event listener on a parent element to handle events for all of its children.",
      "code_example": null,
      "image_query": "event bubbling diagram"
    },
    {
      "id": "beginner-16",
      "question": "Explain async and await.",
      "answer": "`async` and `await` are modern features built on top of Promises that make asynchronous code look and behave more like synchronous code, making it easier to read and write.\n\n* `async`: When placed before a function declaration, it makes the function implicitly return a Promise.\n* `await`: Can only be used inside an `async` function. It pauses the execution of the function and waits for a Promise to resolve. Once the Promise settles, it resumes the function's execution and returns the resolved value.",
      "code_example": "async function fetchData() {\n  try {\n    console.log(\"Fetching user data...\");\n    // The function pauses here until the Promise from fetch resolves\n    const response = await fetch('https://api.example.com/user');\n    const data = await response.json(); // Pauses again for JSON parsing\n    console.log(data);\n  } catch (error) {\n    console.error(\"Failed to fetch:\", error);\n  }\n}\n\nfetchData();",
      "image_query": null
    },
    {
      "id": "beginner-17",
      "question": "What are promises?",
      "answer": "A `Promise` is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value. It allows you to associate handlers with an asynchronous action's eventual success value or failure reason.\n\nA `Promise` can be in one of three states:\n1.  **Pending**: The initial state; neither fulfilled nor rejected.\n2.  **Fulfilled**: The operation completed successfully.\n3.  **Rejected**: The operation failed.\n\nYou handle these states using the `.then()` (for fulfillment), `.catch()` (for rejection), and `.finally()` (runs regardless) methods.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "beginner-18",
      "question": "Explain the fetch API.",
      "answer": "The `fetch` API is a modern, Promise-based browser interface for making network requests (like getting data from a server). It's a more powerful and flexible replacement for the older `XMLHttpRequest` (XHR).\n\nA basic `fetch` call takes one argument—the path to the resource you want to fetch—and returns a `Promise` that resolves to the `Response` to that request.",
      "code_example": "fetch('https://api.github.com/users/google')\n  .then(response => {\n    if (!response.ok) {\n      throw new Error('Network response was not ok');\n    }\n    return response.json(); // Parses the JSON body text\n  })\n  .then(data => console.log(data))\n  .catch(error => console.error('Fetch error:', error));",
      "image_query": null
    },
    {
      "id": "beginner-19",
      "question": "What are JavaScript data types?",
      "answer": "JavaScript has two main categories of data types:\n\n1.  **Primitive Types** (immutable):\n    * `String`: Textual data.\n    * `Number`: Numeric values (both integer and floating-point).\n    * `Boolean`: `true` or `false`.\n    * `null`: Intentional absence of any object value.\n    * `undefined`: A variable that has not been assigned a value.\n    * `Symbol`: A unique and immutable primitive value.\n    * `BigInt`: For whole numbers larger than the maximum safe integer in `Number`.\n\n2.  **Object Type** (mutable):\n    * `Object`: The fundamental building block for complex data structures, including arrays, functions, and more.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "beginner-20",
      "question": "Explain call(), apply(), and bind() methods.",
      "answer": "These are methods on the `Function.prototype` that allow you to control the `this` context of a function.\n\n* `call(thisArg, arg1, arg2, ...)`: **Invokes the function immediately**, setting `this` to `thisArg`. Arguments are passed in individually.\n* `apply(thisArg, [argsArray])`: **Invokes the function immediately**, setting `this` to `thisArg`. It takes an array of arguments as its second parameter.\n* `bind(thisArg)`: **Does not invoke the function**. It returns a **new function** where `this` is permanently bound to `thisArg`. This new function can be called later.",
      "code_example": "const person = { name: \"John\" };\n\nfunction greet(greeting, punctuation) {\n  console.log(`${greeting}, my name is ${this.name}${punctuation}`);\n}\n\ngreet.call(person, \"Hello\", \"!\");   // Hello, my name is John!\ngreet.apply(person, [\"Hi\", \".\"]);    // Hi, my name is John.\n\nconst greetJohn = greet.bind(person);\ngreetJohn(\"Good morning\", \"...\");   // Good morning, my name is John...",
      "image_query": null
    }
  ],
  "intermediate": [
    {
      "id": "intermediate-01",
      "question": "What are higher-order functions?",
      "answer": "A higher-order function is a function that either:\n1.  Takes one or more functions as arguments.\n2.  Returns a function as its result.\n\nThey are a core concept of functional programming. Common examples in JavaScript are array methods like `map()`, `filter()`, and `reduce()`, which all take a function (a callback) as an argument.",
      "code_example": "// A higher-order function that returns a function\nfunction createMultiplier(factor) {\n  return function(number) {\n    return number * factor;\n  };\n}\n\nconst double = createMultiplier(2);\nconsole.log(double(5)); // 10",
      "image_query": null
    },
    {
      "id": "intermediate-02",
      "question": "Explain the difference between var, let, and const in more detail.",
      "answer": "| Feature | `var` | `let` | `const` |\n| :--- | :--- | :--- | :--- |\n| **Scope** | Function-scoped | Block-scoped (`{...}`) | Block-scoped (`{...}`) |\n| **Hoisting**| Hoisted and initialized with `undefined` | Hoisted but not initialized (TDZ) | Hoisted but not initialized (TDZ) |\n| **Re-declaration** | Can be re-declared in the same scope | Cannot be re-declared in the same scope | Cannot be re-declared in the same scope |\n| **Re-assignment** | Can be re-assigned | Can be re-assigned | **Cannot** be re-assigned |\n\nThe **Temporal Dead Zone (TDZ)** for `let` and `const` means you cannot access the variable before its declaration in the code, which helps catch errors. Using `let` and `const` is modern best practice because their block scope is more intuitive and less error-prone than `var`'s function scope.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "intermediate-03",
      "question": "What is the difference between synchronous and asynchronous code?",
      "answer": "* **Synchronous** (or \"sync\") code is **blocking**. It executes line by line, one statement at a time. The next statement can only begin after the previous one has completed. If a function takes a long time to run, the entire application will freeze until it's done.\n* **Asynchronous** (or \"async\") code is **non-blocking**. It allows long-running tasks (like network requests or file operations) to run in the background. The rest of the program can continue to execute while waiting for the task to complete. Once finished, the async operation will notify the program, usually via a callback, Promise, or `async`/`await`.\n\nThe JavaScript **event loop** is what makes asynchronous behavior possible in a single-threaded environment.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "intermediate-04",
      "question": "Explain try, catch, and finally.",
      "answer": "This is JavaScript's primary error-handling mechanism.\n\n* `try`: You wrap the code that might potentially throw an error inside the `try` block.\n* `catch`: If an error occurs within the `try` block, the execution of `try` is stopped, and the code inside the `catch(error)` block is executed. The `error` object contains details about what went wrong.\n* `finally`: This block contains code that will be executed **regardless of whether an error was thrown or not**. It's useful for cleanup tasks, like closing a file or a network connection.",
      "code_example": "try {\n  console.log(\"Starting...\");\n  // let user = JSON.parse(\"{ 'name': 'John' }\"); // Malformed JSON\n  let user = JSON.parse('{ \"name\": \"John\" }'); // Correct JSON\n  console.log(user.name);\n} catch (error) {\n  console.error(\"An error occurred!\", error.message);\n} finally {\n  console.log(\"Execution finished.\");\n}",
      "image_query": null
    },
    {
      "id": "intermediate-05",
      "question": "What is this in different contexts?",
      "answer": "The value of `this` is determined by the **invocation context** of the function it's in.\n\n| Context | `this` refers to... |\n| :--- | :--- |\n| **Global** | The global object (`window` in browsers, `global` in Node.js). |\n| **Object Method** | The object that the method was called on (`object.method()`). |\n| **Simple Function Call** | `undefined` in strict mode, otherwise the global object. |\n| **Arrow Function** | The `this` value of its surrounding (lexical) scope. |\n| **Event Listener** | The DOM element that the listener is attached to. |\n| **Constructor (`new`)** | The newly created object instance. |\n| **`call`, `apply`, `bind`** | The object passed as the first argument. |",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "intermediate-06",
      "question": "How do you deep clone an object in JavaScript?",
      "answer": "A **deep clone** (or deep copy) creates a completely independent copy of an object, including all nested objects and arrays.\n\n1.  **The Quick & Dirty Way (`JSON.stringify`):**\n    ```javascript\n    const deepClone = JSON.parse(JSON.stringify(originalObject));\n    ```\n    **Limitations**: It cannot clone functions, `undefined`, `Symbol`s, or handle circular references.\n\n2.  **Using a Library:** The most reliable way is to use a utility library like **Lodash**, which has a `_.cloneDeep()` method designed to handle all edge cases correctly.\n    ```javascript\n    import _ from 'lodash';\n    const deepClone = _.cloneDeep(originalObject);\n    ```\n\n3.  **Manual Recursive Function:** You can write your own function that recursively iterates through the object's properties and copies them. This is complex to get right for all data types.",
      "code_example": "const deepClone = JSON.parse(JSON.stringify(originalObject));\n\nimport _ from 'lodash';\nconst deepCloneWithLodash = _.cloneDeep(originalObject);",
      "image_query": null
    },
    {
      "id": "intermediate-07",
      "question": "What is the prototype chain?",
      "answer": "The prototype chain is the mechanism by which JavaScript objects inherit features from one another. Every object in JavaScript has a hidden internal property, `[[Prototype]]`, which is either `null` or a reference to another object. This other object is called the object's **prototype**.\n\nWhen you try to access a property on an object, if the property isn't found on the object itself, the JavaScript engine looks at the object's prototype. If it's not on the prototype, it looks at the prototype's prototype, and so on, until it either finds the property or reaches the end of the chain (where the prototype is `null`). This \"chain\" of prototypes is the prototype chain.",
      "code_example": null,
      "image_query": "JavaScript prototype chain"
    },
    {
      "id": "intermediate-08",
      "question": "Explain ES6 modules and their advantages.",
      "answer": "ES6 Modules provide a standardized, built-in module system for JavaScript. They use the `import` and `export` keywords to share code between different files.\n\n**Advantages:**\n* **Organization:** Encourages breaking code into smaller, reusable, and maintainable files.\n* **No Global Pollution:** Modules have their own scope; they don't add variables to the global `window` object.\n* **Explicit Dependencies:** The `import` statement makes it clear what a file depends on.\n* **Static Analysis:** The module structure is static, which allows build tools like bundlers to perform optimizations like **tree shaking** (removing unused code).",
      "code_example": "// 📁 lib.js\nexport const PI = 3.14;\nexport function sayHello(name) {\n  return `Hello, ${name}`;\n}\n\n// 📁 main.js\nimport { PI, sayHello } from './lib.js';\n\nconsole.log(PI); // 3.14\nconsole.log(sayHello('World')); // Hello, World",
      "image_query": null
    },
    {
      "id": "intermediate-09",
      "question": "What are the various methods to handle asynchronous code in JavaScript?",
      "answer": "1.  **Callbacks:** The original method. A function is passed as an argument to an async function, which gets called (\"called back\") when the operation completes. This can lead to \"Callback Hell\" or the \"Pyramid of Doom\" with nested callbacks.\n2.  **Promises:** An object representing the future result of an async operation. They provide a cleaner way to handle async code with `.then()` for success and `.catch()` for failure, allowing for chaining.\n3.  **Async/Await:** Syntactic sugar built on top of Promises. It makes async code look and feel synchronous, making it much easier to read and reason about. This is the modern, preferred approach.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "intermediate-10",
      "question": "Explain debouncing and throttling with examples.",
      "answer": "Both are techniques to control how often a function gets executed.\n\n* **Debouncing:** Groups a rapid series of events into a **single** execution. The function is only called after a certain amount of time has passed *without the event being triggered again*.\n    * **Example:** An auto-suggest search bar. You don't want to send an API request for every keystroke. Instead, you wait until the user stops typing for, say, 300ms, and then send the request.\n\n* **Throttling:** Ensures that a function is executed at most **once per specified time period**. No matter how many times the event fires, the function will only run, for example, once every 200ms.\n    * **Example:** A scroll event handler. To prevent performance issues, you can throttle the handler so it only checks the scroll position a few times per second, not hundreds of times.",
      "code_example": null,
      "image_query": "Debouncing vs Throttling diagram"
    },
    {
      "id": "intermediate-11",
      "question": "What is a callback function?",
      "answer": "A callback function is a function that is passed into another function as an argument and is expected to be executed (\"called back\") at a later time. They are the foundation of asynchronous operations in JavaScript.",
      "code_example": "function fetchData(url, callback) {\n  // Simulating a network request\n  console.log(`Fetching from ${url}...`);\n  setTimeout(() => {\n    const data = { id: 1, name: \"Sample Data\" };\n    callback(data); // \"Calling back\" with the result\n  }, 1000);\n}\n\n// The callback function\nfunction handleData(data) {\n  console.log(\"Data received:\", data);\n}\n\nfetchData(\"https://api.example.com\", handleData);",
      "image_query": null
    },
    {
      "id": "intermediate-12",
      "question": "What is memoization in JavaScript?",
      "answer": "Memoization is an optimization technique used to speed up function execution by caching the results of expensive function calls. When the function is called again with the same inputs, the cached result is returned instead of re-computing it.\n\nIt's particularly useful for pure functions (functions that always return the same output for the same input).",
      "code_example": "function memoize(fn) {\n  const cache = {};\n  return function(...args) {\n    const key = JSON.stringify(args);\n    if (cache[key]) {\n      return cache[key];\n    }\n    const result = fn(...args);\n    cache[key] = result;\n    return result;\n  };\n}\n\nconst slowSquare = (num) => {\n  // Simulate a heavy calculation\n  for (let i = 0; i < 1e7; i++) {}\n  return num * num;\n};\n\nconst fastSquare = memoize(slowSquare);\n\nconsole.time(\"first call\");\nfastSquare(5);\nconsole.timeEnd(\"first call\"); // ~15ms\n\nconsole.time(\"second call\");\nfastSquare(5); // Returns from cache instantly\nconsole.timeEnd(\"second call\"); // ~0.01ms",
      "image_query": null
    },
    {
      "id": "intermediate-13",
      "question": "How do you check if an object is an array in JavaScript?",
      "answer": "The best way is to use the `Array.isArray()` method.\n\nUsing `typeof` is not reliable because `typeof anArray` returns `'object'`.",
      "code_example": "const anArray = [1, 2, 3];\nconst anObject = { a: 1 };\n\nconsole.log(Array.isArray(anArray));   // true\nconsole.log(Array.isArray(anObject));  // false",
      "image_query": null
    },
    {
      "id": "intermediate-14",
      "question": "What is a WeakMap?",
      "answer": "A `WeakMap` is a special type of map where the **keys must be objects**, and the references to these keys are held \"weakly.\"\n\nThis means that if an object used as a key in a `WeakMap` has no other references to it in the program, the garbage collector is free to remove it from memory. This helps prevent memory leaks, making them useful for associating metadata with an object without preventing its disposal.\n\nUnlike `Map`, you cannot iterate over the keys or values of a `WeakMap`.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "intermediate-15",
      "question": "Explain the spread and rest operators.",
      "answer": "Both use the same `...` syntax but for opposite purposes.\n\n* **Spread Operator (`...`):** \"Spreads out\" the elements of an iterable (like an array or object) into another location. It's used for making shallow copies, merging arrays/objects, and passing array elements as individual function arguments.\n* **Rest Operator (`...`):** \"Gathers\" the remaining arguments of a function or elements of an array/object into a single variable. It's used in function parameters and destructuring assignments.",
      "code_example": "// Spread\nconst arr1 = [1, 2, 3];\nconst arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]\n\nconst obj1 = { a: 1, b: 2 };\nconst obj2 = { ...obj1, c: 3 }; // { a: 1, b: 2, c: 3 }\n\n// Rest\nfunction sum(...numbers) { // Gathers all arguments into a 'numbers' array\n  return numbers.reduce((acc, curr) => acc + curr, 0);\n}\nsum(1, 2, 3, 4); // 10\n\nconst [first, ...rest] = [10, 20, 30, 40];\n// first is 10, rest is [20, 30, 40]",
      "image_query": null
    },
    {
      "id": "intermediate-16",
      "question": "How does JavaScript handle memory leaks?",
      "answer": "A memory leak occurs when a piece of memory that is no longer needed is not released by the garbage collector. While JavaScript's automatic garbage collection is effective, leaks can still happen due to common programming errors:\n\n* **Unremoved Event Listeners:** Attaching an event listener to a DOM element and then removing that element without detaching the listener can leave the listener and its closed-over variables in memory.\n* **Lingering `setInterval` or `setTimeout`:** If a timer is not cleared (with `clearInterval` or `clearTimeout`), the callback and its dependencies will remain in memory.\n* **Closures:** Closures that hold references to large objects can unintentionally keep them in memory longer than necessary.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "intermediate-17",
      "question": "What is the difference between .map() and .filter()?",
      "answer": "Both are array methods that return a new array.\n\n* `.map()`: **Transforms** each element. It applies a function to every element and returns a new array of the *same length* containing the transformed elements.\n* `.filter()`: **Selects** a subset of elements. It applies a function that returns `true` or `false` for each element and returns a new array containing only the elements for which the function returned `true`. The new array's length can be less than or equal to the original's.",
      "code_example": "const numbers = [1, 2, 3, 4, 5];\n\n// map: Double each number\nconst doubled = numbers.map(n => n * 2); // [2, 4, 6, 8, 10]\n\n// filter: Keep only even numbers\nconst evens = numbers.filter(n => n % 2 === 0); // [2, 4]",
      "image_query": null
    },
    {
      "id": "intermediate-18",
      "question": "How can you optimize JavaScript code for performance?",
      "answer": "* **Minimize DOM Manipulation:** The DOM is slow. Batch updates, use document fragments, and avoid touching the DOM inside loops.\n* **Debounce and Throttle:** Use these techniques for frequent events like scrolling, resizing, or key presses.\n* **Use Efficient Loops:** The classic `for` loop is often the fastest for large arrays. Avoid `for...in` for arrays.\n* **Reduce Network Requests:** Bundle files (CSS/JS), use sprites for images, and leverage browser caching.\n* **Code Splitting:** Use a bundler like Webpack or Rollup to split your code into smaller chunks that can be loaded on demand.\n* **Memoization:** Cache the results of expensive function calls.\n* **Use Web Workers:** Offload heavy computations to a background thread to keep the UI responsive.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "intermediate-19",
      "question": "What is destructuring assignment?",
      "answer": "Destructuring is a convenient syntax that allows you to \"unpack\" values from arrays or properties from objects into distinct variables.",
      "code_example": "// Object Destructuring\nconst person = {\n  firstName: 'John',\n  lastName: 'Doe',\n  age: 30\n};\nconst { firstName, age } = person;\nconsole.log(firstName); // John\nconsole.log(age); // 30\n\n// You can also rename variables\nconst { firstName: fName } = person;\nconsole.log(fName); // John\n\n// Array Destructuring\nconst coordinates = [10, 20, 30];\nconst [x, y] = coordinates;\nconsole.log(x); // 10\nconsole.log(y); // 20",
      "image_query": null
    },
    {
      "id": "intermediate-20",
      "question": "How does JavaScript handle scope?",
      "answer": "Scope determines the accessibility of variables. JavaScript has three types of scope:\n\n1.  **Global Scope:** Variables declared outside any function are in the global scope and are accessible from anywhere in your code. This should be avoided as much as possible to prevent \"polluting\" the global namespace.\n2.  **Function Scope:** Variables declared with `var` inside a function are accessible anywhere within that function but not outside of it.\n3.  **Block Scope:** Variables declared with `let` and `const` inside a block (e.g., `if`, `for`, or just `{...}`) are only accessible within that block.\n\nJavaScript uses **lexical scoping** (or static scoping), meaning the scope is determined by where the variables and functions are written in the code, not where they are called from. This is what allows closures to work.",
      "code_example": null,
      "image_query": null
    }
  ],
  "advanced": [
    {
      "id": "advanced-01",
      "question": "Explain event delegation.",
      "answer": "Event delegation is a powerful technique where you attach a single event listener to a parent element instead of attaching multiple listeners to its individual children. It works by leveraging **event bubbling**.\n\nWhen an event is triggered on a child element, it bubbles up to the parent. The listener on the parent can then check the `event.target` property to determine which child element the event originated from and handle it accordingly.\n\n**Advantages:**\n* **Performance:** Fewer event listeners mean less memory usage and better performance.\n* **Dynamic Elements:** It works automatically for child elements that are added to the DOM *after* the listener has been attached. You don't need to add new listeners for them.",
      "code_example": "// Instead of adding a listener to every <li>...\ndocument.getElementById('parent-list').addEventListener('click', function(event) {\n  // Check if the clicked element is an <li>\n  if (event.target && event.target.tagName === 'LI') {\n    console.log('List item clicked:', event.target.textContent);\n  }\n});",
      "image_query": null
    },
    {
      "id": "advanced-02",
      "question": "What are web workers?",
      "answer": "Web Workers are a browser feature that allows you to run JavaScript in a **background thread**, separate from the main execution thread that handles the UI.\n\nThis is crucial for performance because long-running, CPU-intensive tasks on the main thread will block the UI, making the page unresponsive. By offloading these tasks to a Web Worker, the main thread remains free to handle user interactions, keeping the application smooth.\n\nWorkers communicate with the main thread using a system of messages (`postMessage()` and the `onmessage` event handler). They do not have access to the DOM.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-03",
      "question": "Explain the difference between function declaration and function expression.",
      "answer": "| Feature | Function Declaration | Function Expression |\n| :--- | :--- | :--- |\n| **Syntax** | `function name() {}` | `const name = function() {}` or `const name = () => {}` |\n| **Hoisting** | **Fully hoisted**. The entire function body is moved to the top of the scope, so it can be called before it is defined in the code. | **Only the variable declaration is hoisted**, not the function assignment. Calling it before the assignment results in a `TypeError` (if `var`) or `ReferenceError` (if `let`/`const`). |\n| **Use Case** | Good for standalone, named utility functions. | Often used for anonymous functions, callbacks, IIFEs, and when a function should only be available after its definition. |",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-04",
      "question": "How does async and await work internally?",
      "answer": "`async/await` is syntactic sugar over **Promises and Generators**.\n\nWhen an `async` function is called, it returns a Promise. The JavaScript engine treats the body of the `async` function much like a **generator function**.\n* When the code hits an `await` expression, it's like a `yield` in a generator. It pauses the function's execution and returns control to the event loop.\n* The expression being `await`ed (which must be a Promise) continues to resolve in the background.\n* Once the Promise settles (is fulfilled or rejected), the event loop schedules the `async` function to resume execution. The fulfilled value of the Promise is returned from the `await` expression, and the function continues from where it left off.\n\nThis process allows the event loop to handle other tasks while waiting for the async operation to complete, thus maintaining non-blocking behavior.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-05",
      "question": "What is the Event Loop in JavaScript?",
      "answer": "The Event Loop is the core mechanism that enables asynchronous, non-blocking behavior in the single-threaded environment of JavaScript. It continuously checks if the call stack is empty and, if it is, pushes tasks from a queue to be executed.\n\n**Main Components:**\n1.  **Call Stack:** Where function calls are pushed and executed.\n2.  **Web APIs / Node.js APIs:** Browser or Node.js environments provide APIs for async operations (e.g., `setTimeout`, `fetch`). These run outside the JS engine.\n3.  **Task Queue (or Callback Queue):** When a Web API finishes its task (e.g., a timer expires), it places the associated callback function in the Task Queue.\n4.  **Microtask Queue:** A separate, higher-priority queue for callbacks from Promises (`.then`, `.catch`, `.finally`) and other microtasks like `queueMicrotask`.\n\n**The Loop Process:**\n* The Event Loop constantly monitors the Call Stack.\n* If the Call Stack is empty, it first checks the **Microtask Queue**. If there are any microtasks, it executes all of them, one by one, until the queue is empty.\n* Only after the Microtask Queue is empty does it check the **Task Queue**. If there's a task, it pushes the first one onto the Call Stack to be executed.\n* This cycle repeats forever.",
      "code_example": null,
      "image_query": "JavaScript Event Loop diagram"
    },
    {
      "id": "advanced-06",
      "question": "Explain generators in JavaScript.",
      "answer": "A generator is a special type of function that can be **paused and resumed** on demand. They are defined using the `function*` syntax and use the `yield` keyword to pause execution and produce a value.\n\nWhen you call a generator function, it doesn't run the code. Instead, it returns an **iterator** object. You use the iterator's `.next()` method to control the execution. Each call to `.next()` runs the generator until the next `yield` statement, which returns an object like `{ value: <yielded_value>, done: false }`. When the function finishes, `done` becomes `true`.",
      "code_example": "function* idGenerator() {\n  let id = 1;\n  while (true) {\n    yield id++;\n  }\n}\n\nconst gen = idGenerator();\nconsole.log(gen.next().value); // 1\nconsole.log(gen.next().value); // 2\nconsole.log(gen.next().value); // 3",
      "image_query": null
    },
    {
      "id": "advanced-07",
      "question": "What are proxies in JavaScript?",
      "answer": "A `Proxy` is an object that wraps another object (the \"target\") and allows you to intercept and redefine fundamental operations for that object, such as property lookup, assignment, function invocation, and more. This is a form of **metaprogramming**.\n\nYou create a proxy with two arguments: the target object and a \"handler\" object that defines the \"traps\" (methods) to intercept operations.",
      "code_example": "const target = {\n  message: \"hello\"\n};\n\nconst handler = {\n  get(target, prop, receiver) {\n    if (prop === \"message\") {\n      return \"world\";\n    }\n    return Reflect.get(...arguments);\n  }\n};\n\nconst proxy = new Proxy(target, handler);\n\nconsole.log(proxy.message); // \"world\" (intercepted by the 'get' trap)\nconsole.log(target.message); // \"hello\" (original object is unchanged)",
      "image_query": null
    },
    {
      "id": "advanced-08",
      "question": "What is the purpose of Symbol in JavaScript?",
      "answer": "`Symbol` is a primitive data type introduced in ES6. Its purpose is to create **unique identifiers**. Every time you call `Symbol()`, you get a completely new, unique value that will never conflict with any other property key, whether it's another Symbol or a string.\n\nThis makes them ideal for creating \"private-like\" properties on objects or for defining special, non-conflicting keys for metaprogramming (like `Symbol.iterator`).",
      "code_example": "const id = Symbol('id');\nconst user = {\n  name: 'Alex',\n  [id]: 123 // Using a Symbol as a property key\n};\n\n// Symbol properties are not included in for...in loops or Object.keys()\nconsole.log(user.id); // undefined\nconsole.log(user[id]); // 123",
      "image_query": null
    },
    {
      "id": "advanced-09",
      "question": "Explain destructuring in complex objects.",
      "answer": "Destructuring can be used on nested objects and arrays, and you can assign new variable names (aliases) and provide default values.",
      "code_example": "const user = {\n  id: 42,\n  profile: {\n    name: 'Alice',\n    details: {\n      age: 25,\n      hobbies: ['reading', 'hiking']\n    }\n  },\n  status: 'active'\n};\n\n// Nested destructuring with aliasing and default values\nconst {\n  profile: {\n    name: userName,\n    details: {\n      age,\n      hobbies: [firstHobby]\n    }\n  },\n  status = 'inactive' // Default value\n} = user;\n\nconsole.log(userName);     // 'Alice'\nconsole.log(age);          // 25\nconsole.log(firstHobby);   // 'reading'\nconsole.log(status);       // 'active' (default is not used)",
      "image_query": null
    },
    {
      "id": "advanced-10",
      "question": "How does JavaScript's garbage collection work?",
      "answer": "JavaScript uses automatic memory management. The process of finding and freeing memory that is no longer in use is called garbage collection (GC).\n\nModern JavaScript engines primarily use a **mark-and-sweep algorithm**.\n1.  **Root:** The GC starts with a set of \"root\" objects (like the global object, local variables in the current call stack). These are assumed to be reachable.\n2.  **Mark:** The collector traverses from the roots and finds all objects that are reachable from them, marking them as \"alive.\"\n3.  **Sweep:** After the marking phase, the collector scans all the memory and frees any object that has not been marked. These \"unreachable\" objects are considered garbage.\n\nThis process prevents developers from needing to manually manage memory allocation and deallocation, but it's still possible to create memory leaks by unintentionally keeping references to objects that are no longer needed.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-11",
      "question": "Explain the difference between shallow and deep copy.",
      "answer": "* **Shallow Copy:** A shallow copy of an object creates a new object and copies the properties from the original. If a property value is a primitive type (like a number or string), it copies the value. However, if a property value is a reference to another object (like a nested object or array), it copies **only the reference**, not the object itself. Both the original and the copy will point to the same nested object.\n    * **Methods:** `Object.assign()`, the spread operator (`...`).\n\n* **Deep Copy:** A deep copy creates a new object and recursively copies all properties, including nested objects and arrays. The result is a completely independent clone, and modifying the copy will not affect the original in any way.\n    * **Methods:** `JSON.parse(JSON.stringify(obj))` (with limitations), or libraries like Lodash's `_.cloneDeep()`.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-12",
      "question": "How can you create a private variable in JavaScript?",
      "answer": "1.  **Using Closures (The Classic Way):** Before classes were standardized, the Module Pattern was used. By wrapping variables in a function (often an IIFE), you create a closure. Variables inside the closure are not accessible from the outside, but you can expose a public interface (methods) that can access them.\n2.  **Using Private Class Fields (The Modern Way):** ES2022 introduced native private fields and methods in classes using a hash `#` prefix. These fields are truly private and cannot be accessed from outside the class instance.",
      "code_example": "// Classic Way (Closures)\nconst counter = (function() {\n  let _privateCount = 0; // This is private\n\n  return {\n    increment() {\n      _privateCount++;\n    },\n    getCount() {\n      return _privateCount;\n    }\n  };\n})();\n\n// Modern Way (Private Class Fields)\nclass Counter {\n  #privateCount = 0; // Private field\n\n  increment() {\n    this.#privateCount++;\n  }\n\n  getCount() {\n    return this.#privateCount;\n  }\n}",
      "image_query": null
    },
    {
      "id": "advanced-13",
      "question": "What is currying in JavaScript?",
      "answer": "Currying is a functional programming technique of transforming a function that takes multiple arguments into a sequence of nested functions, each taking a single argument.\n\nInstead of `f(a, b, c)`, you would have `f(a)(b)(c)`.\n\nThis allows for the creation of more specialized, reusable functions by \"partially applying\" arguments.",
      "code_example": "// A non-curried function\nconst add = (a, b, c) => a + b + c;\n\n// A curried version of the same function\nconst curriedAdd = (a) => (b) => (c) => a + b + c;\n\nconst result = curriedAdd(10)(20)(30); // 60\n\n// Currying is powerful because you can create specialized functions\nconst addTen = curriedAdd(10);\nconst addTenAndTwenty = addTen(20);\n\nconsole.log(addTenAndTwenty(5)); // 35\nconsole.log(addTenAndTwenty(50)); // 80",
      "image_query": null
    },
    {
      "id": "advanced-14",
      "question": "Explain the difference between Array.prototype.sort() and Array.prototype.reverse().",
      "answer": "Both methods **mutate the original array in place**.\n\n* `Array.prototype.reverse()`: This method simply reverses the order of the elements in an array. The first element becomes the last, and the last element becomes the first.\n* `Array.prototype.sort([compareFunction])`: This method sorts the elements of an array.\n    * **Default Behavior:** If no `compareFunction` is provided, the elements are converted to strings and sorted based on their UTF-16 code unit values. This can lead to unexpected results for numbers (e.g., `[10, 2, 5]` becomes `[10, 2, 5]` because '10' comes before '2').\n    * **With `compareFunction`:** To sort correctly (e.g., numerically), you must provide a callback function that takes two arguments (`a`, `b`) and returns a negative, zero, or positive value to indicate their relative order.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-15",
      "question": "What are template literals and tagged templates?",
      "answer": "* **Template Literals:** As covered in the beginner section, they are strings defined with backticks (`` ` ``) that allow for easy interpolation (`${...}`) and multi-line strings.\n* **Tagged Templates:** This is an advanced feature where you place a function name (a \"tag\") directly before a template literal. This function gets called with the processed template literal content. The first argument is an array of the static string parts, and the subsequent arguments are the evaluated expressions. This allows you to parse and manipulate the output of a template literal. This is the underlying mechanism for libraries like `styled-components`.",
      "code_example": "function highlight(strings, ...values) {\n  let result = '';\n  strings.forEach((str, i) => {\n    result += str;\n    if (values[i]) {\n      result += `<span class=\"highlight\">${values[i]}</span>`;\n    }\n  });\n  return result;\n}\n\nconst name = 'Bob';\nconst age = 28;\nconst sentence = highlight`User ${name} is ${age} years old.`;\n// sentence is \"User <span class=\\\"highlight\\\">Bob</span> is <span class=\\\"highlight\\\">28</span> years old.\"",
      "image_query": null
    },
    {
      "id": "advanced-16",
      "question": "How does Object.assign() work?",
      "answer": "`Object.assign(target, ...sources)` copies all **enumerable own properties** from one or more `source` objects to a `target` object. It returns the modified `target` object.\n\n**Key characteristics:**\n* It performs a **shallow copy**.\n* It overwrites properties on the `target` object if they have the same key as properties on the `source` object.\n* If multiple sources have the same property, the property from the last source in the argument list wins.",
      "code_example": "const target = { a: 1, b: 1 };\nconst source1 = { b: 2, c: 2 };\nconst source2 = { c: 3 };\n\nObject.assign(target, source1, source2);\n// target is now { a: 1, b: 2, c: 3 }",
      "image_query": null
    },
    {
      "id": "advanced-17",
      "question": "How can you prevent object mutation in JavaScript?",
      "answer": "JavaScript provides several built-in methods on the `Object` constructor to make objects immutable to varying degrees, from least to most restrictive:\n\n1.  `Object.preventExtensions(obj)`: Prevents new properties from being added to an object, but existing properties can still be modified or deleted.\n2.  `Object.seal(obj)`: Seals an object. This prevents new properties from being added and marks all existing properties as non-configurable, meaning they cannot be deleted. However, their values can still be changed.\n3.  `Object.freeze(obj)`: The most restrictive. It seals the object and makes all its data properties read-only. Nothing can be added, removed, or changed. This is a **shallow freeze**; if a property is another object, that object is not frozen.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-18",
      "question": "Explain reflow and repaint in the browser.",
      "answer": "Reflow and repaint are steps in the browser's rendering process that can impact performance.\n\n* **Repaint (or Redraw):** This occurs when changes are made to an element's appearance that do **not** affect its position or layout in the document. Examples include changing `background-color`, `visibility`, or `color`. Repaints are relatively cheap computationally.\n* **Reflow (or Layout):** This is a more expensive process that involves recalculating the positions and geometries of elements in the document. It's triggered by anything that could change the layout, such as:\n    * Changing an element's dimensions (width, height, padding).\n    * Adding or removing DOM elements.\n    * Moving an element.\n    * Getting layout properties like `.offsetHeight` or `.offsetTop` (this can force a synchronous reflow).\n\nA **reflow will almost always trigger a repaint** of the affected elements. Minimizing reflows is a key goal for web performance optimization.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-19",
      "question": "What is the Observer pattern in JavaScript?",
      "answer": "The Observer pattern is a software design pattern where an object, called the **subject**, maintains a list of its dependents, called **observers**, and notifies them automatically of any state changes.\n\nWhen the subject's state changes, it iterates through its list of observers and calls an `update` method on each one.\n\nThis pattern promotes loose coupling. The subject doesn't need to know anything about the observers other than that they implement the observer interface. A common implementation in JavaScript is the browser's `addEventListener` API, where the DOM element is the subject and the event listener functions are the observers.",
      "code_example": null,
      "image_query": null
    },
    {
      "id": "advanced-20",
      "question": "Explain the Module pattern in JavaScript.",
      "answer": "The Module pattern is a design pattern used to create self-contained pieces of code with **private and public encapsulation**. It leverages closures to create private state and functions, while returning an object that exposes a public API.\n\nBefore ES6 modules, it was the primary way to avoid polluting the global namespace and to structure applications. An IIFE is typically used to create the private scope.",
      "code_example": "const ShoppingCart = (function() {\n  // --- Private members ---\n  let _items = [];\n\n  function _privateMethod() {\n    // ...\n  }\n\n  // --- Public API ---\n  return {\n    addItem(item) {\n      _items.push(item);\n    },\n    getItems() {\n      return [..._items]; // Return a copy to protect the original array\n    },\n    getItemCount() {\n      return _items.length;\n    }\n  };\n})();\n\nShoppingCart.addItem({ name: 'Bread', price: 2.5 });\nconsole.log(ShoppingCart.getItemCount()); // 1\n// console.log(ShoppingCart._items); // undefined, cannot access private state",
      "image_query": null
    }
  ]
},
logical:[
    {
      "id": "js-logic-01",
      "question": "How would you implement a `debounce` function from scratch?",
      "difficulty": "Intermediate",
      "answer": "A `debounce` function ensures that a given function is not executed until a certain amount of time has passed without it being called. It's useful for performance-heavy tasks like handling search input or window resizing.",
      "code_example": "function debounce(func, delay) {\n  let timeoutId;\n\n  return function(...args) {\n    // Clear the previous timeout if the function is called again\n    if (timeoutId) {\n      clearTimeout(timeoutId);\n    }\n\n    // Set a new timeout\n    timeoutId = setTimeout(() => {\n      func.apply(this, args);\n    }, delay);\n  };\n}\n\n// Example Usage:\nconst handleSearch = (query) => {\n  console.log(`Searching for: ${query}`);\n};\n\nconst debouncedSearch = debounce(handleSearch, 500); // Wait for 500ms of inactivity\n\n// In your component:\n// <TextInput onChangeText={debouncedSearch} />",
      "explanation": "This question tests your understanding of **closures** and **timers (`setTimeout`/`clearTimeout`)**. The `timeoutId` variable is kept alive in the closure of the returned function. Each time the debounced function is called, it clears the pending timeout and sets a new one. The actual `func` only executes when the timer is allowed to complete, which only happens after the user stops triggering the event for the specified `delay`."
    },
    {
      "id": "js-logic-02",
      "question": "Write a function to deeply compare two objects for equality.",
      "difficulty": "Advanced",
      "answer": "A deep equality function recursively compares the properties of two objects. It must handle nested objects, arrays, and different data types, going beyond the shallow reference check of `===`.",
      "code_example": "function deepEqual(obj1, obj2) {\n  // Check if they are the same instance\n  if (obj1 === obj2) return true;\n\n  // Check if they are not objects or are null\n  if (obj1 == null || typeof obj1 !== 'object' || obj2 == null || typeof obj2 !== 'object') {\n    return false;\n  }\n\n  const keys1 = Object.keys(obj1);\n  const keys2 = Object.keys(obj2);\n\n  // Check for same number of keys\n  if (keys1.length !== keys2.length) return false;\n\n  // Check each key and value recursively\n  for (const key of keys1) {\n    if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) {\n      return false;\n    }\n  }\n\n  return true;\n}\n\n// Example Usage:\nconst objA = { a: 1, b: { c: 2 } };\nconst objB = { a: 1, b: { c: 2 } };\nconst objC = { a: 1, b: { c: 3 } };\n\nconsole.log(deepEqual(objA, objB)); // true\nconsole.log(deepEqual(objA, objC)); // false",
      "explanation": "This tests your knowledge of **recursion**, **type checking** (`typeof`), and object/array manipulation (`Object.keys`). Key points to cover are handling base cases (like `obj1 === obj2`), checking for non-object types, and ensuring that both objects have the same keys before starting the recursive comparison of their values."
    },
    {
      "id": "js-logic-03",
      "question": "How do you flatten a deeply nested array in JavaScript?",
      "difficulty": "Intermediate",
      "answer": "You can flatten a nested array using recursion or an iterative approach with a stack. Modern JavaScript (ES2019) also provides the built-in `Array.prototype.flat()` method.",
      "code_example": "// Modern Built-in Method (Best)\nconst nestedArray = [1, [2, [3, [4]], 5]];\nconsole.log(nestedArray.flat(Infinity)); // [1, 2, 3, 4, 5]\n\n// Recursive Implementation\nfunction flatten(arr) {\n  let flatArray = [];\n  for (const element of arr) {\n    if (Array.isArray(element)) {\n      flatArray = flatArray.concat(flatten(element));\n    } else {\n      flatArray.push(element);\n    }\n  }\n  return flatArray;\n}\n\nconsole.log(flatten(nestedArray)); // [1, 2, 3, 4, 5]",
      "explanation": "While `arr.flat(Infinity)` is the best answer for practical use, an interviewer asking this question wants to see if you can implement the logic yourself. The recursive solution demonstrates your understanding of **recursion** and the **`Array.isArray()`** type guard. You should mention the built-in method first as the modern solution, and then offer to write the recursive implementation to showcase your problem-solving skills."
    }
],
react_native:[
        {
      "id": "rn-exp-01",
      "question": "What are the most common causes of performance issues in a React Native app, and how do you fix them?",
      "difficulty": "Advanced",
      "answer": "For an experienced developer, performance is key. The main causes are:\n1.  **Unnecessary Re-renders:** Components re-rendering when their props haven't changed. Solved by using `React.memo` for components, and `useCallback` and `useMemo` for functions and values passed as props.\n2.  **Large, Unoptimized Lists:** Rendering a huge list of items at once. Solved by using `FlatList` or `SectionList` which virtualize lists (only rendering items currently on screen). Further optimization includes using `keyExtractor`, `getItemLayout`, and ensuring list item components are wrapped in `React.memo`.\n3.  **Heavy computations on the JS Thread:** Complex logic, data manipulation, or animations blocking the main thread. Solved by offloading computations using libraries like `react-native-threads` or moving animations to the UI thread with `react-native-reanimated`.\n4.  **The Bridge Bottleneck (Old Architecture):** Asynchronous and batched communication between the JS thread and the Native (UI) thread can cause delays and stuttering, especially with frequent communication like in animations.",
      "code_example": "// Memoizing a component to prevent re-renders\nimport React from 'react';\n\nconst MyListItem = React.memo(({ item }) => {\n  // This component will only re-render if the 'item' prop changes.\n  return <Text>{item.name}</Text>;\n});\n\n// Using useCallback to stabilize a function reference\nconst MyComponent = () => {\n  const handlePress = useCallback(() => {\n    // do something\n  }, []); // Empty dependency array means this function never changes\n\n  return <Button onPress={handlePress} />;\n};",
      "explanation": "Your answer should demonstrate a deep understanding of React's render cycle. Don't just list the tools (`memo`, `useCallback`). Explain *why* they work. Talk about **referential equality** for objects and functions. Mention tools you've used for debugging, like **Flipper** or the built-in profiler, to identify these issues. This shows you have practical, hands-on experience."
    },
    {
      "id": "rn-exp-02",
      "question": "Explain the difference between the React Native Bridge and JSI. Why is the New Architecture a significant improvement?",
      "difficulty": "Advanced",
      "answer": "This question targets your knowledge of React Native's internals and its future direction.\n\n* **The Bridge:** In the old architecture, communication between the JavaScript thread and the Native (UI) thread happens **asynchronously** across a serialized, batched bridge. This means JS calls a native function, the message is serialized to a string (JSON), sent over the bridge, and then decoded and executed on the native side. This process has latency and is not ideal for high-frequency updates.\n\n* **JSI (JavaScript Interface):** The core of the New Architecture. JSI is a lightweight, general-purpose C++ layer that allows JavaScript to hold a **direct reference** to C++ objects and invoke methods on them **synchronously**. It eliminates the need for serialization and the asynchronous bridge.\n\n**Why it's a huge improvement:**\n1.  **Synchronous Execution:** Native methods can be invoked directly and synchronously from JS, enabling new possibilities for UI and device APIs.\n2.  **Performance:** Eliminates the overhead of serialization and the bridge, making communication much faster.\n3.  **Concurrency:** Enables true multi-threading by allowing you to call native functions from any JS thread, not just the main one.\n4.  **Turbo Modules & Fabric:** JSI enables the new native module system (**Turbo Modules**, which are loaded lazily) and the new rendering system (**Fabric**, which renders more efficiently and synchronously).",
      "code_example": null,
      "explanation": "Focus on the keywords: **asynchronous vs. synchronous**, **serialization vs. direct reference**, and **latency**. Mentioning **Turbo Modules** and **Fabric** shows that you understand the practical implications of JSI. This demonstrates you're not just a user of the framework but understand how it's evolving."
    },
    {
      "id": "rn-exp-03",
      "question": "When would you choose Context API over a state management library like Redux or Zustand, and what are the trade-offs?",
      "difficulty": "Intermediate",
      "answer": "The choice depends on the scale and complexity of the state you're managing.\n\n**Choose Context API when:**\n* You have **low-frequency updates** for global state (e.g., theme, user authentication status).\n* The state is relatively simple and doesn't require complex middleware.\n* You want to avoid adding external dependencies to your project.\n\n**Choose Redux/Zustand when:**\n* You have **high-frequency updates** or large, complex state objects.\n* You need powerful developer tools for debugging and time-traveling (like Redux DevTools).\n* You need middleware for handling side effects like API calls (`redux-thunk`, `redux-saga`).\n* You need fine-grained control over component re-renders based on state changes.\n\n**Trade-offs:**\n* **Context API's main issue:** When a context value changes, **all** components consuming that context will re-render, even if they only use a part of the state that didn't change. This can lead to performance problems in large apps.\n* **Redux/Zustand:** These libraries are highly optimized to solve the re-render problem. Components subscribe to specific slices of the state and only re-render when that specific slice changes. However, they add bundle size and boilerplate (especially Redux).",
      "code_example": "// Context API Example\nconst ThemeContext = React.createContext();\n\nconst App = () => {\n  const [theme, setTheme] = useState('light');\n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      <MyComponent />\n    </ThemeContext.Provider>\n  );\n}\n\n// Zustand Example (minimal boilerplate)\nimport { create } from 'zustand';\n\nconst useStore = create((set) => ({\n  bears: 0,\n  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),\n}));\n\nconst BearCounter = () => {\n  const bears = useStore((state) => state.bears);\n  return <Text>{bears}</Text>;\n}",
      "explanation": "Your answer should be balanced. Acknowledge that Context API is a great tool built into React, but show you understand its limitations, especially concerning performance. Mentioning modern, lighter alternatives like **Zustand** or **Jotai** alongside Redux shows you're up-to-date with the ecosystem."
    },
    {
      "id": "rn-exp-04",
      "question": "You're tasked with building a feature that requires direct access to a native device API not available in React Native. What's your process?",
      "difficulty": "Advanced",
      "answer": "My process would be to create a custom **Native Module**.\n1.  **Identify the Platform:** Determine if the functionality needs to be implemented for both iOS and Android.\n2.  **Native Implementation (iOS):**\n    * In Xcode, create a new Swift or Objective-C class.\n    * This class must conform to the `RCTBridgeModule` protocol.\n    * Use macros like `RCT_EXPORT_MODULE()` to expose the module to JavaScript and `RCT_EXPORT_METHOD()` to expose specific methods.\n    * These methods can accept arguments and use callbacks or promises to return data to JS.\n3.  **Native Implementation (Android):**\n    * In Android Studio, create a new Java or Kotlin class that extends `ReactContextBaseJavaModule`.\n    * Implement the `getName()` method.\n    * Expose methods to JavaScript using the `@ReactMethod` annotation.\n    * These methods can also use callbacks or promises.\n4.  **JavaScript Interface:** Create a JavaScript file that imports `NativeModules` from `react-native` and exports the custom module, providing a clean interface for the rest of the app.\n5.  **New Architecture Consideration:** For a modern app, I would investigate building it as a **Turbo Module**. This involves defining the interface with a typed spec file (Flow or TypeScript) and using Codegen to scaffold the native boilerplate, which is more performant and type-safe.",
      "code_example": null,
      "explanation": "This question tests your ability to bridge the gap between React Native and the underlying native platforms. A strong answer goes beyond just saying \"I'd build a native module.\" You need to mention the specific macros (`RCT_EXPORT_MODULE`), annotations (`@ReactMethod`), and protocols/classes involved for both iOS and Android. The bonus points come from mentioning the **New Architecture** and **Turbo Modules**, as this is the modern, preferred approach."
    }
],
preparation_tips: [
    {
      "id": "tip-01",
      "title": "Deep Dive Into Your Projects  dives",
      "description": "Be prepared to talk about your last 1-2 projects in extreme detail. Don't just say what you built. Explain the **architecture**, the **state management strategy** you chose and why, the **biggest technical challenge** you faced, and how you **solved it**. Discuss the **performance optimizations** you implemented. Use the **STAR method** (Situation, Task, Action, Result) to structure your answers."
    },
    {
      "id": "tip-02",
      "title": "Master JavaScript Fundamentals",
      "description": "Even in a senior interview, you will be tested on core JavaScript. Don't neglect it. Make sure you can explain the **Event Loop**, **Promises**, **async/await**, **closures**, the `this` keyword, and **prototypal inheritance** with confidence. The logical questions above are a good starting point."
    },
    {
      "id": "tip-03",
      "title": "Practice Live Coding & Communication",
      "description": "Live coding isn't about getting the perfect answer instantly. It's about showing your thought process. **Talk through your solution as you write it.** Start with a brute-force approach and then discuss how you would optimize it. Explain the trade-offs of your approach. Communication is just as important as the code."
    },
    {
      "id": "tip-04",
      "title": "Understand the 'Why' of React Native",
      "description": "For a 3-year experience role, you need to understand the *why*, not just the *how*. Why does `useCallback` prevent re-renders? Why is JSI faster than the bridge? Why would you choose `FlatList` over `ScrollView` with `.map()`? Understanding the underlying principles will set you apart from candidates who only know the APIs."
    },
    {
      "id": "tip-05",
      "title": "Prepare Your Questions",
      "description": "An interview is a two-way street. Prepare thoughtful questions to ask the interviewer. This shows you're engaged and genuinely interested. Ask about their **current technical challenges**, the **team's workflow**, their **roadmap for adopting the New Architecture**, and what **success looks like** for someone in this role."
    }
]
}