const express = require('express');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const authRouter = require('./routes/auth.routes');
const errorMiddleware = require ('./middlewares/errorMiddleware');

const app = express();

app.use(express.json());

app.use('/api/auth',authRouter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(errorMiddleware)

module.exports = app