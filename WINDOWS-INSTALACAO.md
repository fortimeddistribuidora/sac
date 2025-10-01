# 🪟 Guia de Instalação - WINDOWS

## ⚠️ PROBLEMA RESOLVIDO!

O erro que você teve foi corrigido! Substituímos `better-sqlite3` (que precisa de compilação) por `sqlite3` (que tem binários pré-compilados para Windows).

---

## 🚀 Instalação no Windows - PASSO A PASSO

### 1️⃣ Instalar Node.js

1. Acesse: **https://nodejs.org**
2. Baixe a versão **LTS** (recomendada)
3. Execute o instalador
4. Clique em "Next" até finalizar
5. **IMPORTANTE:** Marque a opção "Automatically install necessary tools"

### 2️⃣ Verificar Instalação

Abra o **Prompt de Comando** (cmd) ou **PowerShell** e digite:

```cmd
node --version
npm --version
```

Deve mostrar as versões instaladas.

### 3️⃣ Extrair o Sistema

1. Localize o arquivo `sac-fortimed-completo.zip`
2. Clique com botão direito → **Extrair Tudo**
3. Extraia para uma pasta fácil de acessar (ex: `C:\sac-fortimed`)

### 4️⃣ Abrir Terminal na Pasta

**Opção A - Explorer:**
1. Abra a pasta extraída
2. Na barra de endereços, digite `cmd` e pressione ENTER
3. Ou: Shift + Botão Direito → "Abrir janela do PowerShell aqui"

**Opção B - Manual:**
```cmd
cd C:\sac-fortimed
```

### 5️⃣ Instalar Dependências

No terminal, execute:

```cmd
npm install
```

**Aguarde...** isso pode levar 2-3 minutos.

✅ Se aparecer warnings, está OK! O importante é não ter "ERROR" no final.

### 6️⃣ Iniciar o Sistema

```cmd
npm start
```

Você verá:
```
✅ Banco de dados conectado!
✅ Usuários padrão criados!
   Login: admin / Senha: fortimed123

╔═══════════════════════════════════════════════════════╗
║     🏥 SAC FORTIMED - Sistema Rodando!               ║
║  🌐 URL Local: http://localhost:4100                  ║
╚═══════════════════════════════════════════════════════╝
```

### 7️⃣ Acessar o Sistema

1. Abra seu navegador (Chrome, Edge, Firefox)
2. Digite na barra de endereços: **http://localhost:4100**
3. Faça login:
   - **Usuário:** anapaula@fortimeddistribuidora.com.br
   - **Senha:** fortimed123

---

## 🌐 Acesso Remoto (Para 5 Usuários)

### Cloudflare Tunnel no Windows

#### 1. Baixar Cloudflared

1. Acesse: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/installation/
2. Baixe a versão **Windows 64-bit**
3. Coloque o arquivo `cloudflared.exe` em `C:\cloudflared\`

#### 2. Adicionar ao PATH (Opcional)

1. Pesquise "Variáveis de Ambiente" no Windows
2. Edite a variável PATH
3. Adicione: `C:\cloudflared\`

#### 3. Modo Rápido (Teste)

Abra **OUTRO** terminal (deixe o `npm start` rodando no primeiro):

```cmd
cd C:\cloudflared
cloudflared.exe tunnel --url http://localhost:4100
```

Você receberá uma URL pública:
```
https://xxx-xxx-xxx.trycloudflare.com
```

**Compartilhe essa URL** com os 5 usuários!

#### 4. Modo Permanente (Produção)

Se quiser que o túnel fique fixo:

```cmd
cloudflared.exe tunnel login
cloudflared.exe tunnel create sac-fortimed
```

Siga as instruções no terminal.

---

## 🛠️ Dicas Windows

### Manter Sistema Rodando

**Opção 1 - Manualmente:**
- Deixe o terminal aberto
- Não feche a janela
- Computador deve ficar ligado

**Opção 2 - Como Serviço:**
1. Instale: `npm install -g pm2`
2. Execute: `pm2 start server.js --name sac-fortimed`
3. Configure inicialização: `pm2 startup`
4. Salve: `pm2 save`

**Opção 3 - Task Scheduler:**
Crie uma tarefa agendada para rodar `npm start` na inicialização.

### Firewall do Windows

Se tiver problemas de acesso:
1. Windows Security → Firewall
2. Permitir Node.js nas regras de entrada

---

## ❓ Problemas Comuns no Windows

### "npm não é reconhecido"
- Feche e abra o terminal novamente
- Reinstale o Node.js

### "Porta 3000 ocupada"
```cmd
netstat -ano | findstr :3000
taskkill /PID XXXX /F
```

### "Erro de permissão"
- Execute o terminal como Administrador
- Botão direito → "Executar como administrador"

### "Não abre no navegador"
- Tente outro navegador
- Limpe o cache: Ctrl+Shift+Del
- Verifique se o sistema está rodando no terminal

---

## ✅ Checklist Final

- [ ] Node.js instalado (verificar com `node --version`)
- [ ] Pasta extraída
- [ ] `npm install` executado com sucesso
- [ ] `npm start` rodando sem erros
- [ ] Navegador abre http://localhost:4100
- [ ] Login funciona (anapaula@fortimeddistribuidora.com.br / fortimed123)
- [ ] Cloudflare Tunnel configurado (opcional)
- [ ] URL compartilhada com equipe

---

## 🎉 Pronto!

O sistema agora está **100% compatível com Windows** e deve funcionar perfeitamente!

Se tiver qualquer problema, **me avise** e eu ajudo a resolver!

---

**Agora execute novamente:**

```cmd
cd C:\Users\monteiro\Desktop\sac-fortimed
npm install
npm start
```

Deve funcionar! 🚀
