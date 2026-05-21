require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const logger = require('./config/logger');
const { initSocket } = require('./socket/socketServer');
const { sequelize } = require('./models');
const seedDatabase = require('./seeders/seedDatabase');
const { startSimulation } = require('./services/simulationEngine');

const app = express();
const server = http.createServer(app);

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000
});
app.use(limiter);

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/parking', require('./routes/parkingRoutes'));
app.use('/api/infrastructure', require('./routes/infrastructureRoutes'));
app.use('/api/security', require('./routes/securityRoutes'));

app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Smart Parking API is running', data: {} });
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal Server Error' });
});

initSocket(server);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Database connection established successfully.');
    
    // Sync models to database
    await sequelize.sync();
    logger.info('Database synchronized.');

    // Seed database
    await seedDatabase();
    
    server.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      // Start Simulation Engine
      startSimulation();
    });
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

startServer();
