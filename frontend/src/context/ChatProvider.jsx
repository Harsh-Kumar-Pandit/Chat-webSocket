import { useState, useEffect, useContext, createContext } from "react";
import { useNavigate } from "react-router-dom";

const ChatContext = createContext();

const ChatProvider = ({ children }) => {
  const [user, setUser] = useState();
  const navigate = useNavigate();

useEffect(() => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  setUser(userInfo);

  const publicRoutes = ["/login", "/register"];

  if (!userInfo && !publicRoutes.includes(window.location.pathname)) {
    navigate("/login", { replace: true });
  }
}, [navigate]);


  return (
    <ChatContext.Provider value={{ user, setUser }}>
      {children}
    </ChatContext.Provider>
  );
};

export const ChatState = () => {
  return useContext(ChatContext);
};

export default ChatProvider;
