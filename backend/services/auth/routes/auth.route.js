import express from 'express';
import * as authRoute from '../controllers/auth.controller.js';

const route = express.Router();

route.post('/login', authRoute.login);
route.get('/logout', authRoute.logout);

export default route
