import { TodosContext } from "@/utils/contexts";
import React, { useContext } from "react";

const Todo = ({ index }) => {
  const { todos, setTodos } = useContext(TodosContext);
  console.log(todos[index]);

  return <div>{todos[index].text}</div>;
};

export default Todo;
