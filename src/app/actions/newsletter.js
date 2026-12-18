"use server";

import { redirect } from "next/navigation";

const API_BASE_URL =
  process.env.DIN_MAEGLER_API_URL || "https://dinmaegler.up.railway.app";

export async function subscribeNewsletter(formData) {
  const email = formData.get("email")?.toString().trim();
  if (!email) return;

  try {
    const res = await fetch(`${API_BASE_URL}/subscribers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (!res.ok) {
      console.error("Kunne ikke gemme email:", res.status);
    }
  } catch (err) {
    console.error("Fejl ved kald til nyhedsbrev-endpoint:", err);
  }

  redirect(`/Tak?email=${encodeURIComponent(email)}`);
}