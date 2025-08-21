// setup.js - Script de configuração inicial
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log(`
╔══════════════════════════════════════════════╗
║        🤖 SETUP GIDEON AI BACKEND             ║
║                                              ║
║  Este script irá configurar seu backend     ║
║  da IA GIDEON com a API da OpenAI            ║
╚══════════════════════════════════════════════╝
`);

async function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setup() {
  try {
    // Verificar se .env já existe
    const envPath = path.join(__dirname, '.env');
    
    if (fs.existsSync(envPath)) {
      const overwrite = await question('\n📁 Arquivo .env já existe. Deseja sobrescrever? (s/N): ');
      if (overwrite.toLowerCase() !== 's' && overwrite.toLowerCase() !== 'sim') {
        console.log('✅ Setup cancelado. Arquivo .env mantido.');
        rl.close();
        return;
      }
    }

    console.log('\n🔑 CONFIGURAÇÃO DA API OPENAI');
    console.log('════════════════════════════');
    
    const apiKey = await question('Digite sua chave da API OpenAI: ');
    
    if (!apiKey || !apiKey.startsWith('sk-')) {
      console.log('❌ Chave da API inválida! Deve começar com "sk-"');
      rl.close();
      return;
    }

    const model = await question('Modelo OpenAI (gpt-3.5-turbo/gpt-4) [gpt-3.5-turbo]: ') || 'gpt-3.5-turbo';
    const port = await question('Porta do servidor [3000]: ') || '3000';
    const frontendUrl = await question('URL do frontend [http://localhost:3000]: ') || 'http://localhost:3000';

    console.log('\n⚙️  CONFIGURAÇÕES AVANÇADAS');
    console.log('═══════════════════════════');
    
    const maxTokens = await question('Máximo de tokens por resposta [500]: ') || '500';
    const temperature = await question('Temperatura (criatividade) [0.7]: ') || '0.7';
    const personalityMode = await question('Modo de personalidade (formal/casual/technical) [formal]: ') || 'formal';

    // Gerar secrets aleatórios
    const generateSecret = () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
      let result = '';
      for (let i = 0; i < 64; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    };

    const jwtSecret = generateSecret();
    const sessionSecret = generateSecret();

    // Criar conteúdo do .env
    const envContent = `# =========================================
# CONFIGURAÇÕES GERADAS AUTOMATICAMENTE
# Gerado em: ${new Date().toISOString()}
# =========================================

# CONFIGURAÇÕES DA API OPENAI
OPENAI_API_KEY=${apiKey}
OPENAI_MODEL=${model}
MAX_TOKENS=${maxTokens}
TEMPERATURE=${temperature}

# CONFIGURAÇÕES DO SERVIDOR
PORT=${port}
NODE_ENV=development
FRONTEND_URL=${frontendUrl}

# CONFIGURAÇÕES DE SEGURANÇA
JWT_SECRET=${jwtSecret}
SESSION_SECRET=${sessionSecret}

# CONFIGURAÇÕES DE RATE LIMITING
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100

# CONFIGURAÇÕES DE LOG
LOG_LEVEL=info
LOG_FILE=logs/gideon.log

# CONFIGURAÇÕES PERSONALIZADAS GIDEON
GIDEON_PERSONALITY_MODE=${personalityMode}
CONVERSATION_MEMORY_LIMIT=20
AUTO_CLEAR_CONVERSATIONS=true

# CONFIGURAÇÕES DE PERFORMANCE
REQUEST_TIMEOUT=30000
MAX_REQUEST_SIZE=10mb

# CONFIGURAÇÕES DE MONITORAMENTO
ENABLE_METRICS=true
HEALTH_CHECK_INTERVAL=300000
`;

    // Escrever arquivo .env
    fs.writeFileSync(envPath, envContent);

    // Criar diretório de logs
    const logsDir = path.join(__dirname, 'logs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }

    // Criar diretório public se não existir
    const publicDir = path.join(__dirname, 'public');
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    console.log('\n✅ CONFIGURAÇÃO CONCLUÍDA!');
    console.log('═══════════════════════════');
    console.log(`📁 Arquivo .env criado`);
    console.log(`📁 Diretório logs/ criado`);
    console.log(`📁 Diretório public/ criado`);
    console.log('');
    console.log('🚀 PRÓXIMOS PASSOS:');
    console.log('1. Execute: npm install');
    console.log('2. Coloque seu frontend HTML na pasta public/');
    console.log('3. Execute: npm start');
    console.log('4. Acesse: http://localhost:' + port);
    console.log('');
    console.log('🔧 Para desenvolvimento:');
    console.log('   Execute: npm run dev');
    console.log('');

  } catch (error) {
    console.error('❌ Erro durante setup:', error.message);
  } finally {
    rl.close();
  }
}

// Verificar se está sendo executado diretamente
if (require.main === module) {
  setup();
}

module.exports = { setup };