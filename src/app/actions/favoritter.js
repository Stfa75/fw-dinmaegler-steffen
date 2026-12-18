"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const API_URL = "https://dinmaegler.up.railway.app";
const COOKIE_NAME = "dinmaegler_token";

function normalizeFavorites(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (payload && typeof payload === "object" && Array.isArray(payload.favorites)) {
    return payload.favorites;
  }
  return [];
}

async function safeJson(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

export async function getFavoritesAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return [];
  }

  const res = await fetch(`${API_URL}/favorites`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  const data = await safeJson(res);
  return normalizeFavorites(data);
}

export async function toggleFavoriteAction(homeId, erFavorit) {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return { ok: false, status: 401, error: "Ikke logget ind" };
  }

  if (!homeId) {
    return { ok: false, status: 400, error: "Manglende bolig-id" };
  }

  const id = encodeURIComponent(String(homeId));
  const candidates = erFavorit
    ? [
        { method: "DELETE", url: `${API_URL}/favorites/${id}` },
        { method: "DELETE", url: `${API_URL}/favorites/remove/${id}` },
        { method: "DELETE", url: `${API_URL}/users/favorites/${id}` },
      ]
    : [
        { method: "POST", url: `${API_URL}/favorites/${id}` },
        { method: "POST", url: `${API_URL}/favorites/add/${id}` },
        { method: "POST", url: `${API_URL}/users/favorites/${id}` },
      ];

  let lastFailure = { status: 404, error: "Kunne ikke opdatere favorit" };

  for (const req of candidates) {
    const res = await fetch(req.url, {
      method: req.method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (res.status === 404) {
      lastFailure = {
        status: 404,
        error: `404 på ${req.method} ${req.url}`,
      };
      continue;
    }

    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: `Fejl (${res.status}) på ${req.method} ${req.url}`,
      };
    }

    const data = await safeJson(res);
    const updatedFavorites = normalizeFavorites(data);

    revalidatePath("/favoritter");
    revalidatePath("/Boliger");

    return {
      ok: true,
      erFavorit: !erFavorit,
      favorites: updatedFavorites,
    };
  }

  return {
    ok: false,
    status: lastFailure.status,
    error: lastFailure.error,
  };
}