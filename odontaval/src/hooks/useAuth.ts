import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import { LoginPayload, RegisterPayload, User, UserRoleName } from "@/types";

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: async (res) => {
      const { userId, userRole, token } = res.data;

      // Minimal user from login response — used as fallback
      const fallbackUser: User = {
        id: userId,
        name: "Usuário",
        email: "",
        roles: [{ id: 0, name: userRole as UserRoleName }],
      };

      // Store token first so the interceptor can attach it on the /users/:id call
      await setAuth(fallbackUser, token);

      try {
        // Enrich with full profile via GET /api/v1/users/:id (real endpoint)
        const profile = await authService.fetchProfile(userId);
        await setAuth(profile, token);
      } catch {
        // fetchProfile failed (e.g. permissions) — keep the fallback user, still logged in
      }
    },
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (payload: Omit<RegisterPayload, "confirmPassword">) =>
      authService.register(payload),
  });
}
