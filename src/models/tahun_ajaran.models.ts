export class TahunAjaran {
  id: string = "";
  nama: string = "";
  tahun: number = 0;
  jenis: "Ganjil" | "Genap" = "Genap";
  createdAt?: string;
  updatedAt?: string;
}

export interface TahunAjaranResponse {
  message: string;
  data: TahunAjaran[];
}

export interface TahunAjaranRequest {
  nama: string;
  tahun: string;
  tipe: string;
}

export interface TahunAjaranValidationError {
  message: string;
  errors: {
    nama: string[];
    tahun: string[];
    tipe: string[];
  };
}
