export const QuizData = [
    // 1-4 (Original Questions)
    {
        question: "Which hook is used to manage state in a functional component?",
        options: ["useEffect", "useContext", "useState", "useReducer"],
        answer: 2 // Index 2 is 'useState'
    },
    {
        question: "What command is used to start a React development server (using Vite)?",
        options: ["npm start", "npm build", "npm run dev", "npm install"],
        answer: 2 // Index 2 is 'npm run dev'
    },
    {
        question: "In React, what is used to pass data from a parent component to a child component?",
        options: ["State", "Props", "Functions", "Context"],
        answer: 1 // Index 1 is 'Props'
    },
    {
        question: "React component names should start with a:",
        options: ["lowercase letter", "uppercase letter", "number", "symbol"],
        answer: 1 // Index 1 is 'uppercase letter'
    },

    // 5-50 (New Questions)

    // REACT HOOKS (5-14)
    {
        question: "The `useEffect` hook is primarily used for:",
        options: ["Handling user clicks", "Performing side effects", "Managing component state", "Creating custom components"],
        answer: 1 // Performing side effects
    },
    {
        question: "Which dependency array state in `useEffect` runs only once after the initial render?",
        options: ["No array (runs after every render)", "[variable]", "[] (empty array)", "null"],
        answer: 2 // [] (empty array)
    },
    {
        question: "What does the `useContext` hook provide?",
        options: ["Access to component state", "Function to memoize values", "Access to the global context value", "Reference to a DOM element"],
        answer: 2 // Access to the global context value
    },
    {
        question: "What is the purpose of the `useReducer` hook?",
        options: ["To manage simple boolean state", "To manage complex state logic", "To replace `useEffect`", "To handle asynchronous operations"],
        answer: 1 // To manage complex state logic
    },
    {
        question: "The `useMemo` hook is used for:",
        options: ["Caching functions", "Caching component props", "Caching expensive calculations", "Caching DOM elements"],
        answer: 2 // Caching expensive calculations
    },
    {
        question: "Which hook should be used to memoize functions to prevent unnecessary re-creation?",
        options: ["useMemo", "useCallback", "useReducer", "useState"],
        answer: 1 // useCallback
    },
    {
        question: "What does the `useRef` hook return?",
        options: ["A function", "A mutable object with a `.current` property", "The previous state value", "A boolean"],
        answer: 1 // A mutable object with a `.current` property
    },
    {
        question: "Which hook is essential for fetching data in a functional component?",
        options: ["useLayoutEffect", "useState", "useEffect", "useDebugValue"],
        answer: 2 // useEffect
    },
    {
        question: "In React, Hooks can only be called from:",
        options: ["Class components", "Custom functions", "Functional components or Custom Hooks", "Anywhere in the component file"],
        answer: 2 // Functional components or Custom Hooks
    },
    {
        question: "What is the primary benefit of custom hooks?",
        options: ["To entirely replace the Redux library", "To share stateful logic between components", "To enforce strict typing", "To improve initial load time"],
        answer: 1 // To share stateful logic between components
    },

    // REACT FUNDAMENTALS (15-24)
    {
        question: "JSX stands for:",
        options: ["JavaScript XML", "JSON Syntax Extension", "JavaScript Syntax X", "JQuery Simple XML"],
        answer: 0 // JavaScript XML
    },
    {
        question: "What is the name of the tool used to compile JSX into regular JavaScript?",
        options: ["Webpack", "Babel", "ESLint", "NPM"],
        answer: 1 // Babel
    },
    {
        question: "In React, how do you prevent the default action of an event?",
        options: ["event.stop()", "event.preventDefault()", "event.stopPropagation()", "event.cancel()"],
        answer: 1 // event.preventDefault()
    },
    {
        question: "Which method is called first when a component is mounted (in a class component)?",
        options: ["componentDidMount", "render", "constructor", "getDerivedStateFromProps"],
        answer: 2 // constructor (though `render` is usually the first *React* method called after the constructor)
    },
    {
        question: "What is a 'Pure Component' in React?",
        options: ["A component that only renders once", "A component that performs a shallow comparison of props and state", "A function that returns JSX", "A component that uses only Hooks"],
        answer: 1 // A component that performs a shallow comparison of props and state
    },
    {
        question: "What are 'Keys' primarily used for when rendering lists in React?",
        options: ["Styling list items", "Providing unique IDs to the browser", "Helping React identify which items have changed, been added, or removed", "Accessibility purposes"],
        answer: 2 // Helping React identify which items have changed, been added, or removed
    },
    {
        question: "In a class component, which method handles state updates?",
        options: ["this.updateState()", "this.setState()", "this.changeState()", "this.setNewState()"],
        answer: 1 // this.setState()
    },
    {
        question: "What is 'lifting state up' in React?",
        options: ["Moving state to a global store like Redux", "Refactoring state to be managed by the closest common ancestor component", "Using the `useContext` hook", "Using controlled components"],
        answer: 1 // Refactoring state to be managed by the closest common ancestor component
    },
    {
        question: "When passing a function as a prop, how should you ensure the 'this' context is correct?",
        options: ["Using only arrow functions", "Using the `.bind()` method or an arrow function in the class constructor/definition", "It's automatically correct", "You can't pass functions as props"],
        answer: 1 // Using the `.bind()` method or an arrow function...
    },
    {
        question: "What does the term 'Controlled Component' refer to?",
        options: ["A component that controls another component's state", "An input form element whose value is controlled by React state", "A component that is only rendered once", "A component that uses only props"],
        answer: 1 // An input form element whose value is controlled by React state
    },

    // JS/ES6 FUNDAMENTALS (25-34)
    {
        question: "Which ES6 feature is commonly used for passing an unknown number of arguments to a function?",
        options: ["Spread operator", "Rest parameter", "Destructuring", "Template literal"],
        answer: 1 // Rest parameter
    },
    {
        question: "What is the output of `console.log(typeof NaN)`?",
        options: ["'number'", "'NaN'", "'undefined'", "'string'"],
        answer: 0 // 'number'
    },
    {
        question: "What is the difference between `let` and `const`?",
        options: ["`let` is function-scoped, `const` is block-scoped", "`const` variables cannot be reassigned", "`let` cannot be initialized without a value", "No practical difference"],
        answer: 1 // `const` variables cannot be reassigned
    },
    {
        question: "What does the `...` syntax represent in the following: `const newArray = [...oldArray, 5]`?",
        options: ["Rest parameter", "Destructuring assignment", "Spread operator", "Array concatenation"],
        answer: 2 // Spread operator
    },
    {
        question: "Which built-in JavaScript method is used to loop over an array and return a new array?",
        options: ["forEach()", "filter()", "map()", "reduce()"],
        answer: 2 // map()
    },
    {
        question: "In JavaScript, what is a closure?",
        options: ["A way to close a function after it runs", "A function having access to its parent scope after the parent function has closed", "An alternative to the switch statement", "A type of object that holds key-value pairs"],
        answer: 1 // A function having access to its parent scope...
    },
    {
        question: "How do you access the value of a property named 'key' inside an object named 'obj'?",
        options: ["obj.key", "obj['key']", "Both of the above", "obj->key"],
        answer: 2 // Both of the above
    },
    {
        question: "Which operator checks both value and type in JavaScript?",
        options: ["==", "===", "!=", "!=="],
        answer: 1 // ===
    },
    {
        question: "What is the maximum number of `catch` blocks allowed in a single `try...catch` statement?",
        options: ["One", "Two", "Three", "Unlimited"],
        answer: 0 // One
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["Symbol", "Undefined", "Float", "BigInt"],
        answer: 2 // Float (It's a subtype of 'number')
    },

    // ADVANCED REACT/STATE MANAGEMENT (35-50)
    {
        question: "What is the purpose of the optional second argument in `setState` (in class components or legacy function calls)?",
        options: ["To force a re-render", "A callback function executed after state is updated", "The new value for the state", "The previous state object"],
        answer: 1 // A callback function executed after state is updated
    },
    {
        question: "In the virtual DOM, what is the process of comparing the new tree with the previous tree called?",
        options: ["Remounting", "Reconciliation", "Rendering", "Referencing"],
        answer: 1 // Reconciliation
    },
    {
        question: "What is the term for a component that only handles presentation and receives data via props?",
        options: ["Stateful Component", "Higher-Order Component", "Presentational/Dumb Component", "Container Component"],
        answer: 2 // Presentational/Dumb Component
    },
    {
        question: "What does HOC stand for?",
        options: ["Hyper-Order Component", "High-Order Callback", "Higher-Order Component", "HTML Output Controller"],
        answer: 2 // Higher-Order Component
    },
    {
        question: "What is the correct way to conditionally render an element in JSX?",
        options: ["Using an `if/else` statement inside the return block", "Using a `for` loop", "Using the Ternary Operator or Short-Circuiting (&&)", "Using the `when` keyword"],
        answer: 2 // Using the Ternary Operator or Short-Circuiting (&&)
    },
    {
        question: "Which tool is commonly used for managing complex global state in large React applications?",
        options: ["Axios", "Redux (or similar state managers)", "JQuery", "Babel"],
        answer: 1 // Redux (or similar state managers)
    },
    {
        question: "What is the primary benefit of using fragments (`<>...</>`) in React?",
        options: ["To apply global styles", "To avoid adding extra nodes to the DOM", "To increase component speed", "To manage component lifecycle"],
        answer: 1 // To avoid adding extra nodes to the DOM
    },
    {
        question: "Which lifecycle phase is where you would typically clean up subscriptions or event listeners (using `useEffect` cleanup)?",
        options: ["Mounting", "Updating", "Unmounting", "Rendering"],
        answer: 2 // Unmounting
    },
    {
        question: "What is the output of this JSX: `<div>{'2' + 2}</div>`?",
        options: ["4", "22", "Error", "Undefined"],
        answer: 1 // 22 (String concatenation)
    },
    {
        question: "How do you access a variable named 'count' inside the JSX of a functional component?",
        options: ["{count}", "$count", "this.count", "{{ count }}"],
        answer: 0 // {count}
    },
    {
        question: "What must be done to retrieve the value from a `useRef` hook?",
        options: ["Call the hook again", "Access the `.value` property", "Access the `.current` property", "Pass the ref to a selector function"],
        answer: 2 // Access the `.current` property
    },
    {
        question: "Which method is used in a Redux reducer to ensure immutability when updating state?",
        options: ["Object.assign()", "Directly modifying the state object", "The Spread Operator (`...`)", "The `splice` method"],
        answer: 2 // The Spread Operator (...)
    },
    {
        question: "To prevent a component from re-rendering when its props haven't changed, you can wrap it in:",
        options: ["React.Component", "React.Fragment", "React.memo", "React.context"],
        answer: 2 // React.memo
    },
    {
        question: "Where should you call the `useState` hook?",
        options: ["Inside event handlers", "Inside loops or nested functions", "At the top level of a functional component", "Inside conditional statements"],
        answer: 2 // At the top level of a functional component
    },
    {
        question: "What is 'prop drilling'?",
        options: ["A technique to optimize rendering", "Passing data through several layers of components to reach a deeply nested child", "A specific hook usage", "A method for debugging props"],
        answer: 1 // Passing data through several layers of components...
    },
    {
        question: "Which hook can be used to manually force a component re-render (though generally discouraged)?",
        options: ["useForceUpdate (not a standard hook)", "useState (by setting state to a new object)", "useLayoutEffect", "useReducer (by dispatching an action)"],
        answer: 1 // useState (by setting state to a new object) - this is the most common way to *simulate* a force update.
    }
];