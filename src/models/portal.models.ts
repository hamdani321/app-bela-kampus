import { Mahasiswa } from "./mahasiswa.models";
import { Registrasi, RegistrasiAnggota } from "./registrasi.models";
import { Sekolah } from "./sekolah.models";
import { TahunAjaran } from "./tahun_ajaran.models";

export class Portal {
  id: string = "";
  tahun_ajaran_id: string = "";
  waktu_selesai: string = "";
  waktu_mulai: string = "";
  status: "AKTIF" | "NONAKTIF" = "NONAKTIF";
  createdAt?: string;
  updatedAt?: string;

  //relasi
  tahun_ajaran?: TahunAjaran;
  registrasi?: Registrasi[];
}

export interface PortalRequest {
  tahun_ajaran_id: string;
  waktu_mulai: string;
  waktu_selesai: string;
  status: string;
}

export interface PortalResponse {
  message: string;
  data: Portal[] | null;
}

export interface DetailPortalResponse {
  message: string;
  data: Portal | null;
}

export interface PortalRegistrasiResponse {
  message: string;
  data: {
    portal: Portal | null;
    registrasi: Registrasi | null;
    registrasi_anggota: RegistrasiAnggota | null;
  };
}

export interface PortalValidationErrors {
  message: string;
  errors: {
    tahun_ajaran_id: string[];
    waktu_mulai: string[];
    waktu_selesai: string[];
    status: string[];
  };
}

export interface PortalFormRegistrasiDataResponse {
  message: string;
  data: {
    portal: Portal;
    sekolah: Sekolah[];
    mahasiswa: Mahasiswa[];
  };
}

// export interface ReportKegiatanPayload {
//   nama_pic: string;
//   nomor_hp_pic: string;
//   link_video: string;
//   deskripsi: string;

// }
