import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import { registerErrorHandler } from "./plugins/error-handler.js";
import { waitlistRoutes } from "./routes/waitlist.js";
import { adminRoutes } from "./routes/admin.js";
import { prisma } from "./lib/prisma.js";

const app = Fastify({
  logger: true,
});

await app.register(cors, {
  origin: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
});

app.addContentTypeParser("application/json", (request, body, done) => {
  if (Buffer.isBuffer(body) && body.length === 0) {
    return done(null, {});
  }
  done(null, body);
});

registerErrorHandler(app);

app.register(waitlistRoutes);
app.register(adminRoutes);

app.get("/health", async () => ({ status: "ok" }));

const PORT = Number(process.env.PORT) || 3000;

async function start() {
  try {
    await prisma.$connect();
    app.log.info("Conectado ao banco de dados PostgreSQL");

    await app.listen({ port: PORT, host: "0.0.0.0" });
    app.log.info(`Servidor rodando na porta ${PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
