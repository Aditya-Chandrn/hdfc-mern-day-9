import { addTodoApiCall } from "@/apiCalls/todoApiCalls";
import Input from "@/components/Input";
import Todo from "@/components/Todo";
import { TodosContext } from "@/utils/contexts";
import React, { useEffect, useState } from "react";

const Home = () => {
  const [todoInput, setTodoInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [message, setMessage] = useState("hello");

  async function addTodo() {
    if (!todoInput.trim()) return;

    const newTodos = setTodos((prev) => [
      ...prev,
      {
        text: todoInput.trim(),
        completed: false,
      },
    ]);
    console.log(newTodos);

    const result = await addTodoApiCall(newTodos);
    if (result.status) setTodos(newTodos);
    setMessage(result.message);
  }

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setTodos(user.todos || []);
  }, []);

  return (
    <div className="py-10 px-[10%] w-full">
      <div className="flex items-center">
        <div className="h-8">{message}</div>
      </div>
      <div className="flex w-full gap-5">
        <Input
          type="text"
          value={todoInput}
          onChange={(e) => setTodoInput(e.target.value)}
          placeholder="Add todo ..."
        />
        <button
          onClick={addTodo}
          className="bg-black text-white w-fit px-3 py-0.5 rounded text-3xl text-center"
        >
          +
        </button>
      </div>
      <TodosContext.Provider value={{ todos, setTodos }}>
        {todos.map((t, index) => (
          <Todo key={index} index={index} />
        ))}
      </TodosContext.Provider>
    </div>
  );
};

export default Home;
