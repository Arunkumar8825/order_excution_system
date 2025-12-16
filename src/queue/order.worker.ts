import { Worker } from "bullmq";
import { redis } from "../config/redis";
import { MockDexRouter } from "../dex/mockDexRouter";
import { emitStatus } from "../websocket/order.socket";
import { updateOrder } from "../db/order.repository";

const router = new MockDexRouter();

new Worker(
  "orders",
  async job => {
    const { orderId } = job.data;

    emitStatus(orderId, { status: "routing" });

    const [r, m] = await Promise.all([
      router.getRaydiumQuote(1),
      router.getMeteoraQuote(1)
    ]);

    const best = r.price > m.price ? r : m;

    emitStatus(orderId, { status: "building", dex: best.dex });

    emitStatus(orderId, { status: "submitted" });

    const result = await router.executeSwap(best.dex);

    emitStatus(orderId, {
      status: "confirmed",
      ...result
    });

    await updateOrder(orderId, "confirmed", result);
  },
  { connection: redis, concurrency: 10 }
);
