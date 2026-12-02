import { Mahasiswa } from "./mahasiswa.models";

export class User {
  id: number = 0;
  name: string = "";
  email: string = "";

  //relasi
  mahasiswa: Mahasiswa | null = null;
  roles?: RoleUsers[];
}

export class RoleUsers {
  id: string = "";
  user_id: string = "";
  role: "ADMIN" | "MAHASISWA" = "ADMIN";
}

export interface UserResponse {
  message: string;
  data: User[];
}

export interface FindUserResponse {
  message: string;
  data: User;
}
