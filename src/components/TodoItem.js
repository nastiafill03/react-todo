import { Fragment } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import "../index.css";

function TodoItem({ todo, deleteTodo, toggleTodo }) {
  return (
    <li className="item-block">
      <input
        className="checkbox"
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      <div className={`item ${todo.completed ? "completed" : ""}`}>
        {todo.name}
      </div>
       <Fragment>
       <Link className="delete-button"  to={`${todo.id}`}>Edit</Link>
      <button className="delete-button" onClick={() => deleteTodo(todo.id)}>
        Delete
      </button>
       </Fragment>
      
    </li>
  );
}

export default TodoItem;
