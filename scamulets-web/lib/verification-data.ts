import { getVerificationRecord } from "@/lib/services/data-service";

export function findVerificationRecord(query: string) {
  return getVerificationRecord(query);
}
