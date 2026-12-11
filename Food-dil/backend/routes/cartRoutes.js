import express from 'express'
import { add_to_cart, remove_from_cart, cart_list } from '../controllers/cartController.js'
import authMiddleware from '../middleware/auth.js';

const cartRouter = express.Router();

cartRouter.post('/add',authMiddleware, add_to_cart);
cartRouter.post('/remove', authMiddleware,remove_from_cart);
cartRouter.get('/list',authMiddleware, cart_list);

export default cartRouter;