import { NextResponse } from "next/server";

// Free, key-less sources:
//  - Spot XAU/XAG in USD: https://api.gold-api.com
//  - USD -> INR:          https://open.er-api.com (fallback: frankfurter.dev)
const OUNCE_TO_GRAM = 31.1035;

// India import duty (BCD + AIDC) added on top of the international price.
// Override with METAL_IMPORT_DUTY_PERCENT in .env.local if the govt changes it.
const IMPORT_DUTY_PERCENT = Number(process.env.METAL_IMPORT_DUTY_PERCENT ?? 6);

const KARATS = [24, 22, 18, 14] as const;

export const revalidate = 300;

async function getJson(url: string) {
  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

async function getUsdInr(): Promise<number> {
  try {
    const d = await getJson("https://open.er-api.com/v6/latest/USD");
    if (d?.rates?.INR) return d.rates.INR;
  } catch {}
  const d = await getJson("https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR");
  return d.rates.INR;
}

export async function GET() {
  try {
    const [xau, xag, usdInr] = await Promise.all([
      getJson("https://api.gold-api.com/price/XAU"),
      getJson("https://api.gold-api.com/price/XAG"),
      getUsdInr(),
    ]);

    const factor = (usdInr / OUNCE_TO_GRAM) * (1 + IMPORT_DUTY_PERCENT / 100);
    const gold24 = xau.price * factor; // INR per gram, 24K
    const silver = xag.price * factor; // INR per gram, fine silver

    const gold: Record<string, number> = {};
    for (const k of KARATS) gold[`${k}K`] = Math.round((gold24 * k) / 24);

    return NextResponse.json({
      gold,
      silver: Math.round(silver * 100) / 100,
      usdInr,
      importDutyPercent: IMPORT_DUTY_PERCENT,
      updatedAt: xau.updatedAt,
    });
  } catch (error) {
    console.error("Metal price fetch failed:", error);
    return NextResponse.json({ error: "Failed to fetch metal prices" }, { status: 502 });
  }
}
