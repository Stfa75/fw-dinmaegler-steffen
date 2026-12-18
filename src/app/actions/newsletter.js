"use server";

import { redirect } from "next/navigation";

export async function subscribeNewsletter(formData) {
  const email = formData.get("email")?.toString().trim();
  if (!email) return;

  // Valgfrit: Send emailen til dit eget API (Din Mægler), hvis den skal gemmes:
  /*
  const res = await fetch("https://dinmaegler.up.railway.app/subscribers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!res.ok) {
    console.error("Kunne ikke gemme email");
    return;
  }
  */

  redirect(`/Tak?email=${encodeURIComponent(email)}`);
}