import "../index.css";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import TodoList from "../components/TodoList";
import { Navigate } from "react-router-dom";

import {
  createTodo,
  deleteTodoApi,
  getTodos,
  updateTodo,
} from "../api/todos";

const MIN_LENGTH = 3;
const MAX_LENGTH = 20;

function ToDoListpage() {
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");


  const queryClient = useQueryClient();
  const {
    data = [],
    isLoading,
    error: queryError,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  const createMutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      setInput("");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodoApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  const onChangeHandler = (e) => {
    setInput(e.target.value);
    setError("");
  };

  const handleAddTodo = () => {
    const value = input.trim();
    const length = value.length;

    if (length < MIN_LENGTH) {
      setError("Todo must have MIN 3 symbols!");
      return;
    }

    if (length > MAX_LENGTH) {
      setError("Todo must have MAX 20 symbols!");
      return;
    }

    createMutation.mutate({
      title: value,
      description: "",
      checked: false,
      creationDate: new Date().toLocaleDateString(),
    });
  };

  const deleteTodo = (id) => {
    deleteMutation.mutate(id);
  };

  const onEnterHandler = (e) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  const toggleTodo = (id) => {
    const currentTodo = data.find((todo) => todo.id === id);
    if (!currentTodo) return;

    updateMutation.mutate({
      ...currentTodo,
      checked: !currentTodo.checked,
    });
  };

  const filteredTodos = data
    .filter((todo) => {
      if (filter === "active") {
        return !todo.checked;
      }

      if (filter === "completed") {
        return todo.checked;
      }

      return true;
    })
    .map((todo) => ({
      ...todo,
      name: todo.title,
      completed: todo.checked,
    }));

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (queryError) {
    return <Navigate to="/error-page" />;
  }

  return (
    <div className="container">
      <h1 className="heading">ToDo List</h1>
      <div className="counter-block">
        <h2 className="counter">{data.length}</h2>
      </div>
      <div>
        <input
          className="input"
          value={input}
          onChange={onChangeHandler}
          onKeyDown={onEnterHandler}
          placeholder="Enter todo..."
        />

        <button className="add-button" onClick={handleAddTodo}>
          Add Todo
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      {createMutation.isError && <p className="error">Error creating todo</p>}
      {deleteMutation.isError && <p className="error">Error deleting todo</p>}
      {updateMutation.isError && <p className="error">Error updating todo</p>}

      <select className="select" value={filter} onChange={handleFilterChange}>
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>
      {data.length === 0 && <p className="text">You don't have any tasks</p>}
      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
      />
      
    </div>
  );
}
export default ToDoListpage;
