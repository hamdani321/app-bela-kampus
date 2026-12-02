import {
  TahunAjaranRequest,
  TahunAjaranResponse,
} from "@/src/models/tahun_ajaran.models";

export async function getTahunAjaran(): Promise<TahunAjaranResponse> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}tahun-ajaran`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    }
  );
  const responseBody: TahunAjaranResponse = await response.json();
  return responseBody;
}

export async function createTahunAjaran(tahunAjaran: TahunAjaranRequest) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}tahun-ajaran`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(tahunAjaran),
    }
  );
  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}
