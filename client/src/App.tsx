import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import type { Card } from "./types/card";
import { fetchCards, deleteCard } from "./api/cards";

function App() {
  const queryClient = useQueryClient();

  const { data: cards = [] } = useQuery<Card[]>({
    queryKey: ["cards"],
    queryFn: fetchCards,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          <BoardColumn
            cards={cards}
            onDelete={(id) => deleteMutation.mutate(id)}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
