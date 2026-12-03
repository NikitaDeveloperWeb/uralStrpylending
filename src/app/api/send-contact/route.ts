import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

type Submission = {
  _id?: ObjectId;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
  viewedAt: string | null;
  status: string;
};

const DB_NAME = "uralstroywood";
const COLLECTION_NAME = "submissions";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body;

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const submissions = db.collection<Submission>(COLLECTION_NAME);

    const newSubmission: Submission = {
      name,
      phone,
      email,
      message,
      createdAt: new Date().toISOString(),
      viewedAt: null,
      status: "new",
    };

    const result = await submissions.insertOne(newSubmission);
    newSubmission._id = result.insertedId;

    // Отправляем в CRM
    try {
      const crmResponse = await fetch("https://uralstroysrm-rusakdeveloper.mia0.amvera.tech/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          message,
          source: "uralstroyderevo.ru",
          createdAt: new Date().toISOString(),
        }),
      });
      console.log(`CRM ответ: ${crmResponse.status}`);
    } catch (crmError) {
      console.error("Ошибка отправки в CRM:", crmError);
      // Не блокируем отправку если CRM недоступен
    }

    console.log(`Новая заявка сохранена в MongoDB: ${name}, ${phone}`);

    return NextResponse.json(
      { 
        message: "Заявка успешно отправлена",
        submission: newSubmission,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Ошибка сохранения:", error);
    return NextResponse.json(
      { message: "Ошибка отправки" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const password = searchParams.get("password");

    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { message: "Доступ запрещён" },
        { status: 401 }
      );
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const submissions = db.collection<Submission>(COLLECTION_NAME);

    // Отмечаем все новые заявки как прочитанные
    await submissions.updateMany(
      { status: "new", viewedAt: null },
      { 
        $set: { 
          viewedAt: new Date().toISOString(), 
          status: "read" 
        } 
      }
    );

    // Получаем все заявки, сортируем по дате (новые первые)
    const items = await submissions.find({}).sort({ createdAt: -1 }).toArray();

    // Преобразуем ObjectId в строку для передачи на клиент
    const formattedItems = items.map((item) => ({
      ...item,
      _id: item._id?.toString(),
    }));

    return NextResponse.json(formattedItems);
  } catch (error) {
    console.error("Ошибка загрузки:", error);
    return NextResponse.json(
      { message: "Ошибка загрузки" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const password = searchParams.get("password");
    const id = searchParams.get("id");

    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { message: "Доступ запрещён" },
        { status: 401 }
      );
    }

    if (!id) {
      return NextResponse.json(
        { message: "ID не указан" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const submissions = db.collection<Submission>(COLLECTION_NAME);

    await submissions.deleteOne({ _id: new ObjectId(id) });

    return NextResponse.json({ message: "Заявка удалена" });
  } catch (error) {
    console.error("Ошибка удаления:", error);
    return NextResponse.json(
      { message: "Ошибка удаления" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const password = searchParams.get("password");
    const id = searchParams.get("id");

    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { message: "Доступ запрещён" },
        { status: 401 }
      );
    }

    if (!id) {
      return NextResponse.json(
        { message: "ID не указан" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const submissions = db.collection<Submission>(COLLECTION_NAME);

    await submissions.updateOne(
      { _id: new ObjectId(id) },
      { 
        $set: { 
          viewedAt: new Date().toISOString(), 
          status: "read" 
        } 
      }
    );

    return NextResponse.json({ message: "Заявка отмечена" });
  } catch (error) {
    console.error("Ошибка обновления:", error);
    return NextResponse.json(
      { message: "Ошибка обновления" },
      { status: 500 }
    );
  }
}
