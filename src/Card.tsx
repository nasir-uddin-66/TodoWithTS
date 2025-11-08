import { useState } from "react";

export default function Card() {
  const [todos, setTodos] = useState<string[]>(["Eat", "Sleep", "Code"]);
  const [todo, setTodo] = useState<string>("");
  const [readItem, setReadItem] = useState<string[]>([]);

  const handleClick = (): void => {
    if (todo !== "") {
      setTodos((todos: string[]): string[] => [...todos, todo]);
      setTodo("");
    }
  };

  const handleRead = (itemToRead: string): void => {
    if (!readItem.includes(itemToRead))
      setReadItem((prev) => [...prev, itemToRead]);
    else {
      setReadItem((prevs: string[]): string[] =>
        prevs.filter((item: string) => item !== itemToRead)
      );
    }
  };

  const handleDeletion = (itemTodelete: string): void => {
    setTodos((todos: string[]): string[] =>
      todos.filter((item: string): boolean => item !== itemTodelete)
    );
  };

  return (
    <div className="card lg:card-side bg-base-100 shadow-sm max-w-2xl mx-auto mt-20">
      <figure>
        <div className="w-100 h-100 rounded bg-gray-600 p-10 overflow-y-scroll">
          <h1 className="text-center font-bold text-xl mb-3">Todo List: </h1>
          <ul className="list-disc pl-5">
            {todos.map((todo, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <li
                  className="my-3 font-bold"
                  style={
                    readItem.includes(todos[idx])
                      ? { textDecoration: "line-through black 3px" }
                      : {}
                  }
                >
                  {todo}
                </li>

                <div>
                  <button
                    className="btn btn-neutral me-1 btn-xs"
                    onClick={(): void => handleRead(todos[idx])}
                  >
                    {readItem.includes(todos[idx])
                      ? "Unmark as read"
                      : "Mark as read"}
                  </button>
                  <button
                    className="btn btn-error btn-xs"
                    onClick={() => handleDeletion(todos[idx])}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </ul>
        </div>
      </figure>
      <div className="card-body py-15 bg-gray-700">
        <h2 className="card-title h-25">Add Your Todo Here:</h2>

        <label className="floating-label my-auto">
          <span>Todo :</span>
          <input
            type="text"
            placeholder="e,g: Learn React"
            className="input input-md"
            value={todo}
            onChange={(e): void => setTodo(e.target.value)}
          />
        </label>

        <div className="card-actions justify-end mt-auto mb-4">
          <button className="btn btn-primary" onClick={handleClick}>
            Add Todo
          </button>
        </div>
      </div>
    </div>
  );
}
