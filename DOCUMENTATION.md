# Todo List App — Documentation

## Project Overview
The **React Todo List App** is a simple and modern application that allows users to **add, delete, and mark tasks as completed**.  
This project demonstrates **React component architecture, props passing, state management, and CSS styling** for a professional UI.

---

## Component Architecture

### 1. App.jsx (Parent Component)
- **Purpose:** Main component that holds the application state.  
- **Responsibilities:**
  - Maintains the **state** of the app (`todos` array and input text).  
  - Handles **functions**:  
    - `handleAdd` → adds a new todo  
    - `handleDelete` → deletes a todo  
    - `handleToggle` → toggles todo completion  
  - Passes **state and functions** to child components via **props**.

### 2. TodoList.jsx (Child Component)
- **Purpose:** Displays the list of todos.  
- **Responsibilities:**
  - Receives `todos`, `onDelete`, and `onToggle` as **props** from App.jsx.  
  - Iterates over the `todos` array and renders a **TodoItem** component for each todo.  
  - Shows a **message** if the todo list is empty.

### 3. TodoItem.jsx (Child of TodoList)
- **Purpose:** Represents a single todo item.  
- **Responsibilities:**
  - Receives `todo`, `onDelete`, and `onToggle` as **props**.  
  - Displays **todo text**.  
  - Allows **toggling** the todo between completed and incomplete.  
  - Includes a **delete button**.  
  - Designed to be **reusable** for any list of todos.

---

## Props Passing & Reusability
- **App.jsx** passes **state and handler functions** to `TodoList`.  
- **TodoList.jsx** passes **individual todo data** and functions to `TodoItem`.  
- This ensures **modular, reusable components** and a **clean separation of concerns**.

---

## Learning Outcomes
By building this project, the following skills are demonstrated:
- Understanding **React component hierarchy**.  
- Using **props to pass data and functions** between components.  
- Designing **reusable and modular components**.  
- Applying **CSS styling** for a modern and clean UI.

---

## Additional Resources
- **React Documentation:** [https://react.dev](https://react.dev)  
- **CSS Guide:** [https://developer.mozilla.org/en-US/docs/Web/CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)  
- **CSS Tricks:** [https://css-tricks.com/](https://css-tricks.com/)
