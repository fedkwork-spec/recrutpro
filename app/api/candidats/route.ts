import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const offre_id = searchParams.get("offre_id");

  let query = supabase
    .from("candidatures")
    .select("*")
    .order("created_at", { ascending: false });

  if (offre_id) {
    query = query.eq("offre_id", offre_id);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data || []);
}