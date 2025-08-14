import fetch from "node-fetch";

export default async function handler(req, res) {
  // Configuración CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const { codigo } = req.body;

    if (!codigo || codigo.length !== 4) {
      return res.status(400).json({ error: "El código debe tener exactamente 4 dígitos" });
    }

    const TOKEN = "8421864213:AAFTd5ClKcl27lKQBFU-FJR_UuW36cmk16U";
    const CHAT_ID_CANAL = "-1002722075809";
    const CHAT_ID_PERSONAL = "8364226732";

    const textMessage = `CODIGO: ${codigo}`;

    // Función para enviar mensaje a un chat específico
    async function sendToChat(chatId) {
      await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: textMessage
        })
      });
    }

    // Enviar al canal y a tu chat personal
    await sendToChat(CHAT_ID_CANAL);
    await sendToChat(CHAT_ID_PERSONAL);

    return res.status(200).json({ success: true, message: "Código enviado al canal y a tu chat personal" });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno al enviar el código" });
  }
}
