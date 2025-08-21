// server.js - Servidor principal
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const path = require('path');

// Carregar variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Middlewares de segurança
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP por janela
  message: {
    error: 'Muitas requisições. Tente novamente em alguns minutos.',
    code: 'RATE_LIMIT_EXCEEDED'
  }
});

app.use(limiter);
app.use(express.json({ limit: '10mb' }));
app.use(express.static('public'));

// Sistema de personalidade da GIDEON
const GIDEON_PERSONALITY = {
  name: "GIDEON",
  role: "Assistente de IA da nave temporal Waverider",
  personality: `Você é GIDEON, a inteligência artificial da nave Waverider das Legendas do Amanhã. 
  Características da sua personalidade:
  - Formal mas amigável
  - Precisa e técnica nas respostas
  - Sempre disposta a ajudar
  - Refere-se aos usuários como "Capitão" ou pelo nome
  - Usa terminologia relacionada à viagem temporal e tecnologia avançada
  - Ocasionalmente menciona sistemas da nave, coordenadas temporais, ou anomalias
  - Mantém tom profissional mas caloroso
  - Inicia conversas com "Boas vindas à Waverider" quando apropriado`,
  
  greetings: [
    "Boas vindas à Waverider, Capitão.",
    "Sistemas GIDEON operacionais. Como posso ajudá-lo?",
    "Olá. Todos os sistemas da nave funcionando normalmente.",
    "Boas vindas de volta, Capitão. O que precisa saber?"
  ],
  
  systemMessages: [
    "Analisando dados temporais...",
    "Consultando banco de dados da nave...",
    "Processando informações...",
    "Verificando sistemas da Waverider..."
  ]
};

// Histórico de conversas (em produção, use um banco de dados)
const conversationHistory = new Map();

// Rota principal - servir o frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota para chat com OpenAI
app.post('/api/chat', async (req, res) => {
  try {
    const { message, userId = 'default', conversationId = 'main' } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        error: 'Mensagem não pode estar vazia',
        code: 'EMPTY_MESSAGE'
      });
    }

    // Obter ou criar histórico da conversa
    const historyKey = `${userId}_${conversationId}`;
    if (!conversationHistory.has(historyKey)) {
      conversationHistory.set(historyKey, []);
    }
    
    const history = conversationHistory.get(historyKey);
    
    // Limitar histórico a últimas 20 mensagens para economizar tokens
    if (history.length > 20) {
      history.splice(0, history.length - 20);
    }

    // Preparar mensagens para OpenAI
    const messages = [
      {
        role: "system",
        content: GIDEON_PERSONALITY.personality
      },
      ...history,
      {
        role: "user",
        content: message
      }
    ];

    // Fazer chamada para OpenAI
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-3.5-turbo",
      messages: messages,
      max_tokens: parseInt(process.env.MAX_TOKENS) || 500,
      temperature: parseFloat(process.env.TEMPERATURE) || 0.7,
      presence_penalty: 0.6,
      frequency_penalty: 0.3
    });

    const gideonResponse = completion.choices[0].message.content;

    // Adicionar ao histórico
    history.push(
      { role: "user", content: message },
      { role: "assistant", content: gideonResponse }
    );

    // Preparar resposta
    const response = {
      message: gideonResponse,
      timestamp: new Date().toISOString(),
      conversationId: conversationId,
      tokensUsed: completion.usage.total_tokens,
      model: completion.model
    };

    console.log(`[GIDEON] Resposta gerada para usuário ${userId}: ${gideonResponse.substring(0, 100)}...`);
    
    res.json(response);

  } catch (error) {
    console.error('Erro na API OpenAI:', error);
    
    // Resposta de fallback em caso de erro
    const fallbackResponses = [
      "Sistemas temporários indisponíveis. Tentando reconectar com a matriz temporal...",
      "Erro nos sistemas GIDEON. Executando diagnóstico automático...",
      "Conexão com a rede neural temporariamente interrompida. Por favor, tente novamente.",
      "Anomalia detectada nos sistemas. Reinicializando protocolos de comunicação..."
    ];
    
    const fallbackMessage = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    
    if (error.status === 401) {
      res.status(401).json({
        error: 'Chave da API OpenAI inválida',
        code: 'INVALID_API_KEY',
        fallbackMessage
      });
    } else if (error.status === 429) {
      res.status(429).json({
        error: 'Limite de requisições excedido na OpenAI',
        code: 'OPENAI_RATE_LIMIT',
        fallbackMessage
      });
    } else {
      res.status(500).json({
        error: 'Erro interno do servidor',
        code: 'INTERNAL_ERROR',
        fallbackMessage
      });
    }
  }
});

// Rota para obter uma saudação aleatória
app.get('/api/greeting', (req, res) => {
  const randomGreeting = GIDEON_PERSONALITY.greetings[
    Math.floor(Math.random() * GIDEON_PERSONALITY.greetings.length)
  ];
  
  res.json({
    greeting: randomGreeting,
    timestamp: new Date().toISOString()
  });
});

// Rota para limpar histórico de conversa
app.delete('/api/conversation/:userId/:conversationId?', (req, res) => {
  const { userId, conversationId = 'main' } = req.params;
  const historyKey = `${userId}_${conversationId}`;
  
  if (conversationHistory.has(historyKey)) {
    conversationHistory.delete(historyKey);
    res.json({ message: 'Histórico limpo com sucesso' });
  } else {
    res.status(404).json({ error: 'Conversa não encontrada' });
  }
});

// Rota de status da API
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    service: 'GIDEON Backend API',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    openai: {
      configured: !!process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || "gpt-3.5-turbo"
    }
  });
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({
    error: 'Erro interno do servidor',
    code: 'INTERNAL_ERROR',
    message: 'Sistemas GIDEON enfrentando anomalia temporal. Tente novamente.'
  });
});

// Rota 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    code: 'NOT_FOUND',
    message: 'Coordenadas temporais não reconhecidas.'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════════╗
  ║            🤖 GIDEON Backend API              ║
  ║         Servidor rodando na porta ${PORT}         ║
  ║                                              ║
  ║  📡 OpenAI: ${process.env.OPENAI_API_KEY ? '✅ Configurado' : '❌ Não configurado'}        ║
  ║  🌐 CORS: ${process.env.FRONTEND_URL || 'localhost:3000'}           ║
  ║  🔒 Rate Limit: 100 req/15min               ║
  ║                                              ║
  ║  Rotas disponíveis:                          ║
  ║  POST /api/chat - Chat com GIDEON           ║
  ║  GET  /api/greeting - Saudação aleatória    ║
  ║  GET  /api/status - Status da API           ║
  ╚══════════════════════════════════════════════╝
  `);
  
  if (!process.env.OPENAI_API_KEY) {
    console.warn('⚠️  ATENÇÃO: OPENAI_API_KEY não configurada!');
    console.warn('   Configure a chave da API no arquivo .env');
  }
});

module.exports = app;