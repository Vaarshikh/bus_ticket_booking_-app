// const express = require('express');
// const cors = require('cors');
// const sequelize = require('./config/database');
// const Ticket = require('./models/Ticket');

// const app = express();
// const PORT = process.env.PORT || 8080;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.post('/api/tickets', async (req, res) => {
//   try {
//     const ticket = await Ticket.create(req.body);
//     res.status(201).json(ticket);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// });

// app.get('/api/tickets', async (req, res) => {
//   try {
//     const tickets = await Ticket.findAll();
//     res.json(tickets);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// app.get('/api/tickets/:id', async (req, res) => {
//   try {
//     const ticket = await Ticket.findByPk(req.params.id);
//     if (!ticket) {
//       return res.status(404).json({ error: 'Ticket not found' });
//     }
//     res.json(ticket);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// app.put('/api/tickets/:id', async (req, res) => {
//   try {
//     const ticket = await Ticket.findByPk(req.params.id);
//     if (!ticket) {
//       return res.status(404).json({ error: 'Ticket not found' });
//     }
//     await ticket.update(req.body);
//     res.json(ticket);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// });

// app.delete('/api/tickets/:id', async (req, res) => {
//   try {
//     const ticket = await Ticket.findByPk(req.params.id);
//     if (!ticket) {
//       return res.status(404).json({ error: 'Ticket not found' });
//     }
//     await ticket.destroy();
//     res.status(204).send();
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // Database connection and server start
// sequelize.sync().then(() => {
//   console.log('Database connected successfully');
//   app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
//   });
// }).catch(err => {
//   console.error('Unable to connect to the database:', err);
// // }); 




const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const Ticket = require('./models/Ticket');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/tickets', async (req, res) => {
  try {
    const ticket = await Ticket.create(req.body);
    res.status(201).json(ticket);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/tickets', async (req, res) => {
  try {
    const tickets = await Ticket.findAll();
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/tickets/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/tickets/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    await ticket.update(req.body);
    res.json(ticket);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/tickets/:id', async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    await ticket.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Database connection and server start
sequelize.sync().then(() => {
  console.log('✅ Database connected successfully');
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
}).catch(err => {
  console.error('❌ Unable to connect to the database:', err);
});
