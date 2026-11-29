import { api } from "@/lib/axios";
import type { ICategory } from "@/commons/type";

export async function findAll(): Promise<ICategory[]> {
    const response = await api.get<ICategory[]>("/categories");

    return response.data;
}