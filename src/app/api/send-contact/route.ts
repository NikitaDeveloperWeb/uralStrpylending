import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

const submissionsFile = path.join(process.cwd(), "data", "submissions.json");

function getSubmissions() {
  try {
    const dir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(submissionsFile)) {
      fs.writeFileSync(submissionsFile, JSON.stringify([], null, 2));
    }
    const data = fs.readFileSync(submissionsFile, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function saveSubmissions(submissions) {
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

    // Сохраняем локально
    const submissions = getSubmissions();
    const newSubmission = {
      id: Date.now().toString(),
      name,
      phone,
      email,
      message,
      createdAt: new Date().toISOString(),
      status: "new",
    };
    submissions.unshift(newSubmission);
    saveSubmissions(submissions);

    // Отправляем на email
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || "smtp.gmail.com",
      port: parseInt(process.env.EMAIL_PORT || "465"),
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_FROM || "УралСтройДерево <uralstroyderevo@gmail.com>",
      to: process.env.EMAIL_TO || "uralstroyderevo@gmail.com",
      cc: process.env.EMAIL_TO_CC || "",
      subject: `Новая заявка от ${name}`,
      text: `\nИмя: ${name}\nТелефон: ${phone}\nEmail: ${email}\nСообщение: ${message}\nДата: ${new Date().toLocaleString('ru-RU')}\n`,
      html: `\n        <h2>Новая заявка с сайта</h2>\n        <p><strong>Имя:</strong> ${name}</p>\n        <p><strong>Телефон:</strong> ${phone}</p>\n        <p><strong>Email:</strong> ${email || "Не указан"}</p>\n        <p><strong>Сообщение:</strong><br/>${message || "Не указано"}</p>\n        <p><strong>Дата:</strong> ${new Date().toLocaleString('ru-RU')}</p>\n      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Заявка сохранена и отправлена на: ${process.env.EMAIL_TO}, CC: ${process.env.EMAIL_TO_CC || "не указано"}`);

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
  const filtered = submissions.filter((s) => s.id !== id);
  saveSubmissions(filtered);

  return NextResponse.json({ message: "Заявка удалена" });
}
