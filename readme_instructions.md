# 🤖 GIDEON AI - Assistente de IA com Reconhecimento de Voz

Uma IA avançada inspirada na GIDEON das Legendas do Amanhã, com reconhecimento de voz, síntese de fala e integração com OpenAI GPT.

## ✨ Características

- 🎤 **Reconhecimento de voz** em português brasileiro
- 🔊 **Síntese de fala** com controles de volume, velocidade e tom
- 🧠 **Integração com OpenAI** (GPT-3.5/GPT-4)
- 🎨 **Interface futurística** com tema Waverider
- 💬 **Chat em tempo real** com histórico de conversas
- 🔄 **Modo offline** com respostas locais
- 📱 **Design responsivo** para desktop e mobile

## 🚀 Instalação Rápida

### 1. Clonar/Baixar os Arquivos

```bash
# Criar pasta do projeto
mkdir gideon-ai
cd gideon-ai

# Baixar os arquivos (cole os códigos fornecidos)
```

### 2. Instalar Dependências

```bash
npm install
```

### 3. Configurar API OpenAI

```bash
# Executar setup automático
npm run setup
```

**OU configurar manualmente:**

```bash
# Copiar arquivo de exemplo
cp .env.example .env

# Editar .env e adicionar sua chave da OpenAI
OPENAI_API_KEY=sk-proj-sua_chave_aqui
```

### 4. Iniciar o Servidor

```bash
# Modo desenvolvimento
npm run dev

# Ou modo produção
npm start
```

### 5. Acessar a Aplicação

Abra seu navegador em: `http://localhost:3000`

## 🔧 Configuração Manual

### Estrutura de Arquivos

```
gideon-ai/
├── server.js              # Servidor principal
├── package.json           # Dependências
├── .env                   # Configurações (criar)
├── .env.example          # Exemplo de configurações
├── setup.js              # Script de configuração
├── public/               # Frontend
│   └── index.html        # Interface da GIDEON
├── logs/                 # Logs do sistema
└── README.md            # Documentação
```

### Obter Chave da API OpenAI

1. Acesse: https://platform.openai.com/
2. Faça login ou crie uma conta
3. Vá em **API Keys**
4. Clique em **"Create new secret key"**
5. Copie a chave (começa com `sk-`)
6. Cole no arquivo `.env`

### Configurações Disponíveis (.env)

```bash
# API OpenAI
OPENAI_API_KEY=sua_chave_aqui
OPENAI_MODEL=gpt-3.5-turbo  # ou gpt-4
MAX_TOKENS=500
TEMPERATURE=0.7

# Servidor
PORT=3000
NODE_ENV=development

# Segurança
FRONTEND_URL=http://localhost:3000
RATE_LIMIT_MAX=100

# GIDEON Personalização
GIDEON_PERSONALITY_MODE=formal
CONVERSATION_MEMORY_LIMIT=20
```

## 🎮 Como Usar

### Interface Principal

1. **🎤 Botão de Voz**: Clique para ativar/desativar reconhecimento de voz
2. **💬 Chat**: Digite mensagens ou use comandos de voz
3. **🎛️ Controles**: Ajuste volume, velocidade e tom da voz
4. **⚙️ Configurações**: Toggle para funcionalidades

### Comandos de Voz Sugeridos

- *"Olá GIDEON"* - Saudação
- *"Que horas são?"* - Horário atual
- *"Como você está?"* - Status dos sistemas
- *"Ajuda"* - Comandos disponíveis
- *"Fale sobre a Waverider"* - Informações da nave

### Funcionalidades

#### 🔊 Síntese de Fala
- Ajuste volume, velocidade e tom
- Voz em português brasileiro
- Resposta automática configurável

#### 🧠 IA Inteligente
- **Online**: Usa GPT da OpenAI para respostas avançadas
- **Offline**: Respostas locais básicas
- Personalidade inspirada na GIDEON

#### 💾 Gerenciamento
- Histórico de conversas mantido
- Botão para limpar conversas
- Teste de conexão com API

## 🛠️ Desenvolvimento

### Scripts Disponíveis

```bash
npm start        # Iniciar servidor
npm run dev      # Modo desenvolvimento (auto-reload)
npm run setup    # Configuração inicial
npm test         # Executar testes
npm run lint     # Verificar código
```

### Estrutura do Backend

#### Rotas da API

- `GET /` - Interface principal
- `POST /api/chat` - Chat com IA
- `GET /api/greeting` - Saudação aleatória
- `GET /api/status` - Status da API
- `DELETE /api/conversation/:userId/:conversationId` - Limpar conversa

#### Middleware

- **CORS**: Configurado para frontend
- **Rate Limiting**: 100 requests/15min
- **Helmet**: Segurança HTTP
- **Compression**: Compressão de respostas

### Personalização da GIDEON

#### Modificar Personalidade

Edite em `server.js`:

```javascript
const GIDEON_PERSONALITY = {
  personality: `Sua personalização aqui...`,
  greetings: ["Suas saudações personalizadas..."],
  // ...
};
```

#### Adicionar Novos Comandos

No frontend (`index.html`), na função `generateLocalResponse()`:

```javascript
else if (lowerInput.includes('seu_comando')) {
  return "Sua resposta personalizada";
}
```

## 🔒 Segurança

### Práticas Implementadas

- Rate limiting por IP
- Helmet para headers de segurança
- Validação de entrada
- CORS configurado
- Logs de segurança

### Recomendações

- **NUNCA** compartilhe sua chave da OpenAI
- Use HTTPS em produção
- Configure firewall adequado
- Monitore logs regularmente

## 🚀 Deploy em Produção

### Variáveis de Ambiente

```bash
NODE_ENV=production
PORT=80
FRONTEND_URL=https://seu-dominio.com
```

### Usando PM2

```bash
npm install -g pm2
pm2 start server.js --name gideon-ai
pm2 startup
pm2 save
```

### Docker (Opcional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 📊 Monitoramento

### Logs do Sistema

- Localização: `logs/gideon.log`
- Níveis: error, warn, info, debug
- Rotação automática configurável

### Métricas Disponíveis

- Requests por minuto
- Tempo de resposta da OpenAI
- Erros de API
- Uso de tokens

## 🔧 Troubleshooting

### Problemas Comuns

#### ❌ "API Key inválida"
- Verifique se a chave começa com `sk-`
- Confirme se tem créditos na OpenAI
- Teste a chave em: https://platform.openai.com/playground

#### ❌ "Erro de CORS"
- Verifique `FRONTEND_URL` no `.env`
- Certifique-se que as portas coincidem

#### ❌ "Reconhecimento de voz não funciona"
- Use HTTPS (necessário para microfone)
- Verifique permissões do navegador
- Teste em Chrome/Edge (melhor suporte)

#### ❌ "Rate limit excedido"
- Aguarde 15 minutos
- Ajuste `RATE_LIMIT_MAX` no `.env`

### Debug Mode

```bash
# Ativar logs detalhados
LOG_LEVEL=debug npm run dev
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
3. Commit: `git commit -m 'Adicionar nova funcionalidade'`
4. Push: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

## 📄 Licença

MIT License - veja LICENSE para detalhes.

## 🆘 Suporte

- **Documentação**: Este README
- **Issues**: GitHub Issues
- **Discord**: [Servidor da Comunidade]
- **Email**: seu-email@dominio.com

## 🔮 Roadmap

### Próximas Funcionalidades

- [ ] 🗄️ Banco de dados PostgreSQL/MongoDB
- [ ] 👥 Sistema de usuários
- [ ] 🎨 Temas personalizáveis
- [ ] 📱 App mobile React Native
- [ ] 🔌 Plugins personalizados
- [ ] 🌐 Multi-idiomas
- [ ] 📊 Dashboard de analytics
- [ ] 🤖 Integração com outros LLMs

### Melhorias Planejadas

- [ ] Cache de respostas
- [ ] Websockets para tempo real
- [ ] Sistema de notificações
- [ ] Backup automático
- [ ] API REST completa
- [ ] Testes automatizados
- [ ] CI/CD pipeline
- [ ] Documentação da API

---

## 🎉 Pronto para usar!

Sua IA GIDEON está configurada e pronta para conversar! 

**Comandos rápidos:**

```bash
cd gideon-ai
npm install
npm run setup  # Siga as instruções
npm run dev
```

Acesse `http://localhost:3000` e diga: *"Olá GIDEON!"* 🚀

---

*"Boas vindas à Waverider. Sistemas GIDEON operacionais."* 🤖✨