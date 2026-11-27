import { RegistrasiResponse } from "@/src/models/registrasi.models";

export async function getRegistrasi(): Promise<RegistrasiResponse> {
  const response = await fetch(`http://localhost:3001/api/registrasi`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });
  const responseBody = await response.json();
  return responseBody as RegistrasiResponse;
}
