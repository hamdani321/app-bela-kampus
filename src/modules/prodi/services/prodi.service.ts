import { ProdiResponse } from "@/src/models/prodi.models";

export async function getAllProdi(): Promise<ProdiResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}prodi`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    credentials: "include",
  });
  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}
