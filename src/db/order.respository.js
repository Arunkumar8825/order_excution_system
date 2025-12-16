"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveOrder = saveOrder;
exports.updateOrder = updateOrder;
const postgres_1 = require("./postgres");
async function saveOrder(order) {
    await postgres_1.pool.query("INSERT INTO orders(id, status, payload) VALUES ($1, $2, $3)", [order.id, order.status, order]);
}
async function updateOrder(id, status, result) {
    await postgres_1.pool.query("UPDATE orders SET status=$1, result=$2 WHERE id=$3", [status, result, id]);
}
//# sourceMappingURL=order.respository.js.map