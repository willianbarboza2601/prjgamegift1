import { api } from "@/lib/axios";
import type { IOrderRequest } from "@/commons/type";
import type { IOrderResponse } from "@/commons/type";

export async function save(order: IOrderRequest) {
    const response = await api.post("/orders", order);

    return response.data;
}

export async function findAll(): Promise<IOrderResponse[]> {

    const response = await api.get<IOrderResponse[]>("/orders");

    return response.data;
}