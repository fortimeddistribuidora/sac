const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4100;
const JWT_SECRET = process.env.JWT_SECRET || 'fortimed-sac-secret-key-change-in-production';

// Database setup
const db = new sqlite3.Database('sac_fortimed.db', (err) => {
  if (err) {
    console.error('Erro ao abrir banco de dados:', err);
  } else {
    console.log('✅ Banco de dados conectado!');
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

// Initialize database tables
function initDatabase() {
  db.serialize(() => {
    // Users table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        nome TEXT NOT NULL,
        role TEXT DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // SAC Pedidos table
    db.run(`
      CREATE TABLE IF NOT EXISTS pedidos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        numero_pedido TEXT UNIQUE NOT NULL,
        transportadora TEXT,
        nome_cliente TEXT NOT NULL,
        ocorrencia TEXT,
        status TEXT DEFAULT 'Aberto',
        data_abertura DATE NOT NULL,
        data_finalizacao DATE,
        situacao TEXT,
        responsavel_falha TEXT,
        responsavel_resolucao TEXT,
        created_by INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (created_by) REFERENCES users(id)
      )
    `);

    // Atendimentos table (nova)
    db.run(`
      CREATE TABLE IF NOT EXISTS atendimentos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        data_atendimento DATE NOT NULL,
        funcionario TEXT NOT NULL,
        cliente TEXT NOT NULL,
        atividade TEXT,
        realizada TEXT DEFAULT 'Não',
        status TEXT DEFAULT 'Agendada',
        departamento TEXT,
        observacoes TEXT,
        created_by INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (created_by) REFERENCES users(id)
      )
    `);

    // Historico de alterações
    db.run(`
      CREATE TABLE IF NOT EXISTS historico (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pedido_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        acao TEXT NOT NULL,
        detalhes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // Create default users if not exist
    db.get('SELECT COUNT(*) as count FROM users', (err, row) => {
      if (err) {
        console.error('Erro ao verificar usuários:', err);
        return;
      }

      if (row && row.count === 0) {
        const hashedPassword = bcrypt.hashSync('fortimed123', 10);
        const hashedAdminPassword = bcrypt.hashSync('Compras@01', 10);
        
        const users = [
          { username: 'administrativo@fortimeddistribuidora.com.br', nome: 'Administrativo', role: 'admin', password: hashedAdminPassword },
          { username: 'anapaula@fortimeddistribuidora.com.br', nome: 'Ana Paula', role: 'user', password: hashedPassword },
          { username: 'vendas01@fortimeddistribuidora.com.br', nome: 'Vendas 01', role: 'user', password: hashedPassword },
          { username: 'vendas02@fortimeddistribuidora.com.br', nome: 'Vendas 02', role: 'user', password: hashedPassword },
          { username: 'vendas03@fortimeddistribuidora.com.br', nome: 'Vendas 03', role: 'user', password: hashedPassword },
          { username: 'vendas04@fortimeddistribuidora.com.br', nome: 'Vendas 04', role: 'user', password: hashedPassword }
        ];

        const stmt = db.prepare('INSERT INTO users (username, password, nome, role) VALUES (?, ?, ?, ?)');
        
        users.forEach(user => {
          stmt.run(user.username, user.password, user.nome, user.role);
        });
        
        stmt.finalize(() => {
          console.log('✅ Usuários Fortimed criados!');
          console.log('   👤 ADMIN: administrativo@fortimeddistribuidora.com.br | Senha: Compras@01');
          console.log('   📧 Usuários: anapaula@, vendas01-04@fortimeddistribuidora.com.br | Senha: fortimed123');
        });
      }
    });
  });
}

initDatabase();

// Authentication middleware
function authenticateToken(req, res, next) {
  const token = req.cookies.token || req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Acesso negado. Token não fornecido.' });
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Token inválido.' });
  }
}

// Routes

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao fazer login.' });
    }

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Usuário ou senha inválidos.' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, nome: user.nome, role: user.role },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.cookie('token', token, { httpOnly: true, maxAge: 8 * 60 * 60 * 1000 });
    res.json({
      success: true,
      user: { id: user.id, username: user.username, nome: user.nome, role: user.role },
      token
    });
  });
});

// Logout
app.post('/api/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

// Verify token
app.get('/api/verify', authenticateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

// Get all pedidos
app.get('/api/pedidos', authenticateToken, (req, res) => {
  // Admin vê todos os pedidos, usuários comuns veem apenas os seus
  const query = req.user.role === 'admin' 
    ? `SELECT p.*, u.nome as criado_por_nome
       FROM pedidos p
       LEFT JOIN users u ON p.created_by = u.id
       ORDER BY p.created_at DESC`
    : `SELECT p.*, u.nome as criado_por_nome
       FROM pedidos p
       LEFT JOIN users u ON p.created_by = u.id
       WHERE p.created_by = ?
       ORDER BY p.created_at DESC`;
  
  const params = req.user.role === 'admin' ? [] : [req.user.id];
  
  db.all(query, params, (err, pedidos) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao buscar pedidos.' });
    }
    res.json(pedidos || []);
  });
});

// Get pedido by numero
app.get('/api/pedidos/:numero', authenticateToken, (req, res) => {
  const query = req.user.role === 'admin'
    ? 'SELECT * FROM pedidos WHERE numero_pedido = ?'
    : 'SELECT * FROM pedidos WHERE numero_pedido = ? AND created_by = ?';
  
  const params = req.user.role === 'admin' 
    ? [req.params.numero] 
    : [req.params.numero, req.user.id];
  
  db.get(query, params, (err, pedido) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao buscar pedido.' });
    }
    if (!pedido) {
      return res.status(404).json({ error: 'Pedido não encontrado ou você não tem permissão para visualizá-lo.' });
    }
    res.json(pedido);
  });
});

// Create pedido
app.post('/api/pedidos', authenticateToken, (req, res) => {
  const {
    numero_pedido,
    transportadora,
    nome_cliente,
    ocorrencia,
    status,
    data_abertura,
    data_finalizacao,
    situacao,
    responsavel_falha,
    responsavel_resolucao
  } = req.body;

  db.run(`
    INSERT INTO pedidos (
      numero_pedido, transportadora, nome_cliente, ocorrencia, status,
      data_abertura, data_finalizacao, situacao, responsavel_falha,
      responsavel_resolucao, created_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `,
    [
      numero_pedido,
      transportadora,
      nome_cliente,
      ocorrencia,
      status || 'Aberto',
      data_abertura,
      data_finalizacao,
      situacao,
      responsavel_falha,
      responsavel_resolucao,
      req.user.id
    ],
    function (err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Número de pedido já existe.' });
        }
        return res.status(500).json({ error: 'Erro ao criar pedido.' });
      }

      const pedidoId = this.lastID;

      // Add to history
      db.run(
        'INSERT INTO historico (pedido_id, user_id, acao, detalhes) VALUES (?, ?, ?, ?)',
        [pedidoId, req.user.id, 'Criação', `Pedido ${numero_pedido} criado`]
      );

      res.json({ success: true, id: pedidoId });
    }
  );
});

// Update pedido
app.put('/api/pedidos/:id', authenticateToken, (req, res) => {
  const {
    numero_pedido,
    transportadora,
    nome_cliente,
    ocorrencia,
    status,
    data_abertura,
    data_finalizacao,
    situacao,
    responsavel_falha,
    responsavel_resolucao
  } = req.body;

  // Verifica se o usuário tem permissão para editar
  const checkQuery = req.user.role === 'admin'
    ? 'SELECT id FROM pedidos WHERE id = ?'
    : 'SELECT id FROM pedidos WHERE id = ? AND created_by = ?';
  
  const checkParams = req.user.role === 'admin'
    ? [req.params.id]
    : [req.params.id, req.user.id];

  db.get(checkQuery, checkParams, (err, pedido) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao verificar pedido.' });
    }
    if (!pedido) {
      return res.status(403).json({ error: 'Você não tem permissão para editar este pedido.' });
    }

    // Atualiza o pedido
    db.run(`
      UPDATE pedidos SET
        numero_pedido = ?,
        transportadora = ?,
        nome_cliente = ?,
        ocorrencia = ?,
        status = ?,
        data_abertura = ?,
        data_finalizacao = ?,
        situacao = ?,
        responsavel_falha = ?,
        responsavel_resolucao = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `,
      [
        numero_pedido,
        transportadora,
        nome_cliente,
        ocorrencia,
        status,
        data_abertura,
        data_finalizacao,
        situacao,
        responsavel_falha,
        responsavel_resolucao,
        req.params.id
      ],
      (err) => {
        if (err) {
          return res.status(500).json({ error: 'Erro ao atualizar pedido.' });
        }

        // Add to history
        db.run(
          'INSERT INTO historico (pedido_id, user_id, acao, detalhes) VALUES (?, ?, ?, ?)',
          [req.params.id, req.user.id, 'Atualização', `Pedido ${numero_pedido} atualizado`]
        );

        res.json({ success: true });
      }
    );
  });
});

// Delete pedido
app.delete('/api/pedidos/:id', authenticateToken, (req, res) => {
  // Verifica se o usuário tem permissão para deletar
  const checkQuery = req.user.role === 'admin'
    ? 'SELECT id FROM pedidos WHERE id = ?'
    : 'SELECT id FROM pedidos WHERE id = ? AND created_by = ?';
  
  const checkParams = req.user.role === 'admin'
    ? [req.params.id]
    : [req.params.id, req.user.id];

  db.get(checkQuery, checkParams, (err, pedido) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao verificar pedido.' });
    }
    if (!pedido) {
      return res.status(403).json({ error: 'Você não tem permissão para deletar este pedido.' });
    }

    // Deleta o pedido
    db.run('DELETE FROM pedidos WHERE id = ?', [req.params.id], (err) => {
      if (err) {
        return res.status(500).json({ error: 'Erro ao deletar pedido.' });
      }

      db.run('DELETE FROM historico WHERE pedido_id = ?', [req.params.id]);
      
      res.json({ success: true });
    });
  });
});

// Get history
app.get('/api/pedidos/:id/historico', authenticateToken, (req, res) => {
  db.all(`
    SELECT h.*, u.nome as usuario_nome
    FROM historico h
    JOIN users u ON h.user_id = u.id
    WHERE h.pedido_id = ?
    ORDER BY h.created_at DESC
  `, [req.params.id], (err, historico) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao buscar histórico.' });
    }
    res.json(historico || []);
  });
});

// Statistics
app.get('/api/stats', authenticateToken, (req, res) => {
  const stats = { total: 0, abertos: 0, fechados: 0, em_andamento: 0 };
  
  // Define queries baseado no role do usuário
  const whereClause = req.user.role === 'admin' ? '' : ' WHERE created_by = ?';
  const params = req.user.role === 'admin' ? [] : [req.user.id];

  db.get(`SELECT COUNT(*) as count FROM pedidos${whereClause}`, params, (err, row) => {
    if (!err && row) stats.total = row.count;

    db.get(`SELECT COUNT(*) as count FROM pedidos WHERE status = "Aberto"${req.user.role === 'admin' ? '' : ' AND created_by = ?'}`, 
      req.user.role === 'admin' ? [] : [req.user.id], (err, row) => {
      if (!err && row) stats.abertos = row.count;

      db.get(`SELECT COUNT(*) as count FROM pedidos WHERE status = "Fechado"${req.user.role === 'admin' ? '' : ' AND created_by = ?'}`, 
        req.user.role === 'admin' ? [] : [req.user.id], (err, row) => {
        if (!err && row) stats.fechados = row.count;

        db.get(`SELECT COUNT(*) as count FROM pedidos WHERE status = "Em Andamento"${req.user.role === 'admin' ? '' : ' AND created_by = ?'}`, 
          req.user.role === 'admin' ? [] : [req.user.id], (err, row) => {
          if (!err && row) stats.em_andamento = row.count;
          
          res.json(stats);
        });
      });
    });
  });
});

// ============ ROTAS DE ATENDIMENTOS ============

// Get all atendimentos
app.get('/api/atendimentos', authenticateToken, (req, res) => {
  const query = req.user.role === 'admin' 
    ? `SELECT a.*, u.nome as criado_por_nome
       FROM atendimentos a
       LEFT JOIN users u ON a.created_by = u.id
       ORDER BY a.data_atendimento DESC, a.created_at DESC`
    : `SELECT a.*, u.nome as criado_por_nome
       FROM atendimentos a
       LEFT JOIN users u ON a.created_by = u.id
       WHERE a.created_by = ?
       ORDER BY a.data_atendimento DESC, a.created_at DESC`;
  
  const params = req.user.role === 'admin' ? [] : [req.user.id];
  
  db.all(query, params, (err, atendimentos) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao buscar atendimentos.' });
    }
    res.json(atendimentos || []);
  });
});

// Get atendimento by id
app.get('/api/atendimentos/:id', authenticateToken, (req, res) => {
  const query = req.user.role === 'admin'
    ? 'SELECT * FROM atendimentos WHERE id = ?'
    : 'SELECT * FROM atendimentos WHERE id = ? AND created_by = ?';
  
  const params = req.user.role === 'admin' 
    ? [req.params.id] 
    : [req.params.id, req.user.id];
  
  db.get(query, params, (err, atendimento) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao buscar atendimento.' });
    }
    if (!atendimento) {
      return res.status(404).json({ error: 'Atendimento não encontrado ou você não tem permissão para visualizá-lo.' });
    }
    res.json(atendimento);
  });
});

// Create atendimento
app.post('/api/atendimentos', authenticateToken, (req, res) => {
  const {
    data_atendimento,
    funcionario,
    cliente,
    atividade,
    realizada,
    status,
    departamento,
    observacoes
  } = req.body;

  db.run(`
    INSERT INTO atendimentos (
      data_atendimento, funcionario, cliente, atividade, realizada,
      status, departamento, observacoes, created_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `,
    [
      data_atendimento,
      funcionario,
      cliente,
      atividade,
      realizada || 'Não',
      status || 'Agendada',
      departamento,
      observacoes,
      req.user.id
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Erro ao criar atendimento.' });
      }

      res.json({ success: true, id: this.lastID });
    }
  );
});

// Update atendimento
app.put('/api/atendimentos/:id', authenticateToken, (req, res) => {
  const {
    data_atendimento,
    funcionario,
    cliente,
    atividade,
    realizada,
    status,
    departamento,
    observacoes
  } = req.body;

  const checkQuery = req.user.role === 'admin'
    ? 'SELECT id FROM atendimentos WHERE id = ?'
    : 'SELECT id FROM atendimentos WHERE id = ? AND created_by = ?';
  
  const checkParams = req.user.role === 'admin'
    ? [req.params.id]
    : [req.params.id, req.user.id];

  db.get(checkQuery, checkParams, (err, atendimento) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao verificar atendimento.' });
    }
    if (!atendimento) {
      return res.status(403).json({ error: 'Você não tem permissão para editar este atendimento.' });
    }

    db.run(`
      UPDATE atendimentos SET
        data_atendimento = ?,
        funcionario = ?,
        cliente = ?,
        atividade = ?,
        realizada = ?,
        status = ?,
        departamento = ?,
        observacoes = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `,
      [
        data_atendimento,
        funcionario,
        cliente,
        atividade,
        realizada,
        status,
        departamento,
        observacoes,
        req.params.id
      ],
      (err) => {
        if (err) {
          return res.status(500).json({ error: 'Erro ao atualizar atendimento.' });
        }

        res.json({ success: true });
      }
    );
  });
});

// Delete atendimento
app.delete('/api/atendimentos/:id', authenticateToken, (req, res) => {
  const checkQuery = req.user.role === 'admin'
    ? 'SELECT id FROM atendimentos WHERE id = ?'
    : 'SELECT id FROM atendimentos WHERE id = ? AND created_by = ?';
  
  const checkParams = req.user.role === 'admin'
    ? [req.params.id]
    : [req.params.id, req.user.id];

  db.get(checkQuery, checkParams, (err, atendimento) => {
    if (err) {
      return res.status(500).json({ error: 'Erro ao verificar atendimento.' });
    }
    if (!atendimento) {
      return res.status(403).json({ error: 'Você não tem permissão para deletar este atendimento.' });
    }

    db.run('DELETE FROM atendimentos WHERE id = ?', [req.params.id], (err) => {
      if (err) {
        return res.status(500).json({ error: 'Erro ao deletar atendimento.' });
      }
      
      res.json({ success: true });
    });
  });
});

// Statistics atendimentos
app.get('/api/stats-atendimentos', authenticateToken, (req, res) => {
  const stats = { total: 0, agendadas: 0, realizadas: 0, atrasadas: 0, canceladas: 0 };
  
  const whereClause = req.user.role === 'admin' ? '' : ' WHERE created_by = ?';
  const params = req.user.role === 'admin' ? [] : [req.user.id];

  db.get(`SELECT COUNT(*) as count FROM atendimentos${whereClause}`, params, (err, row) => {
    if (!err && row) stats.total = row.count;

    db.get(`SELECT COUNT(*) as count FROM atendimentos WHERE status = "Agendada"${req.user.role === 'admin' ? '' : ' AND created_by = ?'}`, 
      req.user.role === 'admin' ? [] : [req.user.id], (err, row) => {
      if (!err && row) stats.agendadas = row.count;

      db.get(`SELECT COUNT(*) as count FROM atendimentos WHERE status = "Realizada"${req.user.role === 'admin' ? '' : ' AND created_by = ?'}`, 
        req.user.role === 'admin' ? [] : [req.user.id], (err, row) => {
        if (!err && row) stats.realizadas = row.count;

        db.get(`SELECT COUNT(*) as count FROM atendimentos WHERE status = "Atrasada"${req.user.role === 'admin' ? '' : ' AND created_by = ?'}`, 
          req.user.role === 'admin' ? [] : [req.user.id], (err, row) => {
          if (!err && row) stats.atrasadas = row.count;

          db.get(`SELECT COUNT(*) as count FROM atendimentos WHERE status = "Cancelada"${req.user.role === 'admin' ? '' : ' AND created_by = ?'}`, 
            req.user.role === 'admin' ? [] : [req.user.id], (err, row) => {
            if (!err && row) stats.canceladas = row.count;
            
            res.json(stats);
          });
        });
      });
    });
  });
});

// Serve HTML pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'home.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.get('/pedido', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pedido.html'));
});

app.get('/atendimento', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'atendimento.html'));
});

app.get('/dashboard-atendimento', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard-atendimento.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║     🏥 SAC FORTIMED - Sistema Rodando!               ║
╠═══════════════════════════════════════════════════════╣
║  🌐 URL Local: http://localhost:${PORT}                ║
║  📁 Banco de Dados: sac_fortimed.db                   ║
║                                                       ║
║  👤 ADMINISTRADOR (vê todos os pedidos):              ║
║     📧 administrativo@fortimeddistribuidora.com.br    ║
║     🔑 Senha: Compras@01                              ║
║                                                       ║
║  👥 Usuários (veem apenas seus pedidos):              ║
║     📧 anapaula@fortimeddistribuidora.com.br          ║
║     📧 vendas01@fortimeddistribuidora.com.br          ║
║     📧 vendas02@fortimeddistribuidora.com.br          ║
║     📧 vendas03@fortimeddistribuidora.com.br          ║
║     📧 vendas04@fortimeddistribuidora.com.br          ║
║     🔑 Senha: fortimed123                             ║
╚═══════════════════════════════════════════════════════╝
  `);
});
