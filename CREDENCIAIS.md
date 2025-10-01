# 👥 Credenciais de Acesso - SAC FORTIMED

## 🔐 Sistema de Permissões Implementado

### 👤 ADMINISTRADOR (Acesso Total)

**Email:** administrativo@fortimeddistribuidora.com.br  
**Senha:** Compras@01  
**Permissões:**
- ✅ Visualiza TODOS os pedidos de TODOS os usuários
- ✅ Edita TODOS os pedidos
- ✅ Deleta TODOS os pedidos
- ✅ Vê estatísticas globais

---

## 👥 USUÁRIOS COMUNS (Acesso Restrito)

Cada usuário vê **apenas seus próprios pedidos**.

### Lista de Usuários:

| Usuário (Email) | Nome | Senha | Permissões |
|-----------------|------|-------|------------|
| anapaula@fortimeddistribuidora.com.br | Ana Paula | fortimed123 | Apenas seus pedidos |
| vendas01@fortimeddistribuidora.com.br | Vendas 01 | fortimed123 | Apenas seus pedidos |
| vendas02@fortimeddistribuidora.com.br | Vendas 02 | fortimed123 | Apenas seus pedidos |
| vendas03@fortimeddistribuidora.com.br | Vendas 03 | fortimed123 | Apenas seus pedidos |
| vendas04@fortimeddistribuidora.com.br | Vendas 04 | fortimed123 | Apenas seus pedidos |

---

## 🔒 Regras de Acesso

### Usuários Comuns:
- ✅ Criam seus próprios pedidos
- ✅ Visualizam apenas pedidos que criaram
- ✅ Editam apenas seus próprios pedidos
- ✅ Deletam apenas seus próprios pedidos
- ✅ Estatísticas mostram apenas seus números
- ❌ NÃO veem pedidos de outros usuários

### Administrador:
- ✅ Visualiza pedidos de TODOS os usuários
- ✅ Edita qualquer pedido
- ✅ Deleta qualquer pedido
- ✅ Vê estatísticas globais de toda a empresa
- ✅ Controle total do sistema

---

## 🔐 Como Fazer Login

1. Acesse: **http://localhost:4100** (ou a URL do Cloudflare)
2. Digite o **email completo** no campo "Usuário"
3. Digite a senha correspondente
4. Clique em "Entrar"

**Exemplo Administrador:**
- Usuário: administrativo@fortimeddistribuidora.com.br
- Senha: Compras@01

**Exemplo Usuário Comum:**
- Usuário: anapaula@fortimeddistribuidora.com.br
- Senha: fortimed123

---

## 💡 Como Funciona na Prática

### Cenário 1: Usuário vendas01 faz login
- Cria um pedido #001
- Vê apenas o pedido #001 no dashboard
- NÃO vê pedidos criados por vendas02, vendas03, etc.

### Cenário 2: Usuário vendas02 faz login
- Cria um pedido #002
- Vê apenas o pedido #002 no dashboard
- NÃO vê o pedido #001 do vendas01

### Cenário 3: Administrador faz login
- Vê TODOS os pedidos (#001, #002, etc.)
- Pode editar/deletar qualquer pedido
- Dashboard mostra estatísticas globais

---

## ⚠️ IMPORTANTE - Segurança

### Alterar Senhas Após Primeiro Acesso

**Especialmente importante para o ADMINISTRADOR!**

A senha padrão deve ser alterada o quanto antes.

Para alterar senhas manualmente (por enquanto):
1. Use um editor de SQLite (ex: DB Browser for SQLite)
2. Ou me peça para criar uma tela de alteração de senha

---

## 📝 Distribuição Sugerida

- **Ana Paula** → Coordenação/Supervisão
- **Vendas 01** → Equipe de vendas - Região 1
- **Vendas 02** → Equipe de vendas - Região 2
- **Vendas 03** → Equipe de vendas - Região 3
- **Vendas 04** → Equipe de vendas - Região 4

---

## 🔄 Como Adicionar Mais Usuários

Se precisar adicionar mais usuários no futuro:

1. Edite o arquivo `server.js`
2. Procure pela seção de criação de usuários
3. Adicione novos emails na lista
4. Reinicie o servidor
5. Ou me peça para criar uma tela administrativa

---

## 📧 Compartilhamento de Credenciais

**Envie para cada usuário:**

```
🏥 SAC FORTIMED - Credenciais de Acesso

URL: [sua-url-aqui]
Usuário: [email]@fortimeddistribuidora.com.br
Senha: fortimed123

⚠️ Altere sua senha após o primeiro acesso.
```

---

## ✅ Checklist de Distribuição

- [ ] Compartilhar URL de acesso
- [ ] Enviar credenciais individuais
- [ ] Solicitar troca de senha no primeiro acesso
- [ ] Verificar que todos conseguem acessar
- [ ] Fazer treinamento básico de uso

---

**Guarde este arquivo em local seguro!** 🔐
