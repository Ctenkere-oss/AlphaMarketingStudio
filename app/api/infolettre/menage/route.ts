import { NextResponse } from "next/server";
import { infolettreConfiguree, menage } from "@/lib/infolettre";

export const runtime = "nodejs";

/**
 * Appelé une fois par jour par la fonction planifiée Netlify
 * netlify/functions/menage-infolettre.mjs, qui joint
 * `Authorization: Bearer <CRON_SECRET>` à l'appel. Sans ce secret, la route
 * refuse tout, pour que personne d'autre ne puisse la déclencher.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (!infolettreConfiguree()) {
    return NextResponse.json({ ok: true, ignore: "infolettre non configurée" });
  }

  try {
    const bilan = await menage();
    console.info("[infolettre] ménage", bilan);
    return NextResponse.json({ ok: true, ...bilan });
  } catch (error) {
    console.error("[infolettre] échec du ménage", error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
