export class Prodi {
  id: string = "";
  kode_prodi: string = "";
  nama: string = "";
  singkatan: string = "";
  jenjang: string = "";
  kaprodi: string = "";
  createdAt?: string;
  updatedAt?: string;
}

export interface ProdiResponse {
  message: string;
  data: Prodi[];
}
