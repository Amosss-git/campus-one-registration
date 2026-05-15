import { readDb, updateSchool } from "@/lib/backend/store";

export async function GET() {
  const db = await readDb();

  return Response.json(db.school);
}

export async function PATCH(request: Request) {
  const payload = await request.json();
  const school = await updateSchool(payload);

  return Response.json(school);
}
