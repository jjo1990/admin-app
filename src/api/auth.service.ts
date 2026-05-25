import { api } from "./axios";

export interface UserDTO {
  id: number;
  email: string;
  nombre: string;
  apellido: string;
  telefono: string | null;
  activo: boolean;
  roles: string[];
}

export interface LoginDTO {
  access_token: string;
  token_type: string;
  user: UserDTO;
}

export const login = async (email: string, password: string): Promise<LoginDTO> => {
  const { data } = await api.post<LoginDTO>("/auth/login", { email, password });
  return data;
};

export const getMe = async (): Promise<UserDTO> => {
  const { data } = await api.get<UserDTO>("/auth/me");
  return data;
};

export const logout = async (): Promise<void> => {
  await api.post("/auth/logout");
};
