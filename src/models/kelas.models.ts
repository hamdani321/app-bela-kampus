import { Prodi } from "./prodi.models";

export class Kelas {
  id: string = "";
  kode_kelas: string = "";
  nama: string = "";
  prodi_id: string = "";
  dosen_id: string = "";
  createdAt: string = "";
  updatedAt: string = "";

  //relasi
  prodi?: Prodi;
}

export interface KelasResponse {
  message: string;
  data: Kelas[];
}
