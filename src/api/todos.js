
export const getTodos = async () => {
  const response = await fetch("http://localhost:3030/todos");

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }
  return response.json();
};

export const createTodo = async (newTodo) => {
  const response = await fetch("http://localhost:3030/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTodo),
  });
  if (!response.ok) {
    throw new Error("Failed to create todo");
  }
  return response.json();
};

export const deleteTodoApi = async (id) => {
  const response = await fetch(`http://localhost:3030/todos/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("failed to delete todo");
  }
  return response.json();
};

export const getTodoById = async (id) => {
  const res = await fetch(`http://localhost:3030/todos/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch todo");
  }
  return res.json();
};

export const updateTodo = async (updatedTodo) => {
  const res = await fetch(`http://localhost:3030/todos/${updatedTodo.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedTodo),
  });
  if (!res.ok) {
    throw new Error("Failed to update todo");
  }
  return res.json();
};
const API = "http://localhost:3030/users";

export const addUser = async (user)=>{
  const res = await fetch(API,{
    method:"POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  });
  return res.json();
};

export const getAllUsers = async()=>{
  const res = await fetch(API);
  return res.json();
};

export const findUserByEmail = async(email)=>{
  const res = await fetch(`http://localhost:3030/users?email=${email}`);
  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }
  const data=await res.json();
  return data[0];
};

