import { FindUserResponse, UserResponse } from "@/src/models/user.models";

export async function getUsers(): Promise<UserResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}users`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    credentials: "include",
  });
  const responseBody: UserResponse = await response.json();
  return responseBody;
}

export async function findUser(id: string): Promise<FindUserResponse> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}users/${id}`,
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
