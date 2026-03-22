import type { FastifyInstance, FastifyError } from "fastify";
import { Prisma } from "@prisma/client";

export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((error: FastifyError, _request, reply) => {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return reply.status(409).send({
        statusCode: 409,
        error: "Conflict",
        message: "E-mail já está na fila de espera",
      });
    }

    app.log.error(error);

    const statusCode = error.statusCode ?? 500;
    return reply.status(statusCode).send({
      statusCode,
      error: error.name ?? "Internal Server Error",
      message: error.message ?? "Erro interno do servidor",
    });
  });
}
