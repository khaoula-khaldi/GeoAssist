require('dotenv').config();

const app = require('./app');
const connectDb = require('./config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectDb();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Server startup failed:', err.message);
        process.exit(1);
    }
}

startServer();