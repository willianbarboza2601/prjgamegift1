import { api } from "@/lib/axios";
import type { IFreight } from "@/commons/type";

export async function calculate(cep: string): Promise<IFreight[]> {

    const response = await api.get<IFreight[]>("/freight", {
        params: {
            cep: cep
        }
    });

    return response.data;
}