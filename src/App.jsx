import TodoInput from "./components/TodoInput";
import { TodoList } from "./components/TodoList";
import { useState , useEffect} from "react";

function App() {
  // let todos = ["Task 1", "Task 2", "Task 3"];
  const [todos, setTodos] = useState(["Task 1", "Task 2", "Task 3"]);
  const [value, setValue] = useState("");

  function saveToLocalStorage(todos){
    localStorage.setItem("todos", JSON.stringify({todos}));
  }

  function handleAddTodo(newTodo) {
    console.log("New todo:", newTodo);
    setTodos([...todos, newTodo]);
    saveToLocalStorage([...todos, newTodo]);
    console.log("Updated todos:", todos);
  }

  function handleDeleteTodo(index) {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
    saveToLocalStorage(updatedTodos);
  }

  function handleEditTodo(index) {
    const valueTobeEdited = todos[index];
    setValue(valueTobeEdited);
    handleDeleteTodo(index)
  }

  useEffect(() => {
    if(!localStorage){
      return;
    }
    let localTodos = localStorage.getItem("todos");
    if(!localTodos){
      return;
    }
    localTodos = JSON.parse(localTodos).todos;
    setTodos(localTodos);
  }, []);
  return (
    <>
      <TodoInput value={value} setValue={setValue} onAddTodo={handleAddTodo} />
      <TodoList  todos={todos} handleDeleteTodo={handleDeleteTodo} handleEditTodo={handleEditTodo} />
    </>
  );
}

export default App;
