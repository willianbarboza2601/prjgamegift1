import { api } from "@/lib/axios";
import type { IAddress } from "@/commons/type";

export async function findAll(): Promise<IAddress[]> {

    const response = await api.get<IAddress[]>("/addresses");

    return response.data;
}

export async function findById(id: number): Promise<IAddress> {

    const response = await api.get<IAddress>(`/addresses/${id}`);

    return response.data;
}

export async function save(address: IAddress): Promise<IAddress> {

    const response = await api.post<IAddress>("/addresses", address);

    return response.data;
}
