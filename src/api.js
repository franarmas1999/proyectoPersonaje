//*RECIBE HISTORIAL Y LO MANDA A FUNCION VERCEL, DEVUELVE RTA

export async function sendMessages(messages) {
  const response = await fetch("/api/function", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.error ?? "Error desconocido");
    error.status = response.status; // para poder distinguir un 429 después
    throw error;
  }

  return data.reply;
}
