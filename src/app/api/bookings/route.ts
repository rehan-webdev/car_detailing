import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { bookings } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, phone, carModel, selectedPackage, date, message } =
      body;

    if (!name || !email || !carModel || !selectedPackage) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const [booking] = await db
      .insert(bookings)
      .values({
        name,
        email,
        phone: phone || null,
        carModel,
        selectedPackage,
        preferredDate: date || null,
        message: message || null,
      })
      .returning();

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const allBookings = await db.select().from(bookings);
    return NextResponse.json({ bookings: allBookings });
  } catch (error) {
    console.error("Fetch bookings error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}
