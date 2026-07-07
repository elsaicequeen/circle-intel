import { NextResponse } from "next/server";
import { duneQueryById, DUNE_QUERY_IDS } from "@/lib/dune";

export const revalidate = 3600;

export async function GET() {
  try {
    const rows = await duneQueryById(DUNE_QUERY_IDS.cctpCorridors);
    return NextResponse.json({ data: rows, source: "dune" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch CCTP corridor data";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
