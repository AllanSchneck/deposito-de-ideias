"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [ideias, setIdeias] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [editId, setEditId] = useState(null);

  const carregarIdeias = () => {
    fetch("/api/ideias")
      .then(res => res.json())
      .then(data => setIdeias(data));
  };

  useEffect(() => {
    carregarIdeias();
  }, []);

  const adicionarIdeia = async () => {
    if (!titulo || !descricao) return;
    await fetch("/api/ideias", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo, descricao })
    });
    setTitulo("");
    setDescricao("");
    carregarIdeias();
  };

  const deletarIdeia = async (id) => {
    await fetch(`/api/ideias?id=${id}`, { method: "DELETE" });
    carregarIdeias();
  };

  const iniciarEdicao = (idea) => {
    setEditId(idea.id);
    setTitulo(idea.titulo);
    setDescricao(idea.descricao);
  };

  const salvarEdicao = async () => {
    await fetch("/api/ideias", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editId, titulo, descricao })
    });
    setEditId(null);
    setTitulo("");
    setDescricao("");
    carregarIdeias();
  };

  return (
    <main className="idea-container">
      <h1>💡 Depósito de Ideias</h1>

      <div>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={e => setTitulo(e.target.value)}
        />
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
        />
        {editId ? (
          <button onClick={salvarEdicao}>Salvar</button>
        ) : (
          <button onClick={adicionarIdeia}>Adicionar</button>
        )}
      </div>

      <ul>
        {ideias.map((idea) => (
          <li key={idea.id}>
            <div>
              <strong>{idea.titulo}</strong>: {idea.descricao}
            </div>
            <div className="actions">
              <button onClick={() => iniciarEdicao(idea)}>✏️</button>
              <button onClick={() => deletarIdeia(idea.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
