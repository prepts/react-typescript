import { useState, type ChangeEvent } from "react";
import { MdOutlineDownloadDone, MdDelete } from "react-icons/md";
import { GrRevert } from "react-icons/gr";
import "./App.css";
interface Todo {
  id: number;
  task: string;
  isDone: boolean;
}
function App() {
  const [task, setTask] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const handleOnchange = (e: ChangeEvent<HTMLInputElement>): void => {
    setTask(e.target.value);
  };
  const handleGo = () => {
    if (task) {
      setTodos((prevState) => [
        ...prevState,
        { id: Date.now(), task, isDone: false },
      ]);
      setTask("");
    }
  };
  const handleDone = (id: number): void => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) return { ...todo, isDone: !todo.isDone };
        return todo;
      })
    );
  };
  const handleDelete = (id: number): void => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  return (
    <div className="wrapper">
      <div className="container">
        <header className="header">Taskify</header>
        <section className="input__container">
          <input
            className="input__field"
            placeholder="Enter a task"
            value={task}
            onChange={handleOnchange}
            onKeyUp={(e) => {
              if (e.key === "Enter") {
                handleGo();
              }
            }}
          />
          <button onClick={handleGo} className="input__btn">
            {" "}
            Go{" "}
          </button>
        </section>
        <section className="todos__container">
          {todos.map((todo) => {
            return (
              <section key={todo.id} className="todo">
                <span
                  style={{
                    textDecoration: todo.isDone ? "line-through" : "none",
                  }}
                >
                  {todo.task}
                </span>
                <section className="todo__action">
                  {todo.isDone ? (
                    <GrRevert onClick={() => handleDone(todo.id)} />
                  ) : (
                    <MdOutlineDownloadDone
                      onClick={() => handleDone(todo.id)}
                    />
                  )}
                  <MdDelete onClick={() => handleDelete(todo.id)} />
                </section>
              </section>
            );
          })}
        </section>
      </div>
    </div>
  );
}

export default App;
