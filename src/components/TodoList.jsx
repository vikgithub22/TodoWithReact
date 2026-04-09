import React from "react";
import TodoCard from "./TodoCard";

export const TodoList = ({ todos , handleDeleteTodo,handleEditTodo }) => {

  return (
    <div>
      {todos.map((todo, index) => {
        return (
          <TodoCard  key={index} todo={todo} handleDeleteTodo={handleDeleteTodo} index={index} handleEditTodo={handleEditTodo} />
        );
      })}
    </div>
  );
};
