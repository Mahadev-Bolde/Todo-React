import { useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(["run"]);

  function handleAddTodo() {
    setTodos((prev) => [...prev, todo]);
    setTodo("");
  }

  function handleDelete(idx) {
    setTodos([...todos.filter((item, i) => idx != i && item)]);
  }

  function handleEdit(idx) {
    let newText = prompt("Enter task: ", todos[idx]);
    let newarr = todos.map((t, i) => (i == idx ? newText.trim() : t));
    setTodos(newarr);
  }

  function handleUpperCaseAll() {
    setTodos(todos.map((td) => td.toUpperCase()));
  }

  function handleUppercaseOne(idx) {
    setTodos((prevTodos) =>
      prevTodos.map((t, i) => (i == idx ? t.toUpperCase() : t)),
    );
  }
  let [allDoneClass, setAllDoneClass] = useState("");
  function markAsaDoneAll() {
    setAllDoneClass("text-gray-600");
  }

  return (
    <div className="w-full  h-screen flex flex-col items-center justify-start mt-16 gap-4">
      <div>
        <div className="flex gap-8 mb-8">
          <input
            type="text"
            placeholder="Enter Task!"
            className="bg-gray-400 outline-none rounded-lg px-8 py-2 text-black text-lg font-semibold"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <button
            className="bg-blue-500 px-8 py-2 text-white text-lg font-[500] rounded-lg cursor-pointer"
            onClick={handleAddTodo}>
            Add
          </button>
        </div>

        <div className="flex items-start flex-col">
          <h4 className="text-2xl font-extrabold mb-4">Tasks Todo</h4>
          <ul className="w-full">
            <div className="flex justify-center items-center flex-col gap-2">
              {todos.map((t, idx) => (
                <div
                  key={idx}
                  className="flex  items-center justify-between w-full text-white">
                  <li className={`text-xl  ${allDoneClass}`}>{t}</li>
                  <div className="btns flex gap-4">
                    <button
                      className="bg-green-400 text-white px-4 py-2 rounded-md cursor-pointer"
                      onClick={() => {
                        handleEdit(idx, t);
                      }}>
                      Edit
                    </button>
                    <button
                      className="bg-red-700 text-white px-4 py-2 rounded-md cursor-pointer"
                      onClick={() => {
                        handleDelete(idx);
                      }}>
                      Delete
                    </button>
                    <button
                      className="bg-gray-700 text-white px-4 py-2 rounded-md cursor-pointer"
                      onClick={() => {
                        handleUppercaseOne(idx);
                      }}>
                      UpperCase One
                    </button>
                  </div>
                </div>
              ))}
              <button
                className="bg-gray-700 text-white mt-8 px-4 py-2 rounded-md cursor-pointer"
                onClick={handleUpperCaseAll}>
                UpperCase All
              </button>
              <button
                className="bg-gray-700 text-white px-4 py-2 rounded-md cursor-pointer"
                onClick={markAsaDoneAll}>
                Mark as Done All
              </button>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Todo;
