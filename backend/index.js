const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

const userRoutes = require('./routes/userRoute');
const loginRoutes = require('./routes/LoginRoutes');
const userPRoutes = require('./routes/userPRoute');
const ForgotPasswordRoutes = require('./routes/ForgotPasswordRoutes');
const fundTransferRoutes = require('./routes/FundTransferRoutes');

dotenv.config({path: '../.env'});

const app = express();
const url = process.env.dbUrl;
const port = process.env.port || 5000;

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
);

app.use(express.json());

mongoose
  .connect(url)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api', userRoutes);
app.use('/api/login', loginRoutes);
app.use('/api/profile', userPRoutes);
app.use('/api/forgotPassword', ForgotPasswordRoutes);
app.use("/uploads", express.static("uploads"));
app.use('/api/transfer',fundTransferRoutes );

app.listen(port, '0.0.0.0', () => {
  console.log(
    `Express app listening on ${port}`,
  );
});
