import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Header from "./Header.jsx";
import TodoList from "./TodoList/TodoList.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <container>
      <Header />
      <App />
      <TodoList />
    </container>
  </StrictMode>,
);
