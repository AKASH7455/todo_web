function TodoCard({
  todo,
  deleteTodo,
  toggleTodo
}) {

  return (

    <div className="todo-card">

      <div className="todo-left">

        <button
          className={`check-btn ${
            todo.completed ? "checked" : ""
          }`}
          onClick={() => toggleTodo(todo.id)}
        >
          ✓
        </button>

        <div>

          <h3
            className={
              todo.completed
              ? "completed-text"
              : ""
            }
          >
            {todo.text}
          </h3>

          <div className="todo-tags">

            <span className="priority-tag">
              {todo.priority}
            </span>

            <span className="status-tag">
              {
                todo.completed
                ? "Done"
                : "Pending"
              }
            </span>

          </div>

        </div>

      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTodo(todo.id)}
      >
        🗑
      </button>

    </div>
  );
}

export default TodoCard;