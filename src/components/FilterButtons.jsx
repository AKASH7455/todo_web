function FilterButtons({
  filter,
  setFilter,
  todos
}) {

  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  const pending = todos.filter(
    (todo) => !todo.completed
  ).length;

  return (

    <div className="filters">

      <button
        className={filter === "all" ? "active-filter" : ""}
        onClick={() => setFilter("all")}
      >
        All {todos.length}
      </button>

      <button
        className={filter === "pending" ? "active-filter" : ""}
        onClick={() => setFilter("pending")}
      >
        Pending {pending}
      </button>

      <button
        className={filter === "completed" ? "active-filter" : ""}
        onClick={() => setFilter("completed")}
      >
        Completed {completed}
      </button>

    </div>
  );
}

export default FilterButtons;