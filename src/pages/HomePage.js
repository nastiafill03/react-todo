import { Link} from "react-router-dom";


function HomePage() {
  return (
    <div className="container">
      <h1 className="heading">Home</h1>
      <div className="paragraphs">
<h2 className="heading2">Welcome to Your ToDo App</h2>
      <p className="text">Manage your tasks in a simple and clear way.
No extra features — just what you need to stay organized.</p>
      </div>
      
<h2 className="heading2">Features</h2>
<div className="features-block">
<p className="features">Add tasks</p>
<p className="features">Edit tasks</p>
<p className="features">Delete tasks</p>
<p className="features">Stay focused</p>
</div>

      <Link className="button" to='/todolist'>Start</Link>
    </div>
  );
}

export default HomePage;
