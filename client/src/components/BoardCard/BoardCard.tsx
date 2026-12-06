import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
  onDelete: (id: string) => void;
};

export function BoardCard({ id, title, isDone, onDelete }: BoardCardProps) {
  return (
    <div className={isDone ? styles.isDone : styles.card}>
      <div className={styles.content}>
        <span className={styles.title}>{title}</span>
        <button
          className={styles.deleteButton}
          type="button"
          onClick={() => onDelete(id)}
          aria-label="Удалить карточку"
        >
          ×
        </button>
      </div>
    </div>
  );
}
