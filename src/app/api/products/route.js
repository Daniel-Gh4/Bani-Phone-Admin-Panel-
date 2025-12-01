import { connectedToDB } from "@/lib/mongodb";
import Product from "../../../models/Product";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectedToDB();
    const products = await Product.find({});
    return NextResponse.json(products, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: err }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectedToDB();
    const data = await req.json();
    const newProduct = new Product(data);
    newProduct.save();
    return NextResponse.json({ status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err }, { status: 500 });
  }
}
