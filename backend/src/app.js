const express = require('express');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const cors = require('cors');


const authRouter = require('./routes/auth.routes');
const sectorRoutes = require('./routes/sector.routes');
const siteRoutes = require('./routes/site.routes');
const interventionRoutes = require('./routes/intervention.routes');
const technicienRoutes = require('./routes/technicien.routes');

const errorMiddleware = require ('./middlewares/errorMiddleware');

const app = express();

app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use('/api/auth',authRouter);
app.use('/api/secteurs', sectorRoutes);
app.use('/api/sites', siteRoutes);
app.use('/api/interventions', interventionRoutes);
app.use('/api/techniciens', technicienRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));



app.use(errorMiddleware)

module.exports = app