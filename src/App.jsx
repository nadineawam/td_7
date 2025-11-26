import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import NavBar from "./components/NavBar";
import Home from "./components/Home";
import Login from "./components/Login";
import Contact from "./components/Contact";
import ListChampions from "./components/ListChampions";
import AddChampion from "./components/AddChampion";
import ProtectedRoute from "./assets/ProtectedRoute";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [redirectPath, setRedirectPath] = useState("/list");
  const handleLogin = () => {
    setIsAuthenticated(true);
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
  };
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <NavBar
          isAuthenticated={isAuthenticated}
          onLogout={handleLogout}
        />
      ),
      children: [
        { path: "/", element: <Home /> },
        { path: "/list", element: <ListChampions /> },
        {
          path: "/add",
          element: (
            <ProtectedRoute
              element={<AddChampion />}
              path="/add"
              isAuthenticated={isAuthenticated}
              setRedirectPath={setRedirectPath}
            />
          ),
        },

        {
          path: "/contact",
          element: (
            <ProtectedRoute
              element={<Contact />}
              path="/contact"
              isAuthenticated={isAuthenticated}
              setRedirectPath={setRedirectPath}
            />
          ),
        },
        {
          path: "/login",
          element: (
            <Login
              onLogin={handleLogin}
              redirectPath={redirectPath}
            />
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
