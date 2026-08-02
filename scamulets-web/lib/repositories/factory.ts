import { MockDataRepository } from "@/lib/repositories/mock-data-repository";
import { PostgresRepository } from "@/lib/repositories/postgres-repository";
import { SupabaseRepository } from "@/lib/repositories/supabase-repository";
import type { DataRepository } from "@/lib/repositories/types";
import type { DataSource } from "@/lib/models";

export function createDataRepository(): DataRepository {
  const selectedSource = (process.env.NEXT_PUBLIC_DATA_SOURCE ?? process.env.DATA_SOURCE ?? "mock") as DataSource;

  if (selectedSource === "postgres") {
    return new PostgresRepository();
  }

  if (selectedSource === "supabase") {
    return new SupabaseRepository();
  }

  return new MockDataRepository();
}
