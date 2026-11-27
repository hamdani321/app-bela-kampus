"use client";
// const kelas = [
//   {
//     id: 1,
//     nama: "TI 1A",
//     programStudi: "Teknik Informatika",
//     angkatan: "2026",
//     waliKelas: "Ahmad Fauzi, S.Kom.",
//     jumlahMahasiswa: 32,
//     status: "Aktif",
//   },
//   {
//     id: 2,
//     nama: "TI 1B",
//     programStudi: "Teknik Informatika",
//     angkatan: "2026",
//     waliKelas: "Rizki Ramadhan, M.Kom.",
//     jumlahMahasiswa: 30,
//     status: "Aktif",
//   },
//   {
//     id: 3,
//     nama: "SI 1A",
//     programStudi: "Sistem Informasi",
//     angkatan: "2026",
//     waliKelas: "Dewi Anggraini, S.Kom.",
//     jumlahMahasiswa: 28,
//     status: "Aktif",
//   },
//   {
//     id: 4,
//     nama: "TI 2A",
//     programStudi: "Teknik Informatika",
//     angkatan: "2025",
//     waliKelas: "Andi Saputra, M.Kom.",
//     jumlahMahasiswa: 35,
//     status: "Aktif",
//   },
//   {
//     id: 5,
//     nama: "SI 2A",
//     programStudi: "Sistem Informasi",
//     angkatan: "2025",
//     waliKelas: "Putri Amelia, S.Kom.",
//     jumlahMahasiswa: 0,
//     status: "Nonaktif",
//   },
// ];

import { Kelas } from "@/src/models/kelas.models";
import { getAllKelas } from "@/src/modules/kelas/services/kelas.service";
import { useCallback, useEffect, useState } from "react";

export default function KelasPage() {
  const [kelas, setKelas] = useState<Kelas[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const fetchKelas = useCallback(async () => {
    try {
      const response = await getAllKelas();

      setKelas(response.data);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchKelas();
  }, []);

  return (
    <>
      {/* <main className="mx-auto max-w-[1600px] p-4 sm:p-6 xl:p-9"> */}
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Master Data</span>
            <span>/</span>
            <span className="font-medium text-blue-600">Kelas</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
            Data Kelas
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Kelola informasi kelas, program studi, dan jumlah mahasiswa.
          </p>
        </div>

        {/* <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Tambah Kelas
        </button> */}
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.8"
                  stroke="currentColor"
                  fill="none"
                  d="M17 20h5v-2a4 4 0 00-5-3.87M17 20H7m10 0v-2c0-.7-.12-1.37-.34-2M7 20H2v-2a4 4 0 015-3.87M7 20v-2c0-.7.12-1.37.34-2m0 0a5 5 0 019.32 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 2a3 3 0 11-6 0 3 3 0 016 0zM9 9a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
              Keseluruhan
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-500">Total Kelas</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            {kelas.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
              Berjalan
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-500">Kelas Aktif</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            aktif
            {/* {kelas.filter((k) => k.status === "Aktif").length} */}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 14a4 4 0 100-8 4 4 0 000 8zm-7 6a7 7 0 0114 0"
                />
              </svg>
            </div>
            <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-600">
              Mahasiswa
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-500">Total Mahasiswa</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            toal
            {/* {kelas.reduce((total, k) => total + k.jumlahMahasiswa, 0)} */}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-600">
              Arsip
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-500">Kelas Nonaktif</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            nonatkf
            {/* {kelas.filter((k) => k.status === "Nonaktif").length} */}
          </h2>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-800">Daftar Kelas</h2>
            <p className="mt-1 text-sm text-slate-500">
              Daftar seluruh kelas yang terdaftar dalam sistem.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" strokeWidth="2" />
                <path strokeWidth="2" strokeLinecap="round" d="m16 16 4 4" />
              </svg>
              <input
                type="text"
                placeholder="Cari nama kelas..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 sm:w-64"
              />
            </div>

            <select className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50">
              <option value="">Semua Status</option>
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50/80">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">No.</th>
                <th className="px-6 py-4">Informasi Kelas</th>
                <th className="px-6 py-4">Program Studi</th>
                <th className="px-6 py-4">Angkatan</th>
                {/* <th className="px-6 py-4">Wali Kelas</th> */}
                {/* <th className="px-6 py-4">Mahasiswa</th> */}
                {/* <th className="px-6 py-4">Status</th> */}
                {/* <th className="px-6 py-4 text-center">Aksi</th> */}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {kelas.map((item, index) => (
                <tr key={item.id} className="transition hover:bg-slate-50/80">
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {index + 1}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">
                        {item.nama.substring(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {item.nama}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {/* ID: CLS-{String(item.id).padStart(4, "0")} */}
                          {item.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {item.prodi?.nama}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                      dfd
                    </span>
                  </td>

                  {/* <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        title="Detail"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"
                          />
                          <circle cx="12" cy="12" r="3" strokeWidth="1.8" />
                        </svg>
                      </button>
                      <button
                        title="Edit"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-50 hover:text-amber-600"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m15 5 4 4M4 20l4-.8L19 8a2.8 2.8 0 00-4-4L4 15v5z"
                          />
                        </svg>
                      </button>
                      <button
                        title="Hapus"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 7h16M10 11v6m4-6v6M5 7l1 13h12l1-13M9 7V4h6v3"
                          />
                        </svg>
                      </button>
                    </div>
                  </td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {/* <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            Menampilkan{" "}
            <span className="font-semibold text-slate-700">{kelas.length}</span>{" "}
            data kelas
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400 disabled:cursor-not-allowed"
            >
              Sebelumnya
            </button>
            <button className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white">
              1
            </button>
            <button className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-600 hover:bg-slate-50">
              2
            </button>
            <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
              Selanjutnya
            </button>
          </div>
        </div> */}
      </div>
      {/* </main> */}
    </>
  );
}
