# 🏥 Sistema SAC FORTIMED - Guia de Instalação

## 📋 Sobre o Sistema

Sistema de Atendimento ao Cliente (SAC) completo e auto-hospedado para a Fortimed.

**Características:**
- ✅ 5 usuários simultâneos
- ✅ Controle completo de pedidos SAC
- ✅ Autenticação segura com JWT
- ✅ Interface moderna e responsiva
- ✅ Banco de dados SQLite (sem necessidade de servidor separado)
- ✅ 100% gratuito e auto-hospedado

---

## 🚀 OPÇÃO 1: Instalação Rápida (Windows/Mac/Linux)

### Passo 1: Instalar Node.js

**Windows/Mac:**
1. Acesse: https://nodejs.org
2. Baixe a versão LTS (recomendada)
3. Execute o instalador
4. Clique em "Avançar" até finalizar

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install nodejs npm -y
```

### Passo 2: Preparar o Sistema

1. **Baixe os arquivos** do sistema SAC Fortimed
2. **Extraia** para uma pasta (exemplo: `C:\sac-fortimed` ou `/home/usuario/sac-fortimed`)
3. **Abra o Terminal/Prompt de Comando** nesta pasta

**Windows:**
- Clique com botão direito na pasta
- Selecione "Abrir no Terminal" ou "Git Bash Here"

**Mac/Linux:**
- Abra o Terminal
- Digite: `cd /caminho/para/sac-fortimed`

### Passo 3: Instalar Dependências

No terminal, execute:

```bash
npm install
```

Aguarde alguns minutos enquanto baixa as dependências...

### Passo 4: Iniciar o Sistema

```bash
npm start
```

**Pronto!** O sistema está rodando! 🎉

Você verá uma mensagem assim:
```
╔═══════════════════════════════════════════════════════╗
║     🏥 SAC FORTIMED - Sistema Rodando!               ║
╠═══════════════════════════════════════════════════════╣
║  🌐 URL Local: http://localhost:4100                  ║
║  📁 Banco de Dados: sac_fortimed.db                   ║
║                                                       ║
║  👤 Login Padrão:                                     ║
║     Usuário: admin                                    ║
║     Senha: fortimed123                                ║
╚═══════════════════════════════════════════════════════╝
```

### Passo 5: Acessar o Sistema

Abra seu navegador e acesse:
```
http://localhost:4100
```

**Login:**
- Usuário: `admin`
- Senha: `fortimed123`

---

## 🌐 OPÇÃO 2: Acesso Remoto (Para os 5 usuários acessarem de qualquer lugar)

### Usando Cloudflare Tunnel (GRATUITO e RECOMENDADO)

#### 1. Criar Conta no Cloudflare

1. Acesse: https://dash.cloudflare.com/sign-up
2. Crie uma conta gratuita

#### 2. Instalar Cloudflared

**Windows:**
```bash
# Baixe em: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/
```

**Mac:**
```bash
brew install cloudflare/cloudflare/cloudflared
```

**Linux:**
```bash
wget https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared-linux-amd64.deb
```

#### 3. Autenticar

```bash
cloudflared tunnel login
```

Isso abrirá o navegador para você fazer login.

#### 4. Criar um Túnel

```bash
cloudflared tunnel create sac-fortimed
```

Isso criará um túnel e retornará um ID (anote ele!).

#### 5. Configurar o Túnel

Crie um arquivo chamado `config.yml` na pasta do cloudflared:

**Windows:** `C:\Users\SeuUsuario\.cloudflared\config.yml`
**Mac/Linux:** `~/.cloudflared/config.yml`

Conteúdo:
```yaml
tunnel: SEU-TUNNEL-ID-AQUI
credentials-file: /caminho/para/.cloudflared/SEU-TUNNEL-ID.json

ingress:
  - hostname: sac-fortimed.seu-dominio.com
    service: http://localhost:4100
  - service: http_status:404
```

#### 6. Iniciar o Túnel

Em um terminal separado:
```bash
cloudflared tunnel run sac-fortimed
```

#### 7. Configurar DNS (no painel Cloudflare)

1. Acesse: https://dash.cloudflare.com
2. Vá em "Zero Trust" → "Access" → "Tunnels"
3. Configure o hostname (exemplo: `sac-fortimed.suaempresa.com`)

**Pronto!** Agora os 5 usuários podem acessar de qualquer lugar via:
```
https://sac-fortimed.suaempresa.com
```

---

## 🔧 OPÇÃO 3: Hospedagem em Servidor Cloud Gratuito

### Usando Railway.app

1. **Criar conta:** https://railway.app
2. **Novo projeto:** "Deploy from GitHub"
3. **Subir código** para GitHub
4. **Configure variáveis:**
   - `PORT=3000`
   - `JWT_SECRET=sua-chave-secreta-aqui`
5. **Deploy automático!**

**Custo:** ~$0-5/mês (plano gratuito disponível)

---

## 👥 Gerenciamento de Usuários

### Usuários Configurados:

| Email   | Nome        | Senha        |
|---------|-------------|--------------|
| anapaula@fortimeddistribuidora.com.br | Ana Paula | fortimed123 |
| vendas01@fortimeddistribuidora.com.br | Vendas 01 | fortimed123 |
| vendas02@fortimeddistribuidora.com.br | Vendas 02 | fortimed123 |
| vendas03@fortimeddistribuidora.com.br | Vendas 03 | fortimed123 |
| vendas04@fortimeddistribuidora.com.br | Vendas 04 | fortimed123 |

**Login:** Use o email completo como usuário.

### Como Alterar Senhas

As senhas são criptografadas no banco. Para alterá-las, você pode:

1. Acessar o banco diretamente com um editor SQLite
2. Ou criar uma página administrativa (posso criar isso depois se quiser)

---

## 📊 Estrutura do Banco de Dados

O sistema usa SQLite (arquivo `sac_fortimed.db`).

**Tabelas:**
- `users` - Usuários do sistema
- `pedidos` - Pedidos SAC
- `historico` - Histórico de alterações

---

## 🛡️ Segurança

- ✅ Senhas criptografadas com bcrypt
- ✅ Autenticação JWT (8 horas de sessão)
- ✅ Cookies HttpOnly
- ✅ Proteção contra SQL injection
- ✅ CORS configurado

---

## 🔄 Backup Automático

### Script de Backup (Linux/Mac)

Crie um arquivo `backup.sh`:

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
cp sac_fortimed.db backups/sac_fortimed_$DATE.db
echo "Backup criado: sac_fortimed_$DATE.db"
```

Adicione ao crontab para rodar diariamente:
```bash
0 2 * * * /caminho/para/backup.sh
```

---

## 🐛 Solução de Problemas

### "Erro ao conectar com o servidor"
- Verifique se o Node.js está instalado: `node --version`
- Verifique se o servidor está rodando: `npm start`
- Tente outro navegador

### "Token inválido"
- Limpe o cache do navegador
- Faça logout e login novamente
- Verifique se o servidor reiniciou

### "Porta já em uso"
- Altere a porta no arquivo `server.js` (linha PORT)
- Ou mate o processo: 
  - Windows: `netstat -ano | findstr :3000` → `taskkill /PID XXXX /F`
  - Linux/Mac: `lsof -ti:3000 | xargs kill`

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique este guia primeiro
2. Teste com outro navegador
3. Reinicie o sistema: `Ctrl+C` no terminal e `npm start` novamente

---

## 🎯 Próximos Passos Recomendados

1. ✅ **Alterar as senhas padrão** dos usuários
2. ✅ **Configurar backup automático** do banco
3. ✅ **Configurar acesso remoto** (Cloudflare Tunnel)
4. ✅ **Testar com os 5 usuários** simultaneamente
5. ✅ **Criar procedimentos internos** de uso

---

## 📝 Comandos Úteis

```bash
# Iniciar o sistema
npm start

# Parar o sistema
Ctrl + C

# Verificar se Node.js está instalado
node --version
npm --version

# Reinstalar dependências
rm -rf node_modules
npm install

# Ver logs em tempo real
npm start
```

---

## 🎓 Estrutura do Projeto

```
sac-fortimed/
├── server.js              # Servidor Node.js principal
├── package.json           # Dependências
├── sac_fortimed.db       # Banco de dados SQLite
├── public/               # Arquivos front-end
│   ├── login.html        # Tela de login
│   ├── dashboard.html    # Painel principal
│   └── pedido.html       # Formulário SAC
└── README.md             # Este arquivo
```

---

**Desenvolvido para Fortimed** 🏥
Sistema 100% funcional e pronto para uso!
