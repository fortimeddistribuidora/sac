# 💡 Dicas e Melhores Práticas - SAC FORTIMED

## 🎯 Primeiros Passos Recomendados

### 1. Altere as Senhas Padrão
**IMPORTANTE:** Após primeiro acesso, altere todas as senhas!

Por enquanto você pode fazer isso diretamente no banco de dados, ou posso criar uma tela administrativa depois.

### 2. Defina Papéis dos Usuários
Determine quem será cada usuário:
- **admin** → Gerente/Supervisor
- **usuario1** → Atendente 1
- **usuario2** → Atendente 2
- **usuario3** → Atendente 3
- **usuario4** → Atendente 4

### 3. Configure Backup Diário
Crie um backup automático do arquivo `sac_fortimed.db` todos os dias.

**Windows (Agendador de Tarefas):**
```batch
@echo off
set DATA=%date:~-4%%date:~3,2%%date:~0,2%
copy sac_fortimed.db backups\sac_fortimed_%DATA%.db
```

**Linux/Mac (Crontab):**
```bash
0 2 * * * cp /caminho/sac_fortimed.db /caminho/backups/sac_$(date +\%Y\%m\%d).db
```

---

## ⚡ Dicas de Performance

### 1. Mantenha o Sistema Rodando 24/7
- Use um computador dedicado sempre ligado
- Configure para não hibernar/dormir
- Use um No-Break se possível

### 2. Limpe Registros Antigos
A cada 6-12 meses, arquive pedidos muito antigos para manter o sistema rápido.

### 3. Monitore o Espaço em Disco
O banco de dados SQLite cresce com o tempo. 1GB de espaço é suficiente para anos de uso.

---

## 🔐 Segurança

### Boas Práticas:

1. **Altere o JWT_SECRET**
   Edite `server.js`, linha 10, e coloque uma chave única:
   ```javascript
   const JWT_SECRET = 'sua-chave-super-secreta-aqui-123456';
   ```

2. **Use HTTPS com Cloudflare**
   O Cloudflare Tunnel já fornece HTTPS automaticamente!

3. **Não Exponha a Porta Diretamente**
   Nunca abra a porta 3000 no firewall. Use sempre o túnel Cloudflare.

4. **Faça Backups Regulares**
   Guarde cópias em nuvem (Google Drive, Dropbox, etc.)

---

## 📱 Uso em Dispositivos Móveis

### Dicas para Mobile:

1. **Adicione à Tela Inicial**
   - No Chrome mobile: Menu → "Adicionar à tela inicial"
   - Funciona como um app!

2. **Use no Modo Paisagem**
   Para tabelas grandes, vire o celular.

3. **Campos de Data**
   No mobile, o teclado de data é nativo e mais fácil.

---

## 🎨 Personalização

### Alterar Cores/Logo

**Cores do Sistema (azul Fortimed):**
Edite os arquivos HTML, procure por:
```css
#1e3c72 /* Azul escuro */
#2a5298 /* Azul médio */
```

**Trocar Logo:**
Nos arquivos HTML, procure por `🏥` e substitua por:
```html
<img src="logo.png" alt="Fortimed">
```

### Adicionar Campos Customizados

1. Edite `server.js` para adicionar campo na tabela
2. Edite `pedido.html` para adicionar input
3. Reinicie o sistema

---

## 📊 Relatórios e Exportação

### Exportar para Excel

Por enquanto, você pode:
1. Usar um visualizador SQLite (DB Browser for SQLite)
2. Exportar a tabela `pedidos` para CSV
3. Abrir no Excel

**Posso criar funcionalidade de exportação automática se precisar!**

---

## 🔄 Manutenção

### Rotina Mensal:
- ✅ Verificar backups
- ✅ Limpar logs antigos
- ✅ Testar restauração de backup
- ✅ Verificar espaço em disco

### Rotina Semestral:
- ✅ Arquivar pedidos antigos (>1 ano)
- ✅ Revisar usuários ativos
- ✅ Atualizar Node.js se necessário

---

## 🆘 Solução Rápida de Problemas

### "Não consigo fazer login"
- Verifique usuário/senha
- Limpe cache do navegador
- Tente modo anônimo

### "Erro 500"
- Reinicie o servidor
- Verifique logs no terminal
- Verifique se o banco está corrompido

### "Muito lento"
- Quantos pedidos? >10.000 pode ser lento
- Feche abas/programas desnecessários
- Considere migrar para PostgreSQL

### "Pedido não salva"
- Verifique campos obrigatórios
- Número do pedido já existe?
- Verifique logs no terminal

---

## 🚀 Expansões Futuras (Posso Implementar)

Funcionalidades que posso adicionar:

1. **Dashboard Avançado**
   - Gráficos de pizza/barras
   - Métricas de tempo médio
   - Top clientes com problemas

2. **Notificações**
   - Email quando pedido criado
   - WhatsApp via API
   - Alertas de SLA

3. **Anexos**
   - Upload de fotos
   - PDFs de nota fiscal
   - Comprovantes

4. **Relatórios Automáticos**
   - Exportar para Excel/PDF
   - Relatório mensal automático
   - Gráficos customizados

5. **Permissões Avançadas**
   - Usuário só vê seus pedidos
   - Admin vê tudo
   - Auditoria completa

6. **Integração**
   - API REST documentada
   - Webhook para outros sistemas
   - Importação em lote

7. **App Mobile Nativo**
   - Android/iOS
   - Notificações push

**Me avise se quiser alguma dessas funcionalidades!**

---

## 📞 Suporte e Evolução

### Manutenção do Sistema:
- Código bem comentado
- Estrutura simples
- Fácil de modificar

### Próximos Passos:
1. Usar por 1 semana
2. Anotar melhorias necessárias
3. Pedir ajustes/novos recursos
4. Evoluir conforme necessidade

---

## ✅ Checklist de Deploy

Antes de colocar em produção:

- [ ] Node.js instalado
- [ ] Sistema rodando corretamente
- [ ] Cloudflare Tunnel configurado
- [ ] URL compartilhada com usuários
- [ ] Senhas alteradas
- [ ] Backup automático configurado
- [ ] Testado em diferentes dispositivos
- [ ] Equipe treinada no uso básico
- [ ] Procedimentos documentados
- [ ] Responsável pela manutenção definido

---

## 🎓 Treinamento da Equipe

### Roteiro de Treinamento (30 minutos):

**10 min** - Apresentação do sistema
- O que é
- Para que serve
- Como acessar

**10 min** - Demonstração prática
- Login
- Dashboard
- Criar pedido
- Buscar pedido
- Editar pedido

**10 min** - Prática guiada
- Cada usuário cria um pedido teste
- Edita o pedido
- Busca um pedido
- Tira dúvidas

---

**Sistema Pronto para Produção!** ✨

Qualquer dúvida ou necessidade de evolução, é só pedir!
