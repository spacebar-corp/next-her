import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";

type Payload = {
  name: string;
  email: string;
  kakao?: string;
  city?: string;
  experience?: string;
};

function isEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "잘못된 요청 형식" }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  if (!name || !email || !isEmail(email)) {
    return NextResponse.json(
      { error: "이름과 올바른 이메일이 필요합니다" },
      { status: 400 },
    );
  }

  const record = {
    ts: new Date().toISOString(),
    name,
    email,
    kakao: body.kakao?.trim() ?? "",
    city: body.city?.trim() ?? "",
    experience: body.experience?.trim() ?? "",
  };

  const dataDir = path.join(process.cwd(), "data");
  const file = path.join(dataDir, "leads.jsonl");
  await fs.mkdir(dataDir, { recursive: true });
  await fs.appendFile(file, JSON.stringify(record) + "\n", "utf8");

  console.log("[apply] new lead:", record);

  return NextResponse.json({ ok: true });
}
