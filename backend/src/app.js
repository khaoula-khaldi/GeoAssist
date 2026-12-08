const express = require('express');
const authRouter = require('./routes/auth.routes');
const errorMiddleware = require ('./middlewares/errorMiddleware');

const app = express();

app.use(express.json());

app.use('/api/auth',authRouter);

app.use(errorMiddleware)

module.exports = app