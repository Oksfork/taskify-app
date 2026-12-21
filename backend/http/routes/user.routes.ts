import type { FastifyInstance } from 'fastify';
import * as UserController from '../controllers/user.controller.ts';

export async function userRoutes(app: FastifyInstance){
    app.post('/users', { preHandler: [app.authenticate ] } , UserController.postCreateUser);
    app.get('/users/:id', { preHandler: [app.authenticate ] } , UserController.getUserById);
    app.get('/users/email/:email', { preHandler: [app.authenticate ] } , UserController.getUserByEmail);
    app.put('/users/:id', { preHandler: [app.authenticate ] } , UserController.putUpdateUser);
    app.delete('/users/:id', { preHandler: [app.authenticate ] } , UserController.deleteUser);

}