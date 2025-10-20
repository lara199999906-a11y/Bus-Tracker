# 🚌 Bus Tracker - Rastreamento de Rotas de Ônibus

Um site simples e moderno para rastreamento de rotas de ônibus com sistema de notificações automáticas.

## ✨ Funcionalidades

- ✅ **Registro de Usuários**: Crie sua conta com nome, email e telefone
- ✅ **Gerenciamento de Rotas**: Adicione e visualize rotas de ônibus
- ✅ **Sistema de Notificações**: Receba notificações automáticas quando novas rotas são adicionadas
- ✅ **Inscrição em Rotas**: Inscreva-se nas rotas de seu interesse
- ✅ **Interface Responsiva**: Funciona perfeitamente em desktop e mobile

## 🛠️ Stack Tecnológico

- **Frontend**: HTML5, CSS3, JavaScript Vanilla
- **Backend**: Node.js + Express
- **Banco de Dados**: SQLite (sql.js)
- **API**: RESTful com CORS

## 📋 Requisitos

- Node.js 14+ 
- npm ou pnpm

## 🚀 Como Instalar Localmente

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/bus-tracker.git
cd bus-tracker
```

2. Instale as dependências:
```bash
pnpm install
# ou
npm install
```

3. Inicie o servidor:
```bash
pnpm start
# ou
npm start
```

4. Acesse no navegador:
```
http://localhost:3000
```

## 📝 Como Usar

### Registre-se
1. Preencha o formulário "Registre-se"
2. Insira seu nome, email e telefone
3. Clique em "Registrar"

### Adicione Rotas
1. Preencha o formulário "Adicionar Nova Rota"
2. Insira número, nome, origem, destino e horários
3. Clique em "Adicionar Rota"
4. **Todos os usuários serão notificados automaticamente!**

### Veja Notificações
1. Selecione seu usuário no dropdown
2. Veja todas as notificações de novas rotas
3. Notificações não lidas aparecem em destaque

### Inscreva-se em Rotas
1. Na seção "Rotas Disponíveis", clique em "Inscrever-se"
2. Acompanhe as rotas de seu interesse

## 🔌 API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/routes` | Listar todas as rotas |
| POST | `/api/routes` | Criar nova rota |
| GET | `/api/users` | Listar usuários |
| POST | `/api/users` | Registrar novo usuário |
| GET | `/api/users/:userId/notifications` | Obter notificações |
| PUT | `/api/notifications/:notificationId` | Marcar como lida |
| POST | `/api/subscriptions` | Inscrever em rota |
| GET | `/api/users/:userId/subscriptions` | Rotas inscritas |
| DELETE | `/api/subscriptions/:userId/:routeId` | Desinscrever |

## 📁 Estrutura do Projeto

```
bus-tracker/
├── src/
│   ├── server.js           # Servidor Express
│   ├── public/
│   │   └── index.html      # Interface do usuário
│   └── db/
│       └── database.js     # Inicialização do banco
├── package.json            # Dependências
├── Procfile                # Configuração para Railway
├── .gitignore              # Arquivos ignorados
└── README.md               # Este arquivo
```

## 🚀 Deploy no Railway

1. Crie conta em https://railway.app
2. Conecte seu GitHub
3. Selecione este repositório
4. Railway fará deploy automático
5. Seu site estará online!

## 📄 Licença

MIT

## 👨‍💻 Autor

Criado com ❤️ para facilitar o rastreamento de rotas de ônibus

---

**Dúvidas?** Abra uma issue no GitHub!
