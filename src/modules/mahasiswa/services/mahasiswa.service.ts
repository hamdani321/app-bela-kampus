import {
  MahasiswaRequest,
  MahasiswaResponse,
} from "../../../models/mahasiswa.models";

export async function getAllMahasiswa(): Promise<MahasiswaResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}mahasiswa`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("access_token")}`,
    },
    credentials: "include",
  });

  const responseBody: MahasiswaResponse = await response.json();
  return responseBody;
}

export async function createMahasiswa(mahasiswaRequest: MahasiswaRequest) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}mahasiswa`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    credentials: "include",
    body: JSON.stringify(mahasiswaRequest),
  });

  const responseBody = await response.json();

  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}
