"use client";

import { createReport } from "@/src/modules/portal/services/portal.service";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";

export default function ReportKegiatanPage() {
  const { registrasiId } = useParams();
  const [loading, setLoading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    nama_pic: "",
    nomor_hp_pic: "",
    link_video: "",
    deskripsi: "",
  });

  const [photos, setPhotos] = useState<File[]>([]);

  const [previews, setPreviews] = useState<string[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    console.log(name);

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    const validFiles = files.filter((file) =>
      ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(file.type)
    );

    const newPhotos = [...photos, ...validFiles];

    // Maksimal 10 foto
    const limitedPhotos = newPhotos.slice(0, 10);

    setPhotos(limitedPhotos);

    // Buat preview
    setPreviews((prev) => {
      const newPreviews = validFiles
        .slice(0, 10 - photos.length)
        .map((file) => URL.createObjectURL(file));

      return [...prev, ...newPreviews].slice(0, 10);
    });

    // Reset input agar file yang sama bisa dipilih kembali
    e.target.value = "";
  };

  const removePhoto = (index: number) => {
    URL.revokeObjectURL(previews[index]);
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();

    formData.append("registrasi_id", registrasiId as string);
    formData.append("nama_pic", form.nama_pic);
    formData.append("nomor_hp_pic", form.nomor_hp_pic);
    formData.append("link_video", form.link_video);
    formData.append("deskripsi", form.deskripsi);
    photos.forEach((photo) => {
      formData.append("foto[]", photo);
    });

    try {
      const result = await createReport(formData);
      console.log(result);
    } catch (error: any) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mx-auto space-y-7">
        {/* <div className="mx-auto max-w-4xl space-y-7"> */}
        {/* Header */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50">
              <span className="size-2 rounded-full bg-emerald-400" />
              BELA KAMPUS
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Laporan Kegiatan
            </h1>

            <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
              Bagikan pengalaman dan dokumentasikan kegiatan promosi Bela Kampus
              yang telah kamu laksanakan. Pastikan informasi dan foto kegiatan
              sudah lengkap.
            </p>
          </div>

          <div className="absolute -right-10 -top-16 size-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-24 right-32 size-64 rounded-full bg-white/5" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informasi PIC */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                  />
                </svg>
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Informasi Penanggung Jawab
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Masukkan identitas PIC kegiatan.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Nama PIC <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="nama_pic"
                  value={form.nama_pic}
                  onChange={handleChange}
                  placeholder="Masukkan nama penanggung jawab"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Nomor HP PIC <span className="text-red-500">*</span>
                </label>

                <input
                  type="tel"
                  name="nomor_hp_pic"
                  value={form.nomor_hp_pic}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </div>
          </section>

          {/* Dokumentasi Video */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m10 9 5 3-5 3V9Z"
                  />
                </svg>
              </div>

              <div>
                <h2 className="font-bold text-slate-800">Video Dokumentasi</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Tambahkan tautan video kegiatan.
                </p>
              </div>
            </div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Link Video
            </label>

            <div className="relative">
              <input
                type="url"
                name="link_video"
                value={form.link_video}
                onChange={handleChange}
                placeholder="https://youtube.com/watch?v=..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />

              <svg
                className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71m2.25 5.82a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                />
              </svg>
            </div>
          </section>

          {/* Keterangan */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                  />
                </svg>
              </div>

              <div>
                <h2 className="font-bold text-slate-800">Deskripsi Kegiatan</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Ceritakan kegiatan promosi yang sudah dilaksanakan.
                </p>
              </div>
            </div>

            <textarea
              name="deskripsi"
              value={form.deskripsi}
              onChange={handleChange}
              rows={5}
              required
              placeholder="Contoh: Kegiatan promosi dilaksanakan di SMA Negeri 1 Bangkinang. Kami memperkenalkan program studi, fasilitas kampus, jalur pendaftaran, dan memberikan informasi mengenai Politeknik Kampar kepada siswa kelas XII..."
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />

            <p className="mt-2 text-right text-xs text-slate-400">
              {form.deskripsi.length} karakter
            </p>
          </section>

          {/* Upload Foto */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 15-5-5L5 21"
                  />
                </svg>
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Foto Dokumentasi Kegiatan
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Upload foto sebagai bukti kegiatan promosi.
                </p>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/jpg,image/webp"
              multiple
              onChange={handlePhotoChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={photos.length >= 10}
              className="group flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center transition hover:border-blue-400 hover:bg-blue-50/50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 transition group-hover:scale-110">
                <svg
                  className="size-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 16V4m-4 4 4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"
                  />
                </svg>
              </div>

              <span className="text-sm font-semibold text-slate-700">
                Klik untuk memilih foto
              </span>

              <span className="mt-2 text-xs text-slate-400">
                JPG, JPEG, PNG atau WEBP (Maksimal 10 foto)
              </span>
            </button>

            {/* Preview Foto */}
            {photos.length > 0 && (
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-700">
                    Foto yang dipilih
                  </h3>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                    {photos.length}/10 Foto
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {previews.map((preview, index) => (
                    <div
                      key={`${photos[index].name}-${index}`}
                      className="group relative aspect-square overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                    >
                      <img
                        src={preview}
                        alt={`Foto kegiatan ${index + 1}`}
                        className="size-full object-cover transition duration-300 group-hover:scale-105"
                      />

                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-lg bg-red-500 text-white shadow-lg transition hover:bg-red-600"
                        aria-label="Hapus foto"
                      >
                        <svg
                          className="size-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m18 6-12 12M6 6l12 12"
                          />
                        </svg>
                      </button>

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6">
                        <p className="truncate text-xs font-medium text-white">
                          Foto {index + 1}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Submit */}
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Kembali
            </button>

            <button
              type="submit"
              disabled={loading}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm font-semibold text-white shadow-lg transition ${
                loading
                  ? "cursor-not-allowed bg-blue-400 shadow-none"
                  : "bg-blue-600 shadow-blue-600/20 hover:bg-blue-700 hover:shadow-blue-700/30"
              }`}
            >
              {loading ? (
                <>
                  {/* Loading Spinner */}
                  <svg
                    className="size-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />

                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  Mengirim Laporan...
                </>
              ) : (
                <>
                  {/* Arrow Icon */}
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-7-7 7 7-7 7"
                    />
                  </svg>
                  Kirim Laporan
                </>
              )}
            </button>

            {/* <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 hover:shadow-blue-700/30"
            >
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-7-7 7 7-7 7"
                />
              </svg>
              Kirim Laporan
            </button> */}
          </div>
        </form>
      </div>
    </>
  );
}
