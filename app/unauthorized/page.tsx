import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-slate-800">403</h1>

        <h2 className="mt-4 text-xl font-semibold text-slate-800">
          Akses Ditolak
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Maaf, kamu tidak memiliki izin untuk mengakses halaman ini.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
