import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTodoById, updateTodo } from "../api/todos";
import { useState, useEffect  } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Navigate } from "react-router-dom";

function EditTodoPage() {
      const {id}=useParams();
      const navigate = useNavigate();
      const queryClient=useQueryClient();
      const updateMutation=useMutation({
        mutationFn: updateTodo,
        onSuccess: ()=>{
            queryClient.invalidateQueries({queryKey: ["todo", id]})
            queryClient.invalidateQueries({ queryKey: ["todos"] })
            navigate("/todolist")
        }

      })
      const { data, isLoading, error } = useQuery({
      queryKey: ["todo", id],
      queryFn: () => getTodoById(id),
      });
      const [title, setTitle] = useState("");
      const [description, setDescription] = useState("");

  

  useEffect(() => {
    if (data) {
      setTitle(data.title);
      setDescription(data.description);
    }
  }, [data]);
  const handleSave =()=>{
    if (!data) return;
    updateMutation.mutate({
        ...data,title,description,
    });
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <Navigate to="/error-page" />;

  return (
    <div className="container">
      <h2 className="heading">Edit Todo</h2>

      <div className="input-group">
      <label className="text-label" htmlFor="title">Title</label>
      <input
        className="edit-input"
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      /></div>

       <div className="input-group">
<label className="text-label" htmlFor="description">Description</label>
      <input
        className="edit-input"
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
      /></div>

      <div>
         <button className="save-button" onClick={handleSave}> Save </button>
         <Link className="goback-button" to="/todolist"> Go Back </ Link>
      </div>
    </div>
  );
}
export default EditTodoPage;