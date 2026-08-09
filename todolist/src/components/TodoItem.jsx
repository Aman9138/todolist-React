import styles from "./Todoitem.module.css";

function TodoItem({ todoName, todoDate, onDeleteClick }) {
  return (
    <div className={styles.itemCard}>
      <div className={styles.content}>
        <span className={styles.name}>{todoName}</span>
        <span className={styles.date}>
          {todoDate ? `Due ${todoDate}` : "No due date set"}
        </span>
      </div>

      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => onDeleteClick(todoName)}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;