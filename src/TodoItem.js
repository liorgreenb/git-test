import React from 'react';
import './TodoItem.css';

function TodoItem({ todo, toggleComplete, deleteTodo }) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />
      <span className={todo.completed ? 'completed' : 'not-completed'}>
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>
        Delete2
      </button>
    </div>
  );
}

export default TodoItem;
