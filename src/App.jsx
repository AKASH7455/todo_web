import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";

import Navbar from "./components/Navbar";
import ThemeSwitcher from "./components/ThemeSwitcher";
import TodoForm from "./components/TodoForm";
import FilterButtons from "./components/FilterButtons";
import TodoCard from "./components/TodoCard";
import FloatingButton from "./components/FloatingButton";
import EmptyState from "./components/EmptyState";

import dummyTodos from "./data/dummyTodos";

function App() {

  const [todos, setTodos] = useLocalStorage("todos", dummyTodos);

  const [filter, setFilter] = useState("all");

  const [theme, setTheme] = useLocalStorage("theme", "boys");

  const filteredTodos = todos.filter((todo) => {

    if(filter === "completed"){
      return todo.completed;
    }

    if(filter === "pending"){
      return !todo.completed;
    }

    return true;
  });

  function addTodo(text, priority){

    if(!text.trim()) return;

    const newTodo = {
      id: Date.now(),
      text,
      priority,
      completed: false
    };

    setTodos([newTodo, ...todos]);
  }

  function deleteTodo(id){

    const updatedTodos = todos.filter(
      (todo) => todo.id !== id
    );

    setTodos(updatedTodos);
  }

  function toggleTodo(id){

    const updatedTodos = todos.map((todo) => {

      if(todo.id === id){

        return {
          ...todo,
          completed: !todo.completed
        };
      }

      return todo;
    });

    setTodos(updatedTodos);
  }

  return (

    <div className={`app ${theme}`}>

      <Navbar />

      <main className="main-container">

        <ThemeSwitcher
          theme={theme}
          setTheme={setTheme}
        />

        <TodoForm addTodo={addTodo} />

        <FilterButtons
          filter={filter}
          setFilter={setFilter}
          todos={todos}
        />

        <section className="todo-list">

          {
            filteredTodos.length > 0
            ?
            filteredTodos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                deleteTodo={deleteTodo}
                toggleTodo={toggleTodo}
              />
            ))
            :
            <EmptyState />
          }

        </section>

      </main>

      <FloatingButton />

    </div>
  );
}

export default App;