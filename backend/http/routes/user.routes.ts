import type { FastifyInstance } from 'fastify';
import * as UserController from '../controllers/user.controller.ts';

export async function userRoutes(app: FastifyInstance){
    app.post('/users', UserController.postCreateUser);
    app.get('/users/:id', UserController.getUserById);
    app.get('/users/email/:email', UserController.getUserByEmail);
    app.put('/users/:id', UserController.putUpdateUser);
    app.delete('/users/:id', UserController.deleteUser);

}