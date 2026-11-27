import { Kelas } from "./kelas.models";
import { Prodi } from "./prodi.models";

export class Mahasiswa {
  id: number = 0;
  nama: string = "";
  email: string = "";
  nim: string = "";
  kode_prodi: number = 0;
  kelas_id: number = 0;
  jenis_kelamin: "LAKI_LAKI" | "PEREMPUAN" = "LAKI_LAKI";
  createdAt?: string;
  updatedAt?: string;

  //relasi
  kelas?: Kelas;
  prodi?: Prodi;
}

export interface MahasiswaRequest {
  nama: string;
  email: string;
  nim: string;
  kode_prodi: string;
  kode_kelas: string;
  jenis_kelamin: string;
}

export interface CreateMahasiswaValidationErrors {
  message: string;
  statusCode: number;
  errors: {
    nama: string[];
    nim: string[];
    email: string[];
    kode_kelas: string[];
    kode_prodi: string[];
    jenis_kelamin: string[];
  };
}

export class MahasiswaResponse {
  message?: string;
  data?: Mahasiswa[];
}
