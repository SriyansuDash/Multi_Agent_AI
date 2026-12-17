import express from 'express';
import config from '../config/config.js';
import proxy from 'express-http-proxy';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import protect from '../middleware/auth.middleware.js';
import { getCurrentUser } from '../controller/user.controller.js';

const app = express();
app.use(cors({
    origin: config.FRONTEND_URL,
    credentials: true
}));
app.use(cookieParser());
app.use('/api/auth', proxy(config.AUTH_SERVICE, {
    proxyErrorHandler: (err, res, next) => {
        console.error("Gateway proxy error to Auth Service:", err.message);
        res.status(502).json({ error: "Auth service is unavailable", details: err.message });
    }
}));
app.get('/api/getme', protect,getCurrentUser);
app.get('/', (req, res) => {
    res.json({ message: "This is gateway" });
});


export default app;