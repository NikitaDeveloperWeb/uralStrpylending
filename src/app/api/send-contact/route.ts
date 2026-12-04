import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body;

    // Отправляем в CRM
    try {
      const crmPayload = {
        clientName: name,
        clientPhone: phone,
        clientEmail: email || undefined,
        comment: message || undefined,
      };

      const crmResponse = await fetch(
        "https://uralstroysrm-rusakdeveloper.mia0.amvera.tech/api/leads/public",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(crmPayload),
        }
      );

      const crmData = await crmResponse.json().catch(() => null);
      console.log(`CRM ответ: ${crmResponse.status}`, crmData);
    } catch (crmError) {
      console.error("Ошибка отправки в CRM:", crmError);
    }

    console.log(`Заявка отправлена в CRM: ${name}, ${phone}`);

    return NextResponse.json(
      { message: "Заявка успешно отправлена" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Ошибка отправки:", error);
    return NextResponse.json(
      { message: "Ошибка отправки" },
      { status: 500 }
    );
  }
}
