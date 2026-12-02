import { RegistrasiResponse } from "@/src/models/registrasi.models";

export async function getRegistrasi(): Promise<RegistrasiResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}registrasi`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });
  const responseBody = await response.json();
  return responseBody as RegistrasiResponse;
}

export async function findRegistrasi(id: string | undefined) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}registrasi/${id}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      credentials: "include",
    }
  );
  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}
