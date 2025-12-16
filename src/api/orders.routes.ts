import { FastifyInstance } from "fastify";
import { v4 as uuid } from "uuid";
import { orderQueue } from "../queue/order.queue";
import { saveOrder } from "../db/order.respository";

export default async function routes(app: FastifyInstance) {
  app.post("/execute", async (req, reply) => {
    const body = req.body as any;
    const orderId = uuid();

    await saveOrder({
      id: orderId,
      status: "pending",
      ...body
    });

    await orderQueue.add("execute", { orderId }, {
      attempts: 3,
      backoff: { type: "exponential", delay: 1000 }
    });

    reply.send({ orderId });
  });
}
