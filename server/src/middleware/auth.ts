import type { FastifyRequest, FastifyReply } from "fastify";

export async function authMiddleware(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const secretKey = process.env.ADMIN_SECRET_KEY;

  if (!secretKey) {
    return reply.status(500).send({
      statusCode: 500,
      error: "Internal Server Error",
      message: "ADMIN_SECRET_KEY não configurada no servidor",
    });
  }

  const provided = request.headers["x-api-key"];

  if (!provided || provided !== secretKey) {
    return reply.status(401).send({
      statusCode: 401,
      error: "Unauthorized",
      message: "Chave de acesso inválida ou ausente",
    });
  }
}
