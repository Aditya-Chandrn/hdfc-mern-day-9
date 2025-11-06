import React from "react";

const Input = ({
  value,
  onChange,
  name,
  title = "",
  type = "text",
  placeholder = "",
}) => {
  return (
    <label className="font-medium flex flex-col gap-1 w-full">
      {title}
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={typeof value === "object" ? value[name] : value}
        onChange={onChange}
        className="border-1 border-neutral-600 outline-0 rounded px-3 py-1.5 text-lg font-normal focus:ring-1 w-full"
      />
    </label>
  );
};

export default Input;
