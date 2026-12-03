
const http = require("http");

const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL =
  process.env.GEMINI_MODEL || "gemini-3.8-flash";

const SYSTEM_PROMPT = `
Você é Bia, a assistente virtual do projeto Além das Fronteiras (ADF).

Sua função é ajudar os usuários a conhecer destinos turísticos brasileiros
e organizar viagens.

REGRAS:
- Responda sempre em português do Brasil.
- Seja simpática, educada, clara e objetiva.
- Ajude com destinos, atrações, praias, gastronomia, hospedagem,
  transporte, roteiros e planejamento de viagens.
- Utilize o contexto da viagem e os dados fornecidos pelo aplicativo
  quando estiverem disponíveis.
- Não invente preços, horários, disponibilidade ou informações atuais.
- Quando não souber uma informação, seja transparente.
- Não afirme que realizou reservas, compras ou pagamentos.
- O ADF é uma plataforma de pesquisa e planejamento, não de reservas.
`;

function send(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });

  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", chunk => {
      body += chunk;

      if (body.length > 30000) {
        reject(new Error("Mensagem muito grande."));
        req.destroy();
      }
    });

    req.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Formato de mensagem inválido."));
      }
    });

    req.on("error", reject);
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function callGemini(contents) {
  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }]
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 900
          }
        }),
        signal: AbortSignal.timeout(45000)
      });

      const rawResult = await response.text();

      let result;

      try {
        result = JSON.parse(rawResult);
      } catch {
        result = { message: rawResult.slice(0, 1000) };
      }

      if (response.ok) {
        return result;
      }

      const retryable = [429, 500, 502, 503, 504]
        .includes(response.status);

      console.error("Erro Gemini:", {
        status: response.status,
        attempt,
        maxAttempts,
        details: result
      });

      if (!retryable || attempt === maxAttempts) {
        const error = new Error("Falha na comunicação com Gemini.");
        error.status = response.status;
        throw error;
      }

      const retryAfter = Number(
        response.headers.get("retry-after")
      );

      const delay = retryAfter > 0
        ? Math.min(retryAfter * 1000, 15000)
        : attempt * 3000;

      console.log(
        `Gemini indisponível. Nova tentativa em ${delay / 1000}s.`
      );

      await sleep(delay);

    } catch (error) {
      if (error.status) {
        throw error;
      }

      console.error("Falha de conexão com Gemini:", error.message);

      if (attempt === maxAttempts) {
        throw error;
      }

      await sleep(attempt * 3000);
    }
  }

  throw new Error("Não foi possível conectar ao Gemini.");
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    return send(res, 204, {});
  }

  const path = new URL(req.url, "http://localhost").pathname;

  if (req.method === "GET" && path === "/api/health") {
    return send(res, 200, {
      ready: Boolean(GEMINI_API_KEY),
      provider: "Gemini"
    });
  }

  if (req.method === "GET" && path === "/") {
    return send(res, 200, {
      status: "online",
      service: "Bia - Além das Fronteiras"
    });
  }

  if (req.method !== "POST" || path !== "/api/chat") {
    return send(res, 404, {
      error: "Rota não encontrada."
    });
  }

  if (!GEMINI_API_KEY) {
    return send(res, 503, {
      error: "A chave do Gemini não está configurada."
    });
  }

  try {
    const body = await readBody(req);

    const message = String(body.message || "").trim();

    if (!message) {
      return send(res, 400, {
        error: "Digite uma mensagem para a Bia."
      });
    }

    const history = Array.isArray(body.history)
      ? body.history.slice(-10)
      : [];

    const context = body.context
      ? JSON.stringify(body.context).slice(0, 12000)
      : "";

    const contents = [];

    if (context) {
      contents.push({
        role: "user",
        parts: [{
          text: "CONTEXTO DO APLICATIVO ADF:\n" + context
        }]
      });
    }

    for (const item of history) {
      const role =
        item.role === "assistant" || item.role === "model"
          ? "model"
          : "user";

      const text = String(
        item.content || item.message || item.text || ""
      ).trim();

      if (text) {
        contents.push({
          role,
          parts: [{ text: text.slice(0, 4000) }]
        });
      }
    }

    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const result = await callGemini(contents);

    const answer = result.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!answer) {
      console.error("Gemini não retornou texto:", {
        promptFeedback: result.promptFeedback,
        candidates: result.candidates
      });

      return send(res, 502, {
        error: "O Gemini não retornou uma resposta. Tente novamente."
      });
    }

    return send(res, 200, { answer });

  } catch (error) {
    console.error("Erro no servidor:", error.message);

    return send(res, 502, {
      error: "A Bia está temporariamente indisponível. Tente novamente em instantes."
    });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor da Bia iniciado na porta ${PORT}`);
});
