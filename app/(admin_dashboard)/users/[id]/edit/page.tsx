"use client";
import { User } from "@/src/models/user.models";
import { findUser } from "@/src/modules/users/services/users.service";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export default function EditUsersPage() {
  const [user, setUser] = useState<User>();
  const { id } = useParams();
  const [errors, setErrors] = useState<{ message: string } | null>(null);
  const fetchUser = useCallback(async () => {
    try {
      const result = await findUser(id!.toString());

      setUser(result.data);
    } catch (error: any) {
      setErrors(error);
    }
  }, []);
  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <>
      {errors != null ? (
        <>
          <div className="flex min-h-[65vh] items-center justify-center">
            <div className="w-full max-w-lg text-center">
              {/* Illustration */}
              <div className="relative mx-auto mb-8 flex h-52 w-52 items-center justify-center">
                {/* Background */}
                <div className="absolute inset-0 rounded-full bg-blue-50"></div>
                <div className="absolute inset-5 rounded-full border border-blue-100"></div>
                <div className="absolute inset-10 rounded-full bg-white shadow-sm"></div>

                {/* Decorative elements */}
                <div className="absolute left-5 top-8 h-3 w-3 rounded-full bg-blue-300"></div>
                <div className="absolute right-8 top-12 h-2 w-2 rounded-full bg-indigo-300"></div>
                <div className="absolute bottom-8 left-10 h-2 w-2 rounded-full bg-sky-300"></div>

                {/* Main Icon */}
                <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-xl shadow-blue-500/25 rotate-[-8deg]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7h8M8 11h5M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 16l4 4m0-4l-4 4"
                    />
                  </svg>
                </div>

                {/* Floating badge */}
                <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-100 bg-white shadow-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-amber-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3m0 4h.01M10.29 3.86L1.82 18.5A2 2 0 003.54 21h16.92a2 2 0 001.72-2.5L13.71 3.86a2 2 0 00-3.42 0z"
                    />
                  </svg>
                </div>
              </div>

              {/* Text */}
              <div className="space-y-3">
                <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-600">
                  <span className="mr-2 h-2 w-2 rounded-full bg-blue-500"></span>
                  DATA KOSONG
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-gray-800 sm:text-3xl">
                  Data tidak ditemukan
                </h1>

                <p className="mx-auto max-w-md text-sm leading-6 text-gray-500 sm:text-base">
                  Sepertinya belum ada data yang tersedia saat ini. Silakan
                  periksa kembali atau tambahkan data baru untuk mulai mengelola
                  informasi.
                </p>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 hover:shadow-md sm:w-auto"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  Kembali
                </button>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 hover:shadow-blue-600/30 sm:w-auto"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 4v5h5M20 20v-5h-5M5.5 9A7.5 7.5 0 0118.5 5.5L20 7M4 17l1.5 1.5A7.5 7.5 0 0018.5 15"
                    />
                  </svg>
                  Muat Ulang
                </button>
              </div>

              {/* Footer hint */}
              <div className="mt-10 border-t border-gray-100 pt-5">
                <p className="text-xs text-gray-400">
                  Jika menurutmu ini merupakan kesalahan, silakan hubungi
                  administrator sistem.
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="mx-auto">
            {/* Header */}
            <div className="mb-6">
              <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                <span>Users</span>
                <span>/</span>
                <span className="text-gray-700">Edit User</span>
              </div>

              <h1 className="text-2xl font-bold text-gray-800">Edit User</h1>

              <p className="mt-1 text-sm text-gray-500">
                Perbarui informasi akun dan hak akses pengguna.
              </p>
            </div>

            {/* Form Card */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              {/* Card Header */}
              <div className="border-b border-gray-100 px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"
                      />
                      <circle cx="10" cy="7" r="4" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M20 8v6m3-3h-6"
                      />
                    </svg>
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      Informasi Pengguna
                    </h2>
                    <p className="text-sm text-gray-500">
                      Lengkapi data pengguna di bawah ini.
                    </p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form className="space-y-6 p-6">
                {/* Nama */}
                <div>
                  <label
                    htmlFor="nama"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Nama Lengkap
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <input
                    id="nama"
                    value={user?.name}
                    type="text"
                    onChange={(event) => {}}
                    placeholder="Masukkan nama lengkap"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Email
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <input
                    id="email"
                    type="email"
                    value={user?.email}
                    placeholder="contoh@email.com"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Password Baru
                  </label>

                  <input
                    type="password"
                    placeholder="Masukkan password baru"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />

                  <p className="mt-2 text-xs text-gray-500">
                    Kosongkan jika tidak ingin mengubah password.
                  </p>
                </div>

                {/* Konfirmasi Password */}
                <div>
                  <label
                    htmlFor="password_confirmation"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Konfirmasi Password
                  </label>

                  <input
                    id="password_confirmation"
                    type="password"
                    name="password_confirmation"
                    placeholder="Ulangi password baru"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                {/* Role */}
                {/* Role */}
                <div>
                  <label className="mb-3 block text-sm font-medium text-gray-700">
                    Role Pengguna
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {/* Admin */}
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/50">
                      <input
                        type="checkbox"
                        name="role"
                        checked={
                          user?.roles?.some((item) => item.role == "ADMIN") ??
                          false
                        }
                        onChange={() => {}}
                        value="ADMIN"
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          Admin
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Memiliki akses untuk mengelola sistem.
                        </p>
                      </div>
                    </label>

                    {/* Mahasiswa */}
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50/50">
                      <input
                        type="checkbox"
                        name="role"
                        value="MAHASISWA"
                        checked={
                          user?.roles?.some(
                            (item) => item.role == "MAHASISWA"
                          ) ?? false
                        }
                        onChange={() => {}}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          Mahasiswa
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Memiliki akses sebagai pengguna mahasiswa.
                        </p>
                      </div>
                    </label>
                  </div>

                  <p className="mt-2 text-xs text-gray-500">
                    Pilih role yang akan diberikan kepada pengguna.
                  </p>
                </div>
                {/* <div>
              <label
                htmlFor="role"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Role Pengguna
                <span className="ml-1 text-red-500">*</span>
              </label>

              <select
                id="role"
                name="role"
                defaultValue=""
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="" disabled>
                  Pilih role pengguna
                </option>
                <option value="admin">Admin</option>
                <option value="mahasiswa">Mahasiswa</option>
              </select>

              <p className="mt-2 text-xs text-gray-500">
                Role menentukan hak akses pengguna terhadap aplikasi.
              </p>
            </div> */}

                {/* Footer Buttons */}
                <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:ring-4 focus:ring-blue-500/20"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
      {/* <main className="mx-auto max-w-[1600px] p-4 sm:p-6 xl:p-9"> */}
      {/* <div className="mx-auto max-w-3xl"> */}
      {/* </main> */}
    </>
  );
}
