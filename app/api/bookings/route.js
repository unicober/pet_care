import { NextResponse } from "next/server";
import pg from "pg";

export const runtime = "nodejs";

const { Pool } = pg;

let pool;

function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.POSTGRES_SSL === "disable" ? false : { rejectUnauthorized: false },
    });
  }

  return pool;
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request) {
  let payload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "提交内容格式不正确。" }, { status: 400 });
  }

  const booking = {
    appointmentDate: cleanText(payload.date),
    appointmentTime: cleanText(payload.time),
    customerName: cleanText(payload.name),
    phone: cleanText(payload.phone),
    petType: cleanText(payload.pet),
    servicePlan: cleanText(payload.plan),
    note: cleanText(payload.note),
  };

  const requiredFields = [
    booking.appointmentDate,
    booking.appointmentTime,
    booking.customerName,
    booking.phone,
    booking.petType,
    booking.servicePlan,
  ];

  if (requiredFields.some((value) => !value)) {
    return NextResponse.json({ error: "请完整填写预约信息。" }, { status: 400 });
  }

  try {
    const result = await getPool().query(
      `
        insert into public.appointments (
          appointment_date,
          appointment_time,
          customer_name,
          phone,
          pet_type,
          service_plan,
          note
        )
        values ($1, $2, $3, $4, $5, $6, $7)
        returning id, created_at
      `,
      [
        booking.appointmentDate,
        booking.appointmentTime,
        booking.customerName,
        booking.phone,
        booking.petType,
        booking.servicePlan,
        booking.note || null,
      ],
    );

    return NextResponse.json({ booking: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Failed to create booking", error);
    return NextResponse.json({ error: "预约暂时提交失败，请稍后再试。" }, { status: 500 });
  }
}
