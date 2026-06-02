import { api } from "@/lib/api";
import {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  User,
} from "@/types";

export const authService = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    const { data } = await api.post<LoginResponse>("/api/auth/login", payload);
    return data;
  },

  // Register only sends name/email/password — spec confirmed
  register: async (
    payload: Omit<RegisterPayload, "confirmPassword">
  ): Promise<RegisterResponse> => {
    const { name, email, password } = payload;
    const { data } = await api.post<RegisterResponse>("/api/auth/register", {
      name,
      email,
      password,
    });
    return data;
  },

  /**
   * Fetch full user profile by ID.
   * Real endpoint: GET /api/v1/users/:id  (UserController.findById)
   * Response: { success: true, code: 200, data: UserResponseDTO }
   */
  fetchProfile: async (userId: string): Promise<User> => {
    const { data } = await api.get<{
      success: boolean;
      code: number;
      data: User;
    }>(`/api/v1/users/${userId}`);
    return data.data;
  },

  async passwordRecovery(email: string) {
  const { data } = await api.post(
    "/api/auth/password-recovery",
    {
      email,
    }
  );

  return data;
},

  async resetPassword(payload: {
  userId: string;
  recoveryToken: string;
  newPassword: string;
}) {
  const { data } = await api.post(
    "/api/auth/reset-password",
    payload
  );

  return data;
}
};
