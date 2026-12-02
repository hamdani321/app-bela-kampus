"use client";
import { Registrasi } from "@/src/models/registrasi.models";
import { findRegistrasi } from "@/src/modules/registrasi/services/registrasi.service";
import { formatDate } from "@/src/modules/utilities/date-formatter";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function DetailRegistrasiPage() {
  const { registrasiId } = useParams();
  const [registrasi, setRegistrasi] = useState<Registrasi>();
  const fetchDataRegistrasi = useCallback(async () => {
    try {
      const result = await findRegistrasi(registrasiId as string);
      setRegistrasi(result.data);
    } catch (error: any) {}
  }, []);

  useEffect(() => {
    fetchDataRegistrasi();
  }, []);
  return (
    <>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Registrasi</span>
            <span>/</span>
            <span className="font-medium text-indigo-600">
              Detail Registrasi
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Detail Registrasi Bela Kampus
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Informasi lengkap pendaftaran dan laporan kegiatan mahasiswa.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50">
            Kembali
          </button>
          <button className="rounded-xl bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">
            Tolak Registrasi
          </button>
          <button className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700">
            Setujui Registrasi
          </button>
        </div>
      </div>

      {/* Status Card */}
      <section className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Status Registrasi
            </p>
            <span className="rounded-lg bg-amber-50 p-2 text-amber-600">
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-amber-500" />
            <h3 className="text-xl font-bold text-slate-800">
              Menunggu Verifikasi
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Registrasi belum diverifikasi admin.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Jenis Registrasi
            </p>
            <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a3 3 0 00-5.196-2.05M17 20H7m10 0v-2c0-.656-.126-1.283-.357-1.857M7 20H2v-2a3 3 0 015.196-2.05M7 20v-2c0-.656.126-1.283.357-1.857m0 0a5.002 5.002 0 019.286 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </span>
          </div>
          <h3 className="mt-3 text-xl font-bold text-slate-800">Kelompok</h3>
          <p className="mt-1 text-xs text-slate-400">
            Registrasi dilakukan secara berkelompok.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Jumlah Anggota</p>
            <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <svg
                className="size-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m16-10a4 4 0 100-8m4 18v-2a4 4 0 00-3-3.87M9 11a4 4 0 100-8 4 4 0 000 8z"
                />
              </svg>
            </span>
          </div>
          <h3 className="mt-3 text-xl font-bold text-slate-800">
            {registrasi?.registrasi_anggota?.length} Mahasiswa
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Termasuk ketua kelompok.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="mt-3 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Left Content */}
        <div className="space-y-6 xl:col-span-2">
          {/* Informasi Registrasi */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-5">
              <h2 className="font-bold text-slate-800">Informasi Registrasi</h2>
              <p className="mt-1 text-sm text-slate-500">
                Informasi dasar pendaftaran Bela Kampus.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  ID Registrasi
                </p>
                <p className="mt-2 font-semibold text-slate-800">
                  {/* REG-2026-000123 */}
                  {registrasi?.id}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Tanggal Registrasi
                </p>
                <p className="mt-2 font-semibold text-slate-800">
                  {/* 01 Desember 2026 */}
                  {formatDate(registrasi?.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Portal
                </p>
                <p className="mt-2 font-semibold text-slate-800">
                  {/* Bela Kampus 2026 */}
                  {registrasi?.portal?.tahun_ajaran?.nama}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Tahun Ajaran
                </p>
                <p className="mt-2 font-semibold text-slate-800">
                  2026/2027 - Ganjil
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Sekolah Tujuan
                </p>
                <div className="mt-2 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                  <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                    <svg
                      className="size-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-7-9.5V17l7 4 7-4V9.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">
                      SMK Negeri 1 Bangkinang
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Bangkinang Kota, Kabupaten Kampar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Anggota Kelompok */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="font-bold text-slate-800">Anggota Kelompok</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Daftar mahasiswa yang terdaftar.
                </p>
              </div>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                4 Anggota
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {
                // [
                //   {
                //     name: "Ahmad Fauzan",
                //     nim: "202401001",
                //     prodi: "Teknik Informatika",
                //     ketua: true,
                //   },
                //   {
                //     name: "Muhammad Rizky",
                //     nim: "202401002",
                //     prodi: "Sistem Informasi",
                //     ketua: false,
                //   },
                //   {
                //     name: "Siti Nurhaliza",
                //     nim: "202401003",
                //     prodi: "Teknik Informatika",
                //     ketua: false,
                //   },
                //   {
                //     name: "Andi Saputra",
                //     nim: "202401004",
                //     prodi: "Teknik Informatika",
                //     ketua: false,
                //   },
                // ]

                registrasi?.registrasi_anggota?.map((item, index) => (
                  <div
                    key={item.mahasiswa?.nim}
                    className="flex items-center gap-4 px-6 py-4 transition hover:bg-slate-50"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-600">
                      {item.mahasiswa?.nama.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-slate-800">
                          {item.mahasiswa?.nama}
                        </p>
                        {/* {item.ketua && (
                        <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-600">
                          KETUA
                        </span>
                      )} */}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.mahasiswa?.nim} · {item.mahasiswa?.prodi?.nama}
                      </p>
                    </div>
                    <span className="hidden rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-600 sm:inline-flex">
                      Terdaftar
                    </span>
                  </div>
                ))
              }
            </div>
          </section>

          {/* Laporan Kegiatan */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-5">
              <h2 className="font-bold text-slate-800">Laporan Kegiatan</h2>
              <p className="mt-1 text-sm text-slate-500">
                Informasi hasil kunjungan mahasiswa ke sekolah.
              </p>
            </div>

            <div className="space-y-6 p-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Nama PIC Sekolah
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    Bapak Ahmad S.Pd.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Nomor HP PIC
                  </p>
                  <p className="mt-2 font-semibold text-slate-800">
                    0812-3456-7890
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Deskripsi Kegiatan
                </p>
                <div className="mt-3 rounded-xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                  Kegiatan Bela Kampus dilaksanakan dengan mengunjungi SMK
                  Negeri 1 Bangkinang. Kami memperkenalkan profil Politeknik
                  Kampar, program studi, fasilitas kampus, serta peluang karier
                  kepada siswa kelas XII. Kegiatan berlangsung dengan baik dan
                  mendapatkan respons positif dari pihak sekolah.
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">
                      Dokumentasi Foto
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Foto kegiatan yang diunggah mahasiswa.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    3 Foto
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600",
                    "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600",
                    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600",
                  ].map((photo, index) => (
                    <div
                      key={photo}
                      className="group relative overflow-hidden rounded-xl bg-slate-100"
                    >
                      <img
                        src={photo}
                        alt={`Dokumentasi kegiatan ${index + 1}`}
                        className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                        <p className="text-xs font-medium text-white">
                          Foto {index + 1}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  Video Dokumentasi
                </h3>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/50"
                >
                  <div className="rounded-xl bg-rose-50 p-3 text-rose-600">
                    <svg
                      className="size-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      Video Dokumentasi Bela Kampus
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Lihat video dokumentasi kegiatan
                    </p>
                  </div>
                  <svg
                    className="size-5 shrink-0 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 17L17 7M7 7h10v10"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Ketua Kelompok */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="font-bold text-slate-800">Ketua Kelompok</h2>
            </div>
            <div className="p-5">
              <div className="flex flex-col items-center text-center">
                <div className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-3xl font-bold text-white shadow-lg shadow-indigo-100">
                  A
                </div>
                <h3 className="mt-4 font-bold text-slate-800">
                  {/* Ahmad Fauzan */}
                  {registrasi?.mahasiswa?.nama}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {/* 202401001 */}
                  {registrasi?.nim_mahasiswa}
                </p>
                <span className="mt-3 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                  Ketua Kelompok
                </span>
              </div>
              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Program Studi</span>
                  <span className="text-right font-medium text-slate-700">
                    {/* TI */}
                    {registrasi?.mahasiswa?.prodi?.nama}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Jenis Kelamin</span>
                  <span className="font-medium text-slate-700">
                    {registrasi?.mahasiswa?.jenis_kelamin}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Informasi Sekolah */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <svg
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 21h16M4 18h16M6 18V7l6-4 6 4v11M10 11h4m-4 3h4"
                  />
                </svg>
              </div>
              <div>
                <h2 className="font-bold text-slate-800">Sekolah Tujuan</h2>
                <p className="text-xs text-slate-500">Lokasi kunjungan</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              <div>
                <p className="text-xs text-slate-400">Nama Sekolah</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {/* SMK Negeri 1 Bangkinang */}
                  {registrasi?.sekolah?.nama}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Alamat</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {/* Bangkinang Kota, Kabupaten Kampar, Riau */}
                  {registrasi?.sekolah?.alamat}
                </p>
              </div>
            </div>
          </section>

          {/* Catatan Admin */}
          <section className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5">
            <div className="flex items-center gap-2">
              <svg
                className="size-5 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 5h2m-1-3v6m-7 4h14M5 6h14a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"
                />
              </svg>
              <h2 className="font-bold text-slate-800">Catatan Verifikasi</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Pastikan data anggota, informasi PIC, dokumentasi foto, dan video
              telah sesuai sebelum menyetujui registrasi.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
