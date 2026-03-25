import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useContext } from "react";
import { addUser, findUserByEmail } from "../api/todos";
import { AuthContext } from "../context/AuthContext";


function SignUpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const {setIsAuthenticated} = useContext(AuthContext);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: location.state || {},
  });

  const onSubmit = async (data) => {
    setError("");

    const existingUser = await findUserByEmail(data.email);
    if (existingUser) {
      setError("User with this email already exists");
      return;
    }

    try {
      const newUser = await addUser(data);

      localStorage.setItem("isAuth", "true");
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setIsAuthenticated(true);
      navigate("/");
    } catch (error) {
      navigate("/error-page");
    }
  };

  return (
    <div className="container">
      <h1 className="heading">Sign Up</h1>
      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <input
          className="input-log"
          {...register("name", { required: "Enter your name" })}
          placeholder="Name"
        />
        <input
          className="input-log"
          {...register("email", { required: "Enter your email" })}
          placeholder="Email"
        />
        {error && <p>{error}</p>}

        <button className="add-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Loading..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

export default SignUpPage;
