import { useForm } from "react-hook-form";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { findUserByEmail } from "../api/todos";
import { AuthContext } from "../context/AuthContext";

function LogInPage() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const {setIsAuthenticated} = useContext(AuthContext);
  const onSubmit = async (data) => {
    setError("");

    try {
      const user = await findUserByEmail(data.email);

      if (user) {
        localStorage.setItem("isAuth", "true");
        localStorage.setItem("currentUser", JSON.stringify(user));
        setIsAuthenticated(true);
        navigate("/");
      } else {
        navigate("/signup", { state: data });
      }
    } catch (error) {
      navigate("/error-page");
    }
  };

  return (
    <div className="container">
      <h1 className="heading">Log In</h1>
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <input
          className="input-log"
          {...register("name")}
          placeholder="Name"
        />
        <input
          className="input-log"
          {...register("email")}
          placeholder="Email"
        />
        {error && <p className="error">{error}</p>}
        <button className="add-button" type="submit">
          Log In
        </button>
      </form>
    </div>
  );
}

export default LogInPage;
