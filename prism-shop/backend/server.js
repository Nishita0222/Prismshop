require('dotenv').config();
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require('express'), cors = require('cors'), mongoose = require('mongoose');
const app = express();
app.use(cors({ origin: (process.env.CLIENT_URL || '').split(',') }));
app.use(express.json());
app.get('/', (q, s) => s.json({ ok: true, service: 'Prism Shop API' }));   // Render health check
app.use('/api', require('./src/routes'));
mongoose.connect(process.env.MONGO_URI).then(() =>
  app.listen(process.env.PORT || 5000, () => console.log('API running'))).catch(e => { console.error(e); process.exit(1); });
