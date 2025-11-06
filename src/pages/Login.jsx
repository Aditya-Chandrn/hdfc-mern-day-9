import React, { useState } from "react";
import { loginApiCall } from "@/apiCalls/authApiCalls";
import Input from "@/components/Input";

const Login = ({ setIsLoggedIn }) => {
  const [user, setUser] = useState({ email: "", password: "" });
  const [message, setMessage] = useState({ text: "", success: true });

  function handleChange(e) {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmission(e) {
    e.preventDefault();
    if (!user.email || !user.password) return;

    const result = await loginApiCall(user);
    setMessage({ text: result.message, success: result.status });
    if (result.status) {
      setTimeout(() => {
        setIsLoggedIn(true);
      }, 1000);
    }
  }

  return (
    <form className="w-120 mx-auto my-0 mt-60 flex flex-col gap-5 border-1 shadow-2xl shadow-zinc-300 py-10 px-12 rounded-lg">
      <h1 className="text-4xl font-bold">Login</h1>
      <div
        className={`${
          message.success ? "text-green-600" : "text-red-600"
        } h-8 font-medium text-lg`}
      >
        {message.text}
      </div>
      <Input
        value={user}
        type="email"
        name="email"
        title="Email"
        onChange={handleChange}
      />
      <Input
        value={user}
        type="password"
        name="password"
        title="Password"
        onChange={handleChange}
      />
      <div className="flex justify-end w-full pt-5">
        <button
          type="submit"
          onClick={handleSubmission}
          className="bg-black text-white font-medium w-fit px-4 py-1.5 rounded"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default Login;
