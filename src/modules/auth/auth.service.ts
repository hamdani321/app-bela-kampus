import { LoginRequest, LoginResponse } from "./auth.request";

export async function login(
  loginRequest: LoginRequest
): Promise<LoginResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}auth`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(loginRequest),
  });
  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody as LoginResponse;
}

export async function currentUser() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}auth/user`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        credentials: "include",
      }
    );

    if (!response.ok) {
      if (response.status === 401) {
        return null;
      }

      throw new Error("Gagal mengambil data user");
    }

    return await response.json();
  } catch (error) {
    console.error("Current user error:", error);
    throw error;
  }
}
