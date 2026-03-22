import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";

const createLeadSchema = z.object({
  email: z
    .string({ required_error: "O campo email é obrigatório" })
    .email("Formato de e-mail inválido"),
});

export async function waitlistRoutes(app: FastifyInstance) {
  app.post("/api/waitlist", async (request, reply) => {
    const parsed = createLeadSchema.safeParse(request.body);

    if (!parsed.success) {
      return reply.status(400).send({
        statusCode: 400,
        error: "Validation Error",
        message: parsed.error.errors[0].message,
      });
    }

    const lead = await prisma.lead.create({
      data: { email: parsed.data.email },
    });

    return reply.status(201).send({
      message: "E-mail adicionado à fila de espera com sucesso",
      lead: {
        id: lead.id,
        email: lead.email,
        status: lead.status,
        createdAt: lead.createdAt,
      },
    });
  });
}
