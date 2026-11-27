import { api } from "@/lib/axios";
import type { IProduct } from "@/commons/type";

export async function findAll(): Promise<IProduct[]> {
    const response = await api.get<IProduct[]>("/products");

    return response.data;
}

export async function findById(id: number): Promise<IProduct> {
    const response = await api.get<IProduct>(`/products/${id}`);

    return response.data;
}