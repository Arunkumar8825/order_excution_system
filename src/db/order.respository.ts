import { pool } from "./postgres";

export async function saveOrder(order: any) {
  await pool.query(
    "INSERT INTO orders(id, status, payload) VALUES ($1, $2, $3)",
    [order.id, order.status, order]
  );
}

export async function updateOrder(id: string, status: string, result: any) {
  await pool.query(
    "UPDATE orders SET status=$1, result=$2 WHERE id=$3",
    [status, result, id]
  );
}
