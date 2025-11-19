import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  ctx: { params: Promise<{ id: string[] }> }
) {
  const { id } = await ctx.params;
  console.log(id, 123);
  return NextResponse.json({ message: `Hello wrld ${id}` })
}