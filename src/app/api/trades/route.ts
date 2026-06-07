import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const sort = searchParams.get("sort") || "date";
  const order = searchParams.get("order") || "desc";
  const instrument = searchParams.get("instrument");
  const direction = searchParams.get("direction");

  const where: Record<string, unknown> = { userId: session.user.id };
  if (instrument) where.instrument = instrument;
  if (direction) where.direction = direction;

  const trades = await prisma.trade.findMany({
    where,
    orderBy: { [sort]: order },
  });

  return NextResponse.json(trades);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const trade = await prisma.trade.create({
      data: {
        userId: session.user.id,
        date: new Date(body.date),
        instrument: body.instrument,
        direction: body.direction,
        entryPrice: parseFloat(body.entryPrice),
        exitPrice: parseFloat(body.exitPrice),
        quantity: parseInt(body.quantity, 10),
        notes: body.notes || null,
      },
    });

    return NextResponse.json(trade, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid trade data" },
      { status: 400 }
    );
  }
}
