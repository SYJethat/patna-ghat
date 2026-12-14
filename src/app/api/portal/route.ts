import { NextResponse } from "next/server";
import { readPortalStore } from "@/services/portal.service";

export async function GET() {
  const store = await readPortalStore();
  // Strip private citizen complaints before returning public portal data
  const { complaints: _privateComplaints, ...publicData } = store;
  return NextResponse.json({
    ...publicData,
    complaintStats: {
      total: _privateComplaints.length,
      resolved: _privateComplaints.filter((c) => c.status === "RESOLVED").length,
    },
  });
}
