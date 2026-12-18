"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const API_URL = "https://dinmaegler.up.railway.app";
const COOKIE_NAME = "dinmaegler_token";

function extractFavoriteIds(payload) {
  const list = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.favorites)
      ? payload.favorites
      : Array.isArray(payload?.data)
        ? payload.data
        : [];

  return list
    .map((item) => {
      if (typeof item === "string" || typeof item === "number") return String(item);
      return String(item?.id ?? item?.homeId ?? item?.home?.id ?? "");
    })
    .filter(Boolean);
}

async function safeJson(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

async function getAuthToken() {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value ?? null;
}

export async function getFavoritesAction() {
  const token = await getAuthToken();
  if (!token) return [];

  const res = await fetch(`${API_URL}/favorites`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) return [];

  const data = await safeJson(res);
  return extractFavoriteIds(data);
}

export async function toggleFavoriteAction(homeId, erFavorit) {
  const token = await getAuthToken();
  if (!token) {
    return { ok: false, status: 401, error: "Ikke logget ind" };
  }

  if (!homeId) {
    return { ok: false, status: 400, error: "Manglende bolig-id" };
  }

  const id = encodeURIComponent(String(homeId));
  const method = erFavorit ? "DELETE" : "POST";
  const url = `${API_URL}/favorites/${id}`;

  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  const data = await safeJson(res);

  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      error: data?.message ?? `Fejl (${res.status}) på ${method} ${url}`,
    };
  }

  revalidatePath("/favoritter");
  revalidatePath("/Boliger");

  return {
    ok: true,
    erFavorit: !erFavorit,
    favoriteIds: extractFavoriteIds(data),
  };
}