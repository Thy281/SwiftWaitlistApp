import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { authMiddleware } from "../middleware/auth.js";

const paramsSchema = z.object({
  id: z.string().uuid(),
});

const batchAcceptSchema = z.object({
  count: z.number().min(1).max(100),
});

export async function adminRoutes(app: FastifyInstance) {
  app.addHook("onRequest", authMiddleware);

  app.get("/api/admin/stats", async (_request, reply) => {
    const [total, pending, accepted, rejected, nextBatch] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { status: "pending" } }),
      prisma.lead.count({ where: { status: "accepted" } }),
      prisma.lead.count({ where: { status: "rejected" } }),
      prisma.lead.findMany({
        where: { status: "pending" },
        orderBy: { createdAt: "asc" },
        take: 5,
        select: {
          id: true,
          email: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    // Simple position logic: unapproved leads are ordered by createdAt
    const nextInQueue = nextBatch.map((lead, index) => ({
      ...lead,
      position: index + 1,
    }));

    // Mock recent logs for now or fetch if intended
    const recentLogs = await prisma.log.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
    });

    return reply.send({
      stats: {
        total,
        pending,
        accepted,
        rejected,
        nextInQueue,
      },
      limit: {
        enabled: true,
        max: 100,
        used: accepted, // simplified logic
        remaining: Math.max(0, 100 - accepted),
      },
      recentLogs,
    });
  });

  app.get("/api/admin/leads", async (request, reply) => {
    const { format, status } = request.query as {
      format?: string;
      status?: string;
    };

    const where = status ? { status } : {};

    const leads = await prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    if (format === "csv") {
      const header = "id,email,status,createdAt,acceptedAt";
      const rows = leads.map(
        (l) =>
          `${l.id},${l.email},${l.status},${l.createdAt.toISOString()},${l.acceptedAt?.toISOString() ?? ""}`
      );
      const csv = [header, ...rows].join("\n");

      return reply
        .header("Content-Type", "text/csv")
        .header("Content-Disposition", "attachment; filename=leads.csv")
        .send(csv);
    }

    const stats = {
      total: await prisma.lead.count(),
      pending: await prisma.lead.count({ where: { status: "pending" } }),
      accepted: await prisma.lead.count({ where: { status: "accepted" } }),
      rejected: await prisma.lead.count({ where: { status: "rejected" } }),
    };

    return reply.send({
      stats,
      total: leads.length,
      leads: leads.map((l) => ({ ...l, position: null })), // simplified
    });
  });

  app.patch("/api/admin/leads/:id/accept", {
    schema: {
      body: false,
    },
  }, async (request, reply) => {
    const { id } = paramsSchema.parse(request.params);

    const lead = await prisma.lead.update({
      where: { id },
      data: {
        status: "accepted",
        acceptedAt: new Date(),
        logs: {
          create: {
            action: "accepted",
            performedBy: "admin",
          },
        },
      },
    });

    return reply.send({ success: true, lead });
  });

  app.patch("/api/admin/leads/:id/reject", {
    schema: {
      body: false,
    },
  }, async (request, reply) => {
    const { id } = paramsSchema.parse(request.params);

    const lead = await prisma.lead.update({
      where: { id },
      data: {
        status: "rejected",
        logs: {
          create: {
            action: "rejected",
            performedBy: "admin",
          },
        },
      },
    });

    return reply.send({ success: true, lead });
  });

  app.patch("/api/admin/leads/:id/revert", {
    schema: {
      body: false,
    },
  }, async (request, reply) => {
    const { id } = paramsSchema.parse(request.params);

    const lead = await prisma.lead.update({
      where: { id },
      data: {
        status: "pending",
        acceptedAt: null,
        logs: {
          create: {
            action: "reverted",
            performedBy: "admin",
          },
        },
      },
    });

    return reply.send({ success: true, lead });
  });
  app.post("/api/admin/leads/accept-batch", async (request, reply) => {
    const { count } = batchAcceptSchema.parse(request.body);

    const pendingLeads = await prisma.lead.findMany({
      where: { status: "pending" },
      orderBy: { createdAt: "asc" },
      take: count,
    });

    const ids = pendingLeads.map((l) => l.id);

    if (ids.length > 0) {
      await prisma.$transaction([
        prisma.lead.updateMany({
          where: { id: { in: ids } },
          data: { status: "accepted", acceptedAt: new Date() },
        }),
        prisma.log.createMany({
          data: ids.map((id) => ({
            leadId: id,
            action: "batch_accepted",
            performedBy: "admin",
          })),
        }),
      ]);
    }

    return reply.send({
      success: true,
      accepted: ids.length,
      requested: count,
    });
  });

  app.get("/api/admin/logs", async (request, reply) => {
    const { leadId } = request.query as { leadId?: string };
    const where = leadId ? { leadId } : {};

    const logs = await prisma.log.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return reply.send({
      total: logs.length,
      logs,
    });
  });
}
