import { getProductBySlug } from "@/lib/products";
import { addOrder } from "@/lib/orders";

export async function POST(request: Request) {
  const body = await request.json();
  const { productSlug, packSize, quantity, name, email, phone, address } = body ?? {};

  const product = getProductBySlug(productSlug);
  if (!product) {
    return Response.json({ error: "Invalid product" }, { status: 400 });
  }

  const parsedQuantity = Number(quantity);
  if (
    !packSize ||
    !name ||
    !email ||
    !phone ||
    !address ||
    !Number.isFinite(parsedQuantity) ||
    parsedQuantity < 1
  ) {
    return Response.json({ error: "Missing or invalid order details" }, { status: 400 });
  }

  const order = await addOrder({
    productSlug: product.slug,
    productName: product.name,
    packSize,
    quantity: parsedQuantity,
    customer: { name, email, phone, address },
  });

  return Response.json({ order }, { status: 201 });
}
