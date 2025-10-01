# 🚀 INÍCIO RÁPIDO - SAC FORTIMED

## ⚡ Começar em 3 Passos

### 1️⃣ Instalar Node.js
- Windows/Mac: https://nodejs.org (baixe e instale)
- Linux: `sudo apt install nodejs npm -y`

### 2️⃣ Instalar o Sistema
```bash
# Extraia o arquivo sac-fortimed.zip
# Abra o terminal na pasta extraída

npm install
```

### 3️⃣ Iniciar
```bash
npm start
```

Acesse: **http://localhost:4100**

**Login:** anapaula@fortimeddistribuidora.com.br  
**Senha:** fortimed123

---

## 🌐 Acesso Remoto (Para os 5 usuários)

### Cloudflare Tunnel (100% GRATUITO)

**1. Instalar Cloudflared:**
- Windows: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/
- Mac: `brew install cloudflare/cloudflare/cloudflared`
- Linux: `wget https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb && sudo dpkg -i cloudflared-linux-amd64.deb`

**2. Configurar:**
```bash
cloudflared tunnel login
cloudflared tunnel create sac-fortimed
```

**3. Iniciar Túnel:**
```bash
# Em um terminal separado (deixe rodando)
cloudflared tunnel --url http://localhost:4100
```

Você receberá uma URL pública tipo:
`https://xxx.trycloudflare.com`

Compartilhe essa URL com os 5 usuários! 🎉

---

## 📱 Acesso

Usuários Fortimed (todos com senha: fortimed123):
- **anapaula@fortimeddistribuidora.com.br**
- **vendas01@fortimeddistribuidora.com.br**
- **vendas02@fortimeddistribuidora.com.br**
- **vendas03@fortimeddistribuidora.com.br**
- **vendas04@fortimeddistribuidora.com.br**

---

## ❓ Problemas?

**Erro ao instalar:**
```bash
npm cache clean --force
npm install
```

**Porta ocupada:**
- Edite `server.js`, linha 10, mude `3000` para `8080`

**Não abre:**
- Verifique se Node.js instalou: `node --version`
- Tente: `npm start` novamente

---

## 📖 Documentação Completa

Leia o arquivo **README.md** para:
- Configuração avançada
- Backup automático
- Hospedagem em nuvem
- Troubleshooting completo

---

**Sistema criado para FORTIMED** 🏥
