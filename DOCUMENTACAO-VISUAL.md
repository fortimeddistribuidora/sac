# 📸 Sistema SAC FORTIMED - Telas

## 🔐 Tela de Login
- Design moderno em azul (cores da Fortimed)
- Login seguro com usuário e senha
- Credenciais padrão exibidas para facilitar primeiro acesso
- Responsivo (funciona em celular e computador)

**Funcionalidades:**
- ✅ Validação de credenciais
- ✅ Sessão de 8 horas
- ✅ Mensagens de erro amigáveis

---

## 📊 Dashboard Principal
- Visão geral com 4 cards estatísticos:
  - Total de Pedidos
  - Pedidos Abertos
  - Em Andamento
  - Pedidos Fechados

- Tabela completa de pedidos com:
  - Número do pedido
  - Nome do cliente
  - Transportadora
  - Status (com badge colorido)
  - Data de abertura
  - Quem criou
  - Botões de ação (Editar/Deletar)

- Barra de busca em tempo real
- Botão "Novo Pedido"
- Informações do usuário logado
- Botão de Logout

**Funcionalidades:**
- ✅ Atualização automática a cada 30 segundos
- ✅ Busca instantânea
- ✅ Edição rápida
- ✅ Confirmação antes de deletar

---

## 📝 Formulário SAC (Baseado no seu modelo)

Reprodução fiel da sua tela original com melhorias:

**Seção de Busca:**
- Campo para buscar pedido existente
- Botão de busca
- Edição de pedidos encontrados

**Campos do Formulário:**
- Nº Pedido * (obrigatório)
- Transportadora
- Nome do Cliente * (obrigatório)
- Ocorrência (textarea)
- Status * (dropdown: Aberto/Em Andamento/Fechado)
- Data Abertura * (obrigatório, pré-preenchida com hoje)
- Data Finalização
- Situação (textarea)
- Responsável pela Falha
- Responsável pela Resolução

**Botões de Ação:**
- 💾 Salvar Pedido (ou Atualizar se editando)
- 🗑️ Limpar Formulário
- ❌ Cancelar (volta ao dashboard)

**Funcionalidades:**
- ✅ Validação de campos obrigatórios
- ✅ Data de hoje pré-preenchida
- ✅ Modo criação e edição
- ✅ Alertas de sucesso/erro
- ✅ Previne duplicação de nº pedido
- ✅ Histórico de alterações registrado

---

## 🎨 Design Responsivo

O sistema se adapta automaticamente a:
- 💻 Computadores Desktop
- 💻 Notebooks
- 📱 Tablets
- 📱 Smartphones

---

## 🔒 Segurança Implementada

- Senhas criptografadas (bcrypt)
- Tokens JWT seguros
- Cookies HttpOnly
- Sessão expira em 8 horas
- Proteção contra SQL Injection
- Validação em front-end e back-end

---

## 📦 Banco de Dados

**SQLite** - Tudo em um único arquivo!
- Não precisa instalar MySQL ou PostgreSQL
- Fácil de fazer backup (só copiar o arquivo)
- Rápido e confiável
- Suporta milhares de registros

**Estrutura:**
```
users → Usuários do sistema (5 usuários)
pedidos → Todos os pedidos SAC
historico → Cada alteração registrada
```

---

## 🚀 Fluxo de Trabalho

1. **Usuário acessa** a URL do sistema
2. **Faz login** com suas credenciais
3. **Vê o dashboard** com estatísticas
4. **Cria novo pedido** ou **edita existente**
5. **Sistema salva** e registra quem fez a ação
6. **Histórico completo** de todas alterações
7. **Busca rápida** para encontrar pedidos

---

## 🌟 Diferenciais

✅ **Auto-hospedado** - Seus dados, seu servidor
✅ **Sem mensalidades** - Zero custos recorrentes
✅ **5 usuários simultâneos** - Time completo online
✅ **Acesso remoto via Cloudflare** - Gratuito e seguro
✅ **Código aberto** - Você pode modificar tudo
✅ **Backup simples** - Um arquivo .db
✅ **Instalação fácil** - 3 comandos no terminal
✅ **Interface moderna** - Design profissional
✅ **Mobile-friendly** - Funciona em qualquer dispositivo

---

## 💡 Casos de Uso

**Cenário 1: Usuário Remoto**
- Vendedor em viagem precisa registrar ocorrência
- Acessa pelo celular via URL do Cloudflare
- Cria pedido rapidamente
- Equipe na empresa vê em tempo real

**Cenário 2: Equipe no Escritório**
- Múltiplos atendentes simultâneos
- Cada um com seu login
- Trabalham no mesmo sistema
- Sem conflitos ou sobrescritas

**Cenário 3: Gestão**
- Administrador vê dashboard completo
- Estatísticas em tempo real
- Histórico de quem fez o quê
- Exportação de dados facilitada

---

**Sistema 100% Funcional e Pronto!** 🎉
