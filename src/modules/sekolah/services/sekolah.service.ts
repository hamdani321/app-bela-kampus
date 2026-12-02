import {
  SekolahRequest,
  SekolahResponse,
} from "../../../models/sekolah.models";

export async function getSekolah(): Promise<SekolahResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}sekolah`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const responseBody: SekolahResponse = await response.json();
  return responseBody;
}

export async function createSekolah(sekolahPayload: SekolahRequest) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}sekolah`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(sekolahPayload),
    credentials: "include",
  });
  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}
