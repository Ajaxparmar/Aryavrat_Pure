import { randomUUID } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type Order = {
  id: string;
  createdAt: string;
  productSlug: string;
  productName: string;
  packSize: string;
  quantity: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
};

const ORDERS_FILE = path.join(process.cwd(), "data", "orders.json");

async function readOrders(): Promise<Order[]> {
  try {
    const raw = await readFile(ORDERS_FILE, "utf-8");
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

export async function addOrder(input: Omit<Order, "id" | "createdAt">): Promise<Order> {
  const order: Order = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  };

  const orders = await readOrders();
  orders.push(order);

  await mkdir(path.dirname(ORDERS_FILE), { recursive: true });
  await writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));

  return order;
}
