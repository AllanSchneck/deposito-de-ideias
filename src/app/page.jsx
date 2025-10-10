"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [ideias, setIdeias] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [editId, setEditId] = useState(null);

  // Carrega ideias do localStorage ao iniciar
  useEffect(() => {
    const dadosSalvos = localStorage.getItem("ideias");
    if (dadosSalvos) {
      setIdeias(JSON.parse(dadosSalvos));
    }
  }, []);

  // Atualiza localStorage sempre que ideias mudar
  useEffect(() => {
    localStorage.setItem("ideias", JSON.stringify(ideias));
  }, [ideias]);

  const adicionarIdeia = () => {
    if (!titulo || !descricao) return;

    const novaIdeia = {
      id: Date.now(),
      titulo,
      descricao,
    };

    setIdeias([...ideias, novaIdeia]);
    setTitulo("");
    setDescricao("");
  };

  const deletarIdeia = (id) => {
    const atualizadas = ideias.filter((ideia) => ideia.id !== id);
    setIdeias(atualizadas);
  };

  const iniciarEdicao = (idea) => {
    setEditId(idea.id);
    setTitulo(idea.titulo);
    setDescricao(idea.descricao);
  };

  const salvarEdicao = () => {
    const atualizadas = ideias.map((ideia) =>
      ideia.id === editId
        ? { ...ideia, titulo, descricao }
        : ideia
    );

    setIdeias(atualizadas);
    setEditId(null);
    setTitulo("");
    setDescricao("");
  };

  return (
    <main className="idea-container">
      <h1>💡 Depósito de Ideias </h1>

      <div>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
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
