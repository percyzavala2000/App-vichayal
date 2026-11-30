export interface LoginRequest {
  usuario: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  refreshExpiresIn: number;
  agricultorId: number;
  usuario: string;
}

export interface MeResponse {
  cuentaId: number;
  agricultorId: number;
  usuario: string;
}