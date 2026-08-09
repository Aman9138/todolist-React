import AppName from "./components/AppName";
 import AddTodo from "./components/AddTodo";
 import TodoItems from "./components/TodoItems";
 import WelcomeMessage from "./components/WelcomeMessage";
import "./App.css";
 import { useState } from "react";

function App() {
  const [todoItems, setTodoItems] = useState([]);

  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New Item Added: ${itemName} Date:${itemDueDate}`);
    const newTodoItems = [
      ...todoItems,
      { name: itemName, dueDate: itemDueDate },
    ];
    setTodoItems(newTodoItems);
  };

  const handleDeleteItem = (todoItemName) => {
    const newTodoItems = todoItems.filter((item) => item.name !== todoItemName);
    setTodoItems(newTodoItems);
  };

  return (
    <div className="todo-container">
      <AppName />
      <p className="subtitle">
        Capture your tasks, set deadlines, and keep your day organized with a clean,
        modern to-do experience.
      </p>

      <AddTodo onNewItem={handleNewItem} />

      {todoItems.length > 0 && (
        <p className="taskSummary">
          {todoItems.length} active task{todoItems.length > 1 ? "s" : ""}
        </p>
      )}

      {todoItems.length === 0 && <WelcomeMessage />}

      <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItem} />
    </div>
  );
}

export default App;