import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const company = String(body.company ?? "").trim();
    const category = String(body.category ?? "").trim();
    const message = String(body.message ?? "").trim();
    const privacy = String(body.privacy ?? "").trim();
    const website = String(body.website ?? "").trim();

    // 自動投稿対策用の入力欄
    if (website) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !category || !message || privacy !== "同意する") {
      return NextResponse.json(
        { error: "必須項目を入力してください。" },
        { status: 400 }
      );
    }

    if (name.length > 100 || email.length > 254 || company.length > 150 || message.length > 5000) {
      return NextResponse.json(
        { error: "入力内容が長すぎます。" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "メールアドレスを確認してください。" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !toEmail || !fromEmail) {
      return NextResponse.json(
        { error: "現在、問い合わせ受付の準備中です。恐れ入りますが、時間をおいて再度お試しください。" },
        { status: 503 }
      );
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `【FORM STUDIO】お問い合わせ：${category}`,
        text: [
          "FORM STUDIOにお問い合わせがありました。",
          "",
          `お名前：${name}`,
          `メールアドレス：${email}`,
          `会社名・店舗名：${company || "未入力"}`,
          `お問い合わせ内容：${category}`,
          "",
          "ご相談内容：",
          message,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        { error: "メール送信に失敗しました。時間をおいて再度お試しください。" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "送信に失敗しました。入力内容をご確認ください。" },
      { status: 500 }
    );
  }
}
