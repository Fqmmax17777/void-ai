require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname)));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/chat", async (req, res) => {
  try {
    const message = String(req.body?.message || "").trim();
    if (!message) return res.status(400).json({ error: "Digite uma mensagem." });
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "A chave OPENAI_API_KEY não foi configurada no arquivo .env." });
    }
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "Você é a VOID, uma assistente útil, clara e amigável. Responda em português brasileiro, a menos que peçam outro idioma.",
      input: message
    });
    res.json({ reply: response.output_text || "Não consegui gerar uma resposta." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Falha ao consultar a IA. Verifique a chave, o acesso à API e tente novamente." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`VOID AI rodando em http://localhost:${port}`));
