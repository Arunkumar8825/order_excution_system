"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = routes;
const fastify_1 = require("fastify");
const uuid_1 = require("uuid");
const order_queue_1 = require("../queue/order.queue");
const order_respository_1 = require("../db/order.respository");
async function routes(app) {
    app.post("/execute", async (req, reply) => {
        const body = req.body;
        const orderId = (0, uuid_1.v4)();
        await (0, order_respository_1.saveOrder)({
            id: orderId,
            status: "pending",
            ...body
        });
        await order_queue_1.orderQueue.add("execute", { orderId }, {
            attempts: 3,
            backoff: { type: "exponential", delay: 1000 }
        });
        reply.send({ orderId });
    });
}
//# sourceMappingURL=orders.routes.js.map