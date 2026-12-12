import type { FastifyInstance } from "fastify";
import * as MembershipController from '../controllers/membership.controller.ts';

export async function membershipRoutes(app: FastifyInstance) {
    app.post('/memberships', MembershipController.postCreateMembership);
    app.get('/memberships/:project_id/:user_id', MembershipController.getMembershipByProjectIdAndUserId);
    app.delete('/memberships/:project_id/:user_id', MembershipController.deleteMembership);
}