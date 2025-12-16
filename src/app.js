"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildApp = buildApp;
const fastify_1 = __importDefault(require("fastify"));
const fastify_websocket_1 = __importDefault(require("fastify-websocket"));
const orders_routes_1 = __importDefault(require("./api/orders.routes"));
const order_socket_1 = require("./websocket/order.socket");
function buildApp() {
    const app = (0, fastify_1.default)();
    app.register(fastify_websocket_1.default);
    app.register(orders_routes_1.default, { prefix: "/api/orders" });
    (0, order_socket_1.initSocket)(app);
    return app;
}
//# sourceMappingURL=app.js.map