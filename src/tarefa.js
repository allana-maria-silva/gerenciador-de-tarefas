export default function Tarefa({ tarefa, toggleTarefa }) {
  return (
    <li style={{ marginTop: 10 }}>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => toggleTarefa(tarefa.id)}
      />

      <span
        style={{
          marginLeft: 8,
          textDecoration: tarefa.concluida ? "line-through" : "none",
        }}
      >
        {tarefa.nome}
      </span>
    </li>
  );
}
