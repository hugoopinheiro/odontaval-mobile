import { api } from "@/lib/api";
import { Specialism, User } from "@/types";

export const specialismService = {
  // GET /api/v1/specialisms
  findAll: async (): Promise<Specialism[]> => {
    const { data } = await api.get<{ data: Specialism[] }>("/api/v1/specialisms");
    return data.data;
  },

  // GET /api/v1/specialisms/:id
  findById: async (id: number): Promise<Specialism> => {
    const { data } = await api.get<{ data: Specialism }>(`/api/v1/specialisms/${id}`);
    return data.data;
  },

  // POST /api/v1/specialisms
  create: async (payload: { name: string; description?: string }): Promise<void> => {
    await api.post("/api/v1/specialisms", payload);
  },

  // PUT /api/v1/specialisms/:id
  update: async (
    id: number,
    payload: { name?: string; description?: string }
  ): Promise<void> => {
    await api.put(`/api/v1/specialisms/${id}`, payload);
  },

  // DELETE /api/v1/specialisms/:id — returns 204
  remove: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/specialisms/${id}`);
  },
};

// GET /api/v1/users?role=ROLE — confirmed in spec
// roles is now [{id, name}] — filter by role name string
export const userService = {
  findAll: async (role?: string): Promise<User[]> => {
    const params = role ? { role } : {};
    const { data } = await api.get<{ data: User[] }>("/api/v1/users", { params });
    return data.data;
  },

  findStudents: async (): Promise<User[]> => {
    return userService.findAll("STUDENT");
  },

  findProfessors: async (): Promise<User[]> => {
    return userService.findAll("PROFESSOR");
  },
};
