import Todo from "./Todo";

function TodoList() {
  return (
    <ul>
      <Todo text="Belajar HTML" isCompleted={true} />
      <Todo text="Belajar CSS" isCompleted={false} />
      <Todo text="Belajar JS" isCompleted={false} />
      <Todo text="Belajar React" isCompleted={true} />
    </ul>
  );
}

export default TodoList;
