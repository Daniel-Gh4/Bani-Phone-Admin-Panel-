import { connectedToDB } from "@/lib/mongodb";
import Order from "../../../models/Order";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectedToDB();
    const orders = await Order.find({});
    return NextResponse.json(orders, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err }, { status: 500 });
  }
}
