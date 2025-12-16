"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bullmq_1 = require("bullmq");
const redis_1 = require("../config/redis");
const mockDexRouter_1 = require("../dex/mockDexRouter");
const order_socket_1 = require("../websocket/order.socket");
const order_repository_1 = require("../db/order.repository");
const router = new mockDexRouter_1.MockDexRouter();
new bullmq_1.Worker("orders", async (job) => {
    const { orderId } = job.data;
    (0, order_socket_1.emitStatus)(orderId, { status: "routing" });
    const [r, m] = await Promise.all([
        router.getRaydiumQuote(1),
        router.getMeteoraQuote(1)
    ]);
    const best = r.price > m.price ? r : m;
    (0, order_socket_1.emitStatus)(orderId, { status: "building", dex: best.dex });
    (0, order_socket_1.emitStatus)(orderId, { status: "submitted" });
    const result = await router.executeSwap(best.dex);
    (0, order_socket_1.emitStatus)(orderId, {
        status: "confirmed",
        ...result
    });
    await (0, order_repository_1.updateOrder)(orderId, "confirmed", result);
}, { connection: redis_1.redis, concurrency: 10 });
//# sourceMappingURL=order.worker.js.map