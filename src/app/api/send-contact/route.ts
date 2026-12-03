import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type Submission = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
  viewedAt: string | null;
  status: string;
};

const submissionsFile = path.join(process.cwd(), "data", "submissions.json");

function getSubmissions(): Submission[] {
  try {
    const dir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(submissionsFile)) {
      fs.writeFileSync(submissionsFile, JSON.stringify([], null, 2));
    }
    const data = fs.readFileSync(submissionsFile, "utf-8");
    return JSON.parse(data) as Submission[];
  } catch {
    return [];
  }
}

function saveSubmissions(submissions: Submission[]) {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(submissionsFile, JSON.stringify(submissions, null, 2));
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body;

    // Сохраняем в админку
    const submissions = getSubmissions();
    const newSubmission = {
      id: Date.now().toString(),
      name,
      phone,
      email,
      message,
      createdAt: new Date().toISOString(),
      viewedAt: null,
      status: "new",
    };
    submissions.unshift(newSubmission);
    saveSubmissions(submissions);

    console.log(`Новая заявка сохранена в админку: ${name}, ${phone}`);

    return NextResponse.json(
      { message: "Заявка успешно отправлена" },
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
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");

  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { message: "Доступ запрещён" },
      { status: 401 }
    );
  }

  const submissions = getSubmissions();

  // Отмечаем все просмотренные заявки
  if (password === process.env.ADMIN_PASSWORD) {
    const updated = submissions.map((s: Submission) => {
      if (s.status === "new" && s.viewedAt === null) {
        return { ...s, viewedAt: new Date().toISOString(), status: "read" };
      }
      return s;
    });
    if (updated.some((s: Submission, i: number) => s !== submissions[i])) {
      saveSubmissions(updated);
    }
  }

  return NextResponse.json(submissions);
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  const id = searchParams.get("id");

  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { message: "Доступ запрещён" },
      { status: 401 }
    );
  }

  const submissions = getSubmissions();
  const filtered = submissions.filter((s: Submission) => s.id !== id);
  saveSubmissions(filtered);

  return NextResponse.json({ message: "Заявка удалена" });
}

export async function PUT(request: Request) {
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password");
  const id = searchParams.get("id");

  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { message: "Доступ запрещён" },
      { status: 401 }
    );
  }

  const submissions = getSubmissions();
  const updated = submissions.map((s: Submission) => {
    if (s.id === id) {
      return { ...s, viewedAt: new Date().toISOString(), status: "read" };
    }
    return s;
  });
  saveSubmissions(updated);

  return NextResponse.json({ message: "Заявка отмечена" });
}
