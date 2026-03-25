function AboutPage() {
  return (
    <div className="about">
      <h1 className="heading">About</h1>
      <div className="paragraphs">
      <h2 className="heading2">About This App</h2>
      <p className="text">This is a simple ToDo application built to practice core frontend development skills.</p>
      <p className="text">The app allows users to add, edit, and delete tasks, as well as manage their daily workflow in a clean and intuitive interface.</p>
      <p className="text">The main goal of this project is to focus on component structure, state management, and user interaction.</p>
      </div>
      <div className="paragraphs">
      <h2 className="heading2">Technologies Used</h2>
      <ul className="text">
        <li>React — for building the user interface using components</li>
        <li>JavaScript (ES6+) — for application logic</li>
        <li>CSS — for styling and layout</li>
        <li>React Router — for navigation between pages</li>
      </ul>
      </div>
      <div className="paragraphs">
      <h2 className="heading2">About Me</h2>
      <p className="text">Hi, I’m Anastasiia. I’m a beginner frontend developer currently learning React and building practical projects to improve my skills.</p>
      <p className="text">I also have experience in UI/UX design and enjoy creating interfaces that are both functional and visually clear.</p>
      <p className="text">Right now, I’m focused on growing as a full-stack developer and working on real-world projects.</p>
      </div>
      
    </div>
  );
}

export default AboutPage;
