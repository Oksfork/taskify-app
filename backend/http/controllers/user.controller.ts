import type { FastifyRequest, FastifyReply } from 'fastify';
import type { UserInput } from '../../types/user.ts';
import * as UserServices from '../../services/user.service.ts';

export async function postCreateUser(req: FastifyRequest, res: FastifyReply){
    const input = req.body as UserInput;
    const user = await UserServices.createUser(input);
    res.status(201).send(user);
}

export async function getUserById(req: FastifyRequest, res: FastifyReply){
    const { id } = req.params as { id: string };
    const user = await UserServices.getUserById(Number(id));
    res.status(200).send(user);
} 

export async function getUserByEmail(req: FastifyRequest, res: FastifyReply){
    const { email } = req.params as { email: string };
    const user = await UserServices.getUserByEmail(email);
    res.status(200).send(user);
}

export async function putUpdateUser(req: FastifyRequest, res: FastifyReply){
    const { id } = req.params as { id: string };
    const input = req.body as UserInput;
    const user = await UserServices.updateUser(Number(id), input);
    res.status(200).send(user);
}

export async function deleteUser(req: FastifyRequest, res: FastifyReply){
    const { id } = req.params as { id: string };
    const user = await UserServices.deleteUser(Number(id));
    res.status(200).send(user);
}