# =========================================
# CONFIGURAÇÕES DA API OPENAI
# =========================================
OPENAI_API_KEY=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
OPENAI_MODEL=gpt-3.5-turbo
# Opções: gpt-3.5-turbo, gpt-4, gpt-4-turbo-preview
MAX_TOKENS=500
TEMPERATURE=0.7
# Temperatura: 0.1 (mais focado) a 1.0 (mais criativo)

# =========================================
# CONFIGURAÇÕES DO SERVIDOR
# =========================================
PORT=3000
NODE_ENV=development
# Opções: development, production, test

# =========================================
# CONFIGURAÇÕES DE SEGURANÇA
# =========================================
FRONTEND_URL=http://localhost:3000
# URL do seu frontend (para CORS)
JWT_SECRET=seu_jwt_secret_super_secreto_aqui
SESSION_SECRET=sua_session_secret_aqui

# =========================================
# CONFIGURAÇÕES DE RATE LIMITING
# =========================================
RATE_LIMIT_WINDOW=900000
# 15 minutos em milissegundos
RATE_LIMIT_MAX=100
# Máximo de requests por janela

# =========================================
# CONFIGURAÇÕES DE LOG
# =========================================
LOG_LEVEL=info
# Opções: error, warn, info, debug
LOG_FILE=logs/gideon.log

# =========================================
# CONFIGURAÇÕES DE BANCO DE DADOS (OPCIONAL)
# =========================================
# Para futuras implementações
DATABASE_URL=mongodb://localhost:27017/gideon
REDIS_URL=redis://localhost:6379

# =========================================
# CONFIGURAÇÕES PERSONALIZADAS GIDEON
# =========================================
GIDEON_PERSONALITY_MODE=formal
# Opções: formal, casual, technical
CONVERSATION_MEMORY_LIMIT=20
# Número máximo de mensagens no histórico
AUTO_CLEAR_CONVERSATIONS=true
# Limpar conversas antigas automaticamente

# =========================================
# CONFIGURAÇÕES DE PERFORMANCE
# =========================================
REQUEST_TIMEOUT=30000
# Timeout em milissegundos
MAX_REQUEST_SIZE=10mb
# Tamanho máximo do body da requisição

# =========================================
# CONFIGURAÇÕES DE MONITORAMENTO
# =========================================
ENABLE_METRICS=true
HEALTH_CHECK_INTERVAL=300000
# 5 minutos em milissegundos