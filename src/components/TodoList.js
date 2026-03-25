import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleTodo, setEditingId }) {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          setEditingId={setEditingId}
        />
      ))}
    </ul>
  );
}

export default TodoList;
