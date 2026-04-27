/*

 Author: Marcos Vizio
 Email: marcosfvizio@gmail.com

 Creation Date: 2026-04-27 17:38:58
 Last Modification Date: 2026-04-27 18:08:35

 Another File Header is a Visual Studio Code extension to automatically or by command insert a header to your files.

*/

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const { text } = await req.json();

  const prompt = `
Sos un sistema de análisis de tickets empresariales.

Analizá el siguiente caso y devolvé un JSON con:
- categoria (Soporte, Ventas, Reclamo, Bug, Consulta)
- prioridad (Alta, Media, Baja)
- datos_clave (problema, sentimiento, urgencia)
- siguiente_paso

Caso:
"${text}"

Respondé SOLO en JSON válido.
`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    let result = completion.choices[0].message.content;
    result = result.replace(/```json/g, "").replace(/```/g, "").trim();

    return Response.json({ result });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}