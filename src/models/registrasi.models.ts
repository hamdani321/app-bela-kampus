import { Mahasiswa } from "./mahasiswa.models";
import { Portal } from "./portal.models";
import { Sekolah } from "./sekolah.models";

export class Registrasi {
  id: string = "";
  portal_id: string = "";
  sekolah_id: string = "";
  nim_mahasiswa: string = "";
  tipe: "INDIVIDU" | "KELOMPOK" = "INDIVIDU";
  status: "Pending" | "Approve" = "Pending";
  createdAt?: string;
  updatedAt?: string;

  //relasi
  registrasi_anggota?: RegistrasiAnggota[];
  mahasiswa?: Mahasiswa;
  portal?: Portal;
  sekolah?: Sekolah;
  // tahun_ajaran?: TahunAjaran;
}

export class RegistrasiAnggota {
  id: number = 0;
  registrasi_id: number = 0;
  portal_id: number = 0;
  nim_mahasiswa: number = 0;
  createdAt?: string;
  updatedAt?: string;
  //relasi
  mahasiswa: Mahasiswa | null = null;
  registrasi: Registrasi | null = null;
}

export interface RegistrasiResponse {
  message: string;
  data: Registrasi[];
}

export interface RegistrasiValidationErrors {
  message: string;
  errors: {
    portal_id: string[];
    sekolah_id: string[];
    registrasi_anggota: string[];
    tipe: string[];
  };
}

export interface RegistrasiPortalRequest {
  portal_id: string;
  sekolah_id: string;
  tipe: string;
  registrasi_anggota: { nim: string }[];
}
