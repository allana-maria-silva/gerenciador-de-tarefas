import { useState } from "react";
import Tarefa from "./tarefa";

export default function ListaDeTarefas({
  tarefas,
  filtro,
  setFiltro,
  adicionarTarefa,
  toggleTarefa,
}) {
  const [input, setInput] = useState("");

  function handleAdd() {
    if (!input.trim()) return;

    adicionarTarefa(input);
    setInput("");
  }

  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "CONCLUIDAS") return t.concluida;
    if (filtro === "PENDENTES") return !t.concluida;
    return true;
  });

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nova tarefa"
      />

      <button onClick={handleAdd}>Adicionar</button>

      {/* FILTROS */}
      <div style={{ marginTop: 10 }}>
        <button onClick={() => setFiltro("TODAS")}>Todas</button>
        <button onClick={() => setFiltro("CONCLUIDAS")}>Concluídas</button>
        <button onClick={() => setFiltro("PENDENTES")}>Pendentes</button>
      </div>

      {/* LISTA */}
      <ul>
        {tarefasFiltradas.map((tarefa) => (
          <Tarefa key={tarefa.id} tarefa={tarefa} toggleTarefa={toggleTarefa} />
        ))}
      </ul>
    </div>
  );
}
