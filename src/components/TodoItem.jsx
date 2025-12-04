import React from "react";

function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <li className="todo-item">
      <span
        className={todo.completed ? "completed" : ""}
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </span>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}

export default TodoItem;
