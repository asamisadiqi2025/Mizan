import { api } from "@/lib/api";

export function createCrudService<T>(endpoint: string) {
  return {
    getAll() {
      return api.get(`/${endpoint}`).then((r) => r.data as T[]);
    },
    getOne(id: string) {
      return api.get(`/${endpoint}/${id}`).then((r) => r.data as T);
    },
    create(data: Partial<T>) {
      return api.post(`/${endpoint}`, data).then((r) => r.data as T);
    },
    update(id: string, data: Partial<T>) {
      return api.patch(`/${endpoint}/${id}`, data).then((r) => r.data as T);
    },
    remove(id: string) {
      return api.delete(`/${endpoint}/${id}`).then((r) => r.data);
    },
  };
}


