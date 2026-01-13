const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cron = require('node-cron');

const { reconcileBalances } = require('./service/reconciliation');
const userRoutes = require('./routes/userRoute');
const loginRoutes = require('./routes/LoginRoutes');
const userPRoutes = require('./routes/userPRoute');
const ForgotPasswordRoutes = require('./routes/ForgotPasswordRoutes');
const transactionRoutes = require('./routes/transactionRoute');
const devRoute = require('./routes/devRoute');
const blockchainRoutes = require('./routes/blockChainRoutes');



cron.schedule('*/1 * * * *', async () => {
  console.log('[Cron] Running balance reconciliation...');
  await reconcileBalances();
});

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const url = process.env.dbUrl;
const port = process.env.port || 5000;

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
);

mongoose
  .connect(url)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api', userRoutes);
app.use('/api/login', loginRoutes);
app.use('/api/user', userPRoutes);
app.use('/api/forgotPassword', ForgotPasswordRoutes);
app.use('/api/transaction', transactionRoutes);
app.use('/api/dev', devRoute);
app.use('/api/blockchain', blockchainRoutes);

app.use("/uploads", express.static("uploads"));

app.listen(port, '0.0.0.0', () => {
  console.log(
    `Express app listening on ${port}`,
  );
});
