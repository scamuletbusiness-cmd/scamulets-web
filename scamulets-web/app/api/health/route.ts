import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/client";

export async function GET() {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return NextResponse.json({
      status: "error",
      message: "Supabase client not initialized",
    });
  }

  const { data, error } = await supabase
    .from("amulets")
    .select("*")
    .limit(1);

  return NextResponse.json({
    status: error ? "error" : "connected",
    error,
    data,
  });
}
