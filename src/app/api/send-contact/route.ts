import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body;

    // Отправляем в CRM
    try {
      const crmPayload = JSON.stringify({
        name,
        phone,
        email,
        message,
        source: "uralstroyderevo.ru",
        createdAt: new Date().toISOString(),
      });
      
      const crmResponse = await fetch("https://uralstroysrm-rusakdeveloper.mia0.amvera.tech/api/leads", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: crmPayload,
      });
      console.log(`CRM ответ: ${crmResponse.status}`);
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
