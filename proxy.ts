import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get("access_token")?.value;

  // Verifikasi autentikasi
  let isAuthenticated = false;

  if (accessToken) {
    try {
      const response = await fetch(`http://localhost:3001/api/auth/user`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          Cookie: `access_token=${accessToken}`,
        },
        cache: "no-store",
      });

      isAuthenticated = response.ok;
    } catch (error) {
      console.error("Authentication error:", error);
      isAuthenticated = false;
    }
  }

  // Halaman yang hanya boleh diakses oleh user yang belum login
  if (pathname === "/" && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Semua halaman dalam matcher membutuhkan autentikasi,
  // kecuali halaman root (/).
  const isProtectedRoute = pathname !== "/";

  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/data-portal/:path*",
    "/dashboard/:path*",
    "/mahasiswa/:path*",
    "/sekolah/:path*",
    "/prodi/:path*",
    "/kelas/:path*",
    "/registrasi/:path*",
    "/tahun-ajaran/:path*",
    "/users/:path*",
  ],
};
