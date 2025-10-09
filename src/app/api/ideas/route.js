import { readIdeas, writeIdeas } from "../../../../lib/db";

export async function GET() {
  const ideias = await readIdeas();
  return new Response(JSON.stringify(ideias), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}

export async function POST(request) {
  const body = await request.json();
  const ideias = await readIdeas();

  const novaIdeia = {
    id: Date.now(),
    titulo: body.titulo,
    descricao: body.descricao
  };

  ideias.push(novaIdeia);
  await writeIdeas(ideias);

  return new Response(JSON.stringify(novaIdeia), {
    status: 201,
    headers: { "Content-Type": "application/json" }
  });
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = parseInt(searchParams.get("id"));
  const ideias = await readIdeas();

  const updated = ideias.filter(idea => idea.id !== id);
  await writeIdeas(updated);

  return new Response(null, { status: 204 });
}

export async function PUT(request) {
  const body = await request.json();
  const ideias = await readIdeas();

  const index = ideias.findIndex(i => i.id === body.id);
  if (index !== -1) {
    ideias[index] = { id: body.id, titulo: body.titulo, descricao: body.descricao };
    await writeIdeas(ideias);

    return new Response(JSON.stringify(ideias[index]), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  return new Response(JSON.stringify({ error: "Ideia não encontrada" }), { status: 404 });
}
