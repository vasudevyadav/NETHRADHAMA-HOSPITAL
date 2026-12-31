import { NextResponse } from "next/server";

const endpoint = process.env.BOOKING_GATEWAY;
const token = process.env.BOOKING_TOKEN;

const unavailable = () =>
  NextResponse.json({ error: "Booking unavailable" }, { status: 503 });

async function gateway(body: object) {
  if (!endpoint?.startsWith("https://") || !token) throw Error();
  const result = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
    redirect: "error",
  });
  if (!result.ok) throw Error();
  return result.json();
}

export async function GET(request: Request) {
  const doctor = new URL(request.url).searchParams.get("doctor")?.slice(0, 120);
  try {
    const { profiles } = await gateway({ action: "availability", doctor });
    return NextResponse.json({
      profiles: profiles.filter(
        (p: { doctor: string }) => !doctor || doctor === p.doctor,
      ),
    });
  } catch {
    return unavailable();
  }
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  try {
    const { action, id, patient, visit, doctor, profile, date, time, payment } =
      await request.json();
    if (
      !["lead", "callback", "order", "confirm"].includes(action) ||
      typeof id !== "string" ||
      !/^[-\w]{10,80}$/.test(id)
    )
      throw Error();
    const lead = ["lead", "callback"].includes(action);
    if (
      lead &&
      (!patient.name.trim() ||
        !/^\d{10}$/.test(patient.phone) ||
        !/^\S+@\S+\.\S+$/.test(patient.email))
    )
      return new Response(null, { status: 400 });

    if (lead) {
      const { source, landingPage, campaign, utmSource, medium } = visit;
      const { name, phone, email, type } = patient;
      const result = await gateway({
        action,
        id,
        patient: { name, phone, email, type },
        visit: { source, landingPage, campaign, utmSource, medium },
        doctor,
        status: "Pending",
        paid: ["Google Ads", "Meta Ads"].includes(source),
      });
      if (result.saved !== true) throw Error();
      return NextResponse.json({ saved: true });
    }
    const result = await gateway({
      action,
      id,
      profile,
      date,
      time,
      payment: action === "confirm" ? payment : undefined,
    });
    if (action === "order" && result.orderId && result.key && result.amount > 0)
      return NextResponse.json({
        orderId: result.orderId,
        key: result.key,
        amount: result.amount,
      });
    if (
      action === "confirm" &&
      result.status === "Completed" &&
      result.reference
    )
      return NextResponse.json({ reference: result.reference });
    return unavailable();
  } catch {
    return unavailable();
  }
}
