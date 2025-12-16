import Fastify from "fastify";
import websocket from "fastify-websocket";
import orderRoutes from "./api/orders.routes";
import { initSocket } from "./websocket/order.socket";

export function buildApp() {
  const app = Fastify();
  app.register(websocket);
  app.register(orderRoutes, { prefix: "/api/orders" });

  initSocket(app);

  return app;
}
