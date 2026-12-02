import { NextRequest, NextResponse } from "next/server";
import { User } from "./src/models/user.models";

type Role = "ADMIN" | "MAHASISWA";

const routes: {
  pattern: RegExp;
  roles: Role[];
}[] = [
  // ADMIN
  {
    pattern: /^\/mahasiswa(?:\/.*)?$/,
    roles: ["ADMIN"],
  },
  {
    pattern: /^\/sekolah(?:\/.*)?$/,
    roles: ["ADMIN"],
  },
  {
    pattern: /^\/kelas(?:\/.*)?$/,
    roles: ["ADMIN"],
  },
  {
    pattern: /^\/prodi(?:\/.*)?$/,
    roles: ["ADMIN"],
  },
  {
    pattern: /^\/registrasi-portal(?:\/.*)?$/,
    roles: ["ADMIN"],
  },
  {
    pattern: /^\/data-portal(?:\/.*)?$/,
    roles: ["ADMIN"],
  },
  {
    pattern: /^\/users(?:\/.*)?$/,
    roles: ["ADMIN"],
  },

  // MAHASISWA
  {
    pattern: /^\/portal(?:\/.*)?$/,
    roles: ["MAHASISWA"],
  },
  {
    pattern: /^\/kegiatan-laporan(?:\/.*)?$/,
    roles: ["MAHASISWA"],
  },

  // Dynamic route registrasi
  {
    pattern: /^\/portal\/registrasi\/[^/]+$/,
    roles: ["ADMIN", "MAHASISWA"],
  },
  {
    pattern: /^\/portal\/registrasi\/[^/]+\/detail$/,
    roles: ["ADMIN", "MAHASISWA"],
  },
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get("access_token")?.value;

  // Halaman root
  if (pathname === "/") {
    if (!accessToken) {
      return NextResponse.next();
    }
  }

  // Ambil konfigurasi route berdasarkan pathname
  // Route paling spesifik harus diprioritaskan
  const protectedRoute = routes
    .sort((a, b) => b.pattern.source.length - a.pattern.source.length)
    .find((route) => route.pattern.test(pathname));

  // Jika bukan halaman yang dilindungi
  if (!protectedRoute && pathname !== "/") {
    return NextResponse.next();
  }

  // Verifikasi autentikasi
  let user: User | null = null;

  if (accessToken) {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}auth/user`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Cookie: `access_token=${accessToken}`,
          },
          credentials: "include",
          cache: "no-store",
        }
      );

      if (response.ok) {
        user = await response.json();
        console.log("User sedang login : ", user);
      }
    } catch (error) {
      console.error("Authentication error:", error);
    }
  }

  // Belum login atau token tidak valid
  if (!user) {
    if (pathname === "/") {
      return NextResponse.next();
    }

    return NextResponse.redirect(new URL("/", request.url));
  }

  // User sudah login, tidak boleh kembali ke halaman login
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Periksa role user
  if (protectedRoute) {
    const hasAccess = user.roles?.some((role: any) =>
      protectedRoute.roles.includes(role.role)
    );

    if (!hasAccess) {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/data-portal/:path*",
    "/mahasiswa/:path*",
    "/sekolah/:path*",
    "/prodi/:path*",
    "/kelas/:path*",
    "/registrasi-portal/:path*",
    "/tahun-ajaran/:path*",
    "/users/:path*",
    "/portal/:path*",
    "/kegiatan-laporan/:path*",
  ],
};

//lama

// import { NextRequest, NextResponse } from "next/server";
// import { User } from "./src/models/user.models";

// const routes = [
//   {
//     path: "/mahasiswa",
//     roles: ["ADMIN"],
//   },
//   {
//     path: "/sekolah",
//     roles: ["ADMIN"],
//   },
//   {
//     path: "/kelas",
//     roles: ["ADMIN"],
//   },
//   {
//     path: "/prodi",
//     roles: ["ADMIN"],
//   },
//   {
//     path: "/registrasi-portal",
//     roles: ["ADMIN"],
//   },
//   {
//     path: "/prodi",
//     roles: ["ADMIN"],
//   },
//   {
//     path: "/data-portal",
//     roles: ["ADMIN"],
//   },
//   {
//     path: "/portal",
//     roles: ["MAHASISWA"],
//   },
//   {
//     path: "/kegiatan-laporan",
//     roles: ["MAHASISWA"],
//   },
//   {
//     path: "/users",
//     roles: ["ADMIN"],
//   },
// ];
// export async function proxy(request: NextRequest) {
//   const { pathname } = request.nextUrl;
//   console.log("Pathname : ", pathname);

//   const accessToken = request.cookies.get("access_token")?.value;

//   // Verifikasi autentikasi
//   let isAuthenticated = false;

//   if (accessToken) {
//     try {
//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_API_URL}auth/user`,
//         {
//           method: "GET",
//           headers: {
//             Accept: "application/json",
//             Cookie: `access_token=${accessToken}`,
//           },
//           cache: "no-store",
//         }
//       );
//       const user: User = await response.json();

//       isAuthenticated = response.ok;
//     } catch (error) {
//       console.error("Authentication error:", error);
//       isAuthenticated = false;
//     }
//   }

//   // Halaman yang hanya boleh diakses oleh user yang belum login
//   if (pathname === "/" && isAuthenticated) {
//     return NextResponse.redirect(new URL("/dashboard", request.url));
//   }

//   // Semua halaman dalam matcher membutuhkan autentikasi,
//   // kecuali halaman root (/).
//   const isProtectedRoute = pathname !== "/";

//   if (isProtectedRoute && !isAuthenticated) {
//     return NextResponse.redirect(new URL("/", request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     "/",
//     "/data-portal/:path*",
//     "/portal/:path*",
//     "/kegiatan-laporan/:path*",
//     "/dashboard/:path*",
//     "/mahasiswa/:path*",
//     "/sekolah/:path*",
//     "/prodi/:path*",
//     "/kelas/:path*",
//     "/registrasi/:path*",
//     "/tahun-ajaran/:path*",
//     "/users/:path*",
//   ],
// };
