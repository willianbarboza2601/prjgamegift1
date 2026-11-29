import axios from "axios";
import type { IViaCep } from "@/commons/type";

export async function findByCep(cep: string): Promise<IViaCep> {

    const cleanCep = cep.replace(/\D/g, "");

    const response = await axios.get<IViaCep>(
        `https://viacep.com.br/ws/${cleanCep}/json/`,
        { timeout: 5000 }
    );

    return response.data;
}