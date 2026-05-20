import { useState } from "react";

function TodoForm({ addTodo }) {

  const [text, setText] = useState("");

  const [priority, setPriority] = useState("Low");

  function handleSubmit(e){

    e.preventDefault();

    addTodo(text, priority);

    setText("");
    setPriority("Low");
  }

  return (

    <form
      className="todo-form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button type="submit">
        + Add Task
      </button>

    </form>
  );
}

export default TodoForm;