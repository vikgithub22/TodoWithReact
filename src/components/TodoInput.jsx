import { useState } from "react";
export default function TodoInput({ onAddTodo, value, setValue }) {
  const [inputValue, setInputValue] = useState(value);

  return (
    <header>
      <input
        type="text"
        placeholder="Add a new task"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={() => {
        onAddTodo(value);
        setValue("");
      }}>Add</button>
    </header>
  );
}
