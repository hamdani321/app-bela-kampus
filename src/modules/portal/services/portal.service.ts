import { RegistrasiPortalRequest } from "@/src/models/registrasi.models";
import {
  DetailPortalResponse,
  PortalFormRegistrasiDataResponse,
  PortalRegistrasiResponse,
  PortalRequest,
  PortalResponse,
} from "../../../models/portal.models";

export async function getPortal(): Promise<PortalResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}portal`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json,",
    },
    credentials: "include",
  });
  const responseBody = await response.json();
  return responseBody as PortalResponse;
}

export async function createPortal(request: PortalRequest) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}portal`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(request),
  });
  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}

export async function getDetailPortal(
  id: string
): Promise<DetailPortalResponse> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}portal/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      credentials: "include",
    }
  );
  const responseBody: DetailPortalResponse = await response.json();
  return responseBody;
}

export async function getActivePortal(): Promise<PortalRegistrasiResponse> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}portal/active`,
    {
      method: "GET",
      headers: {
        // Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      credentials: "include",
    }
  );
  const responseBody: PortalRegistrasiResponse = await response.json();
  if (!response.ok) {
    throw responseBody;
  }

  return responseBody;
}

export async function getDataFormRegistrasiPortal(
  portal_id: string
): Promise<PortalFormRegistrasiDataResponse> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}portal/data-form/${portal_id}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      credentials: "include",
    }
  );
  const responseBody: PortalFormRegistrasiDataResponse = await response.json();
  return responseBody;
}

export async function registrasiPortal(
  payloadRegistrasi: RegistrasiPortalRequest
) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}portal/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": `application/json`,
        Accept: "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payloadRegistrasi),
    }
  );
  const responseBody = await response.json();
  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}

export async function createReport(formData: FormData) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}portal/registrasi/create-report`,
    {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      credentials: "include",
      body: formData,
    }
  );

  const responseBody = await response.json();
  console.log(responseBody);

  if (!response.ok) {
    throw responseBody;
  }
  return responseBody;
}
