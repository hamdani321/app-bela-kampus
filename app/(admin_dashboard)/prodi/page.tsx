"use client";
// const prodi = [
//   {
//     id: 1,
//     kode: "TI",
//     nama: "Teknik Informatika",
//     jenjang: "D3",
//     ketua: "Ahmad Fauzi, S.Kom., M.Kom.",
//     jumlahMahasiswa: 245,
//     jumlahKelas: 8,
//     status: "Aktif",
//   },
//   {
//     id: 2,
//     kode: "SI",
//     nama: "Sistem Informasi",
//     jenjang: "S1",
//     ketua: "Rizki Ramadhan, S.Kom., M.Kom.",
//     jumlahMahasiswa: 186,
//     jumlahKelas: 6,
//     status: "Aktif",
//   },
//   {
//     id: 3,
//     kode: "MI",
//     nama: "Manajemen Informatika",
//     jenjang: "D3",
//     ketua: "Dewi Anggraini, S.Kom.",
//     jumlahMahasiswa: 124,
//     jumlahKelas: 4,
//     status: "Aktif",
//   },
//   {
//     id: 4,
//     kode: "AK",
//     nama: "Akuntansi",
//     jenjang: "D3",
//     ketua: "Putri Amelia, S.E., M.Ak.",
//     jumlahMahasiswa: 98,
//     jumlahKelas: 3,
//     status: "Aktif",
//   },
//   {
//     id: 5,
//     kode: "MP",
//     nama: "Manajemen Pemasaran",
//     jenjang: "D3",
//     ketua: "Andi Saputra, S.E.",
//     jumlahMahasiswa: 0,
//     jumlahKelas: 0,
//     status: "Nonaktif",
//   },
// ];

import { Prodi } from "@/src/models/prodi.models";
import { getAllProdi } from "@/src/modules/prodi/services/prodi.service";
import { useCallback, useEffect, useState } from "react";

export default function ProdiPage() {
  const [prodi, setProdi] = useState<Prodi[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const fetchKelas = useCallback(async () => {
    try {
      const result = await getAllProdi();
      console.log(result);
      setProdi(result.data);
    } catch (error) {
      console.log(error);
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
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Master Data</span>
            <span>/</span>
            <span className="font-medium text-blue-600">Program Studi</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
            Data Program Studi
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Kelola informasi program studi, jenjang pendidikan, dan data
            akademik kampus.
          </p>
        </div>

        <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">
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
          Tambah Program Studi
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total Prodi */}
        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 014 16.5v-11zM4 16.5A2.5 2.5 0 016.5 14H20M8 7h8M8 10h5"
                />
              </svg>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              Keseluruhan
            </span>
          </div>

          <p className="mt-5 text-sm text-slate-500">Total Program Studi</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            {prodi.length}
          </h2>
          <p className="mt-2 text-xs text-slate-400">Program studi terdaftar</p>
        </div>

        {/* Prodi Aktif */}
        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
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
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
              Berjalan
            </span>
          </div>

          <p className="mt-5 text-sm text-slate-500">Program Studi Aktif</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            dfd
            {/* {prodi.filter((p) => p.status === "Aktif").length} */}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Sedang menerima mahasiswa
          </p>
        </div>

        {/* Total Mahasiswa */}
        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 21v-2a4 4 0 00-8 0v2m4-10a4 4 0 100-8 4 4 0 000 8zm6 10v-2a4 4 0 00-3-3.87M17 4.13a4 4 0 010 7.75"
                />
              </svg>
            </div>
            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
              Mahasiswa
            </span>
          </div>

          <p className="mt-5 text-sm text-slate-500">Total Mahasiswa</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            ttoal
            {/* {prodi
              .reduce((total, p) => total + p.jumlahMahasiswa, 0)
              .toLocaleString("id-ID")} */}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Dari seluruh program studi
          </p>
        </div>

        {/* Jenjang */}
        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3L2 9l10 6 10-6-10-6zM6 11.5V17l6 4 6-4v-5.5"
                />
              </svg>
            </div>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">
              Akademik
            </span>
          </div>

          <p className="mt-5 text-sm text-slate-500">Jenjang Pendidikan</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-800">
            {new Set(prodi.map((p) => p.jenjang)).size}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Variasi jenjang pendidikan
          </p>
        </div>
      </div>

      {/* Program Studi Overview */}
      {/* <div className="mb-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              Ringkasan Program Studi
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Distribusi mahasiswa berdasarkan program studi.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-400">
            Berdasarkan data saat ini
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">
          {prodi
            .filter((p) => p.status === "Aktif")
            .map((item) => {
              const totalMahasiswa = prodi.reduce(
                (total, p) => total + p.jumlahMahasiswa,
                0
              );
              const persentase = totalMahasiswa
                ? Math.round((item.jumlahMahasiswa / totalMahasiswa) * 100)
                : 0;

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-blue-200 hover:bg-blue-50/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
                        {item.kode}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-800">
                          {item.nama}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Jenjang {item.jenjang}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-blue-600">
                      {persentase}%
                    </span>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all"
                      style={{ width: `${persentase}%` }}
                    />
                  </div>

                  <div className="mt-3 flex justify-between text-xs text-slate-500">
                    <span>{item.jumlahMahasiswa} Mahasiswa</span>
                    <span>{item.jumlahKelas} Kelas</span>
                  </div>
                </div>
              );
            })}
        </div>
      </div> */}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Table Header */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Daftar Program Studi
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Informasi lengkap seluruh program studi yang tersedia.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Search */}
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
                placeholder="Cari program studi..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 sm:w-64"
              />
            </div>

            {/* Filter Jenjang */}
            <select className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50">
              <option value="">Semua Jenjang</option>
              <option value="D3">Diploma 3</option>
              <option value="S1">Sarjana</option>
              <option value="S2">Magister</option>
            </select>

            {/* Filter Status */}
            <select className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50">
              <option value="">Semua Status</option>
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50/80">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">No.</th>
                <th className="px-6 py-4">Program Studi</th>
                <th className="px-6 py-4">Jenjang</th>
                <th className="px-6 py-4">Ketua Program Studi</th>
                <th className="px-6 py-4">Mahasiswa</th>
                <th className="px-6 py-4">Jumlah Kelas</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {prodi.map((item, index) => (
                <tr key={item.id} className="transition hover:bg-slate-50/80">
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {index + 1}
                  </td>

                  {/* Informasi Prodi */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                        {item.kode_prodi}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          {item.nama}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          Kode: {item.kode_prodi}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Jenjang */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        item.jenjang === "D3"
                          ? "bg-violet-50 text-violet-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {item.jenjang}
                    </span>
                  </td>

                  {/* Ketua Prodi */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                        {/* {item.ketua
                          .split(" ")
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join("")} */}
                        HA
                      </div>
                      <span className="text-sm text-slate-600">
                        {/* {item.ketua} */}
                        Andika
                      </span>
                    </div>
                  </td>

                  {/* Mahasiswa */}
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-slate-700">
                      {/* {item.jumlahMahasiswa.toLocaleString("id-ID")} */}
                      jumalh
                    </span>
                    <span className="ml-1 text-xs text-slate-400">orang</span>
                  </td>

                  {/* Kelas */}
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-slate-700">
                      {/* {item.jumlahKelas} */}
                      jumlah kelas
                    </span>
                    <span className="ml-1 text-xs text-slate-400">kelas</span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    status
                    {/* <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        item.status === "Aktif"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.status === "Aktif"
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {item.status}
                    </span> */}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            Menampilkan{" "}
            <span className="font-semibold text-slate-700">{prodi.length}</span>{" "}
            program studi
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
            <button className="rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-600 transition hover:bg-slate-50">
              2
            </button>
            <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50">
              Selanjutnya
            </button>
          </div>
        </div>
      </div>
      {/* </main> */}
    </>
  );
}
