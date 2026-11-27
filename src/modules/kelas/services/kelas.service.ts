import { KelasResponse } from "@/src/models/kelas.models";

export async function getAllKelas(): Promise<KelasResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}kelas`, {
    method: "GET",
    headers: {
      Accept: `application/json`,
    },
    credentials: "include",
  });
  const responseBody = await response.json();
  console.log(responseBody);

  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}
