import express from 'express'
import { login, register, get_user_Name } from '../controllers/userController.js'
import authMiddleware from '../middleware/auth.js'

const userRouter = express.Router()

userRouter.post('/login', login);
userRouter.post('/register', register);
userRouter.get('/name', authMiddleware, get_user_Name);

export default userRouter;