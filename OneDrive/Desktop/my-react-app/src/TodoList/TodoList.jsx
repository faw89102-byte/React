import Todo from "./Todo";

function TodoList() {
  const data = [
    {
      id: 1,
      text: "Belajar HTML",
      isCompleted: false,
    },
    {
      id: 2,
      text: "Belajar CSS",
      isCompleted: true,
    },
    {
      id: 3,
      text: "Belajar JS",
      isCompleted: false,
    },
    {
      id: 4,
      text: "Belajar React",
      isCompleted: true,
    },
  ];

  const datas = data.map((todo) => {
    return <Todo key={todo.id} {...todo} />;
  });
  return <ul>{datas}</ul>;
}

export default TodoList;
