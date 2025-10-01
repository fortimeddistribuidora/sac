# 🚀 DEPLOY NO RAILWAY - GUIA COMPLETO

## ✅ PASSO A PASSO:

### 1️⃣ CRIAR REPOSITÓRIO NO GITHUB

#### Opção A - Via Site (Mais Fácil):

1. Acesse: https://github.com/new
2. Nome: `sac-fortimed`
3. Descrição: `Sistema SAC e Atendimento Fortimed`
4. ✅ Público ou Privado (tanto faz)
5. ❌ NÃO marque "Add README"
6. Clique: **Create repository**

#### Opção B - Via Git (Linha de comando):

```bash
# Na pasta do projeto (C:\sac)
git init
git add .
git commit -m "Sistema SAC Fortimed"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/sac-fortimed.git
git push -u origin main
```

---

### 2️⃣ DEPLOY NO RAILWAY

1. Acesse: https://railway.app
2. Clique: **"Start a New Project"**
3. Login com GitHub
4. Clique: **"Deploy from GitHub repo"**
5. Selecione: **sac-fortimed**
6. Aguarde o deploy...

---

### 3️⃣ CONFIGURAR PORTA

Após deploy:

1. Clique no projeto
2. Vá em **Settings**
3. Em **Environment**, adicione:
   - Key: `PORT`
   - Value: `4100`
4. Clique **Add**

---

### 4️⃣ GERAR DOMÍNIO

1. Clique em **Settings**
2. Em **Networking**, clique **Generate Domain**
3. Copie a URL: `fortimed-sac.up.railway.app`

---

### 5️⃣ PRONTO! 🎉

**Acesse:**
```
https://fortimed-sac.up.railway.app
```

**Login:**
```
vendas01@fortimeddistribuidora.com.br
fortimed123
```

---

## 🔄 ATUALIZAR SISTEMA:

Sempre que modificar o código:

```bash
git add .
git commit -m "Atualização"
git push
```

Railway faz deploy automático! ✅

---

## 💾 BANCO DE DADOS:

O banco SQLite é criado automaticamente e persiste no volume do Railway.

---

## 💰 CUSTO:

**$5 USD grátis/mês**
- Suficiente para ~500 horas
- Para uso 24/7: ~$5/mês depois

---

## ✅ VANTAGENS:

- ✅ Sempre online
- ✅ HTTPS automático
- ✅ Deploy automático
- ✅ Não precisa mudar código
- ✅ SQLite funciona
- ✅ URL fixa

---

## 🆘 PROBLEMAS?

### Erro ao fazer push:
```bash
git config user.email "seu@email.com"
git config user.name "Seu Nome"
```

### Deploy falhou:
- Veja os logs no Railway
- Verifique se package.json está correto

---

**Qualquer dúvida, consulte:** https://docs.railway.app
