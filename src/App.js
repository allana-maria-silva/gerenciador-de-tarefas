import { useState } from "react";
import ListaDeTarefas from "./ListaDeTarefas";
import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState("TODAS");

  function adicionarTarefa(nome) {
    setTarefas([...tarefas, { id: Date.now(), nome, concluida: false }]);
  }

  function toggleTarefa(id) {
    setTarefas(
      tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)),
    );
  }

  return (
    <div className="App">
      <h1>Gerenciador de Tarefas</h1>

      <ListaDeTarefas
        tarefas={tarefas}
        filtro={filtro}
        setFiltro={setFiltro}
        adicionarTarefa={adicionarTarefa}
        toggleTarefa={toggleTarefa}
      />
    </div>
  );
}

export default App;
