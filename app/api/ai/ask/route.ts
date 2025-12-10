
import { NextResponse } from 'next/server';
import { products } from '@/data/product';

export async function POST(req: Request) {
  const { productId, message, history } = await req.json();

  const product = products.find((p) => p.id === productId);

  if (!product) return NextResponse.json({ answer: 'Product not found.' });

  // For now, we mock AI response
  const answer = `This is a response for "${message}" about ${product.name}.`;

  return NextResponse.json({ answer });
}
