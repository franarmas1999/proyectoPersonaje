export default async function handler(req, res) {
  // 1. Solo aceptamos POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metodo no permitido" });
  }

  try {
    // 2. Validar el body: messages tiene que ser un array con al menos un mensaje
    const { messages } = req.body ?? {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "El mensaje no puede estar vacio" });
    }

    // 3. Simular la demora de una API real
    await new Promise((resolve) => setTimeout(resolve, 500));

    // 4. Respuesta simulada: repite el último mensaje recibido
    const lastMessage = messages[messages.length - 1];
    const reply = `[Respuesta simulada] Recibí tu mensaje: "${lastMessage.text}"`;

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Error en function:", error);
    return res.status(500).json({ error: "Error generando response" });
  }
}
