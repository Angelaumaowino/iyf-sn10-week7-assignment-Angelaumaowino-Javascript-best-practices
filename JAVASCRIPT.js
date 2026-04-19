<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>To-Do App</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="container">
    <h1>To-Do List</h1>

    <form id="todo-form">
      <input type="text" id="todo-input" placeholder="Enter a task..." required />
      <button type="submit">Add</button>
    </form>

    <ul id="todo-list"></ul>
  </div>

  <script src="app.js"></script>
</body>
</html>

SYLE.css.
body {
  font-family: Arial, sans-serif;
  background: #f4f4f4;
}

.container {
  width: 400px;
  margin: 50px auto;
  background: #fff;
  padding: 20px;
  border-radius: 8px;
}

li {
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
}

.completed {
  text-decoration: line-through;
  color: gray;
}

app.js.
JAVASCRIPT.
// State
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// DOM Elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

// Save to localStorage
const saveTodos = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

// Render UI
const renderTodos = () => {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${todo.completed ? "completed" : ""}">
        ${todo.text}
      </span>
      <div>
        <button onclick="toggleTodo(${index})">✔</button>
        <button onclick="deleteTodo(${index})">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
};

// Add Todo
const addTodo = (text) => {
  todos.push({ text, completed: false });
  saveTodos();
  renderTodos();
};

// Toggle Todo
const toggleTodo = (index) => {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
};

// Delete Todo
const deleteTodo = (index) => {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
};

// Event Listener
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(input.value.trim());
  input.value = "";
});

// Initial Load
renderTodos()

README.md
markdown.
# To-Do App

## Features
- Add tasks
- Mark tasks as complete
- Delete tasks
- Persistent storage using localStorage

## Technologies
- HTML
- CSS
- JavaScript

## How to Run
1. Open index.html in browser
2. Start adding tasks

## Improvements
- Could add edit feature
- Could use frameworks (React)
