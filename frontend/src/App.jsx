import { Route, Routes, Navigate } from "react-router-dom";
import Chats from "./pages/Chats.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NewChat from "./components/miscellaneous/NewChat.jsx";
import PrivateChat from "./components/miscellaneous/PrivateChat.jsx";
import PublicChat from "./components/miscellaneous/PublicChat.jsx";

function App() {

  const isAuth = () => {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    return Boolean(user?.token);
  };

  const ProtectedRoute = ({ children }) => {
    return isAuth() ? children : <Navigate to="/login" replace />;
  };

  return (
    <div className="App">

      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>

        <Route path="/" element={<Navigate to="/chats" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/new-chat" element={<NewChat />} />
        <Route path="/private-chat" element={<PrivateChat />} />
        <Route path="/public-chat" element={<PublicChat />} />

        <Route
          path="/chats"
          element={
            <ProtectedRoute>
              <Chats />
            </ProtectedRoute>
          }
        />

      </Routes>
    </div>
  );
}

export default App;
