import { useState } from "react";
import styles from "./Addtodo.module.css";

function AddTodo({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };

  const handleDateChange = (event) => {
    setDueDate(event.target.value);
  };

  const handleAddButtonClicked = () => {
    const trimmedName = todoName?.trim();
    if (!trimmedName) {
      return;
    }

    onNewItem(trimmedName, dueDate);
    setDueDate("");
    setTodoName("");
  };

  return (
    <form
      className={styles.addForm}
      onSubmit={(event) => {
        event.preventDefault();
        handleAddButtonClicked();
      }}
    >
      <div className={styles.field}>
        <input
          type="text"
          placeholder="What do you want to do?"
          value={todoName}
          onChange={handleNameChange}
        />
      </div>

      <div className={styles.field}>
        <input type="date" value={dueDate} onChange={handleDateChange} />
      </div>

      <button type="submit" className={styles.addButton}>
        Add task
      </button>
    </form>
  );
}

export default AddTodo;