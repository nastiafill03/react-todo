import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import "./index.css";
import { lazy, Suspense, useState } from "react";
import PrivateRoutes from "./components/PrivateRoutes";
import { AuthContext } from "./context/AuthContext";


const HomePage = lazy(()=>import("./pages/HomePage"));
const AboutPage = lazy(()=>import("./pages/AboutPage"));
const ToDoListpage = lazy(()=>import("./pages/ToDoListpage"));
const EditTodoPage = lazy(()=>import("./pages/EditTodoPage"));
const NotFoundPage = lazy(()=>import("./pages/NotFoundPage"));
const LogInPage = lazy(()=>import("./pages/LogInPage"));
const SignUpPage = lazy(()=>import("./pages/SignUpPage"));
const ErrorPage = lazy(() => import("./pages/ErrorPage"));


function App() {
    const getNavLinkClassName=({isActive})=>( isActive ? 'active-link' : '');
    
   const [isAuthenticated, setIsAuthenticated]=useState(
    localStorage.getItem("isAuth")==="true"
   );
  return (
    <div>
      <header className="navigation">
        <NavLink to="/" className={getNavLinkClassName}>Home</NavLink>
        <NavLink to="/todolist" className={getNavLinkClassName}>ToDo List</NavLink>
        <NavLink to="/about" className={getNavLinkClassName}>About</NavLink>
      </header>
      <main>
        <AuthContext.Provider value={{isAuthenticated, setIsAuthenticated}}>
        <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/todolist" element={
            <PrivateRoutes>
            <ToDoListpage />
            </PrivateRoutes>
            } />
          <Route path="/todolist/:id" element={
            <PrivateRoutes>
            <EditTodoPage />
            </PrivateRoutes>
            } />
          <Route path="/about" element={
            <PrivateRoutes>
            <AboutPage />
            </PrivateRoutes>
            } />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="/*" element={<Navigate to='/404' />} />
          <Route path="/login" element={<LogInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/error-page" element={<ErrorPage />} />
        </Routes>
        </Suspense>
        </AuthContext.Provider>
      </main>
    </div>
  );
}

export default App;
