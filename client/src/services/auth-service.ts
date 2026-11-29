import { api } from "@/lib/axios";
import type { IUserLogin, IResponse, IUserRegister} from "@/commons/type";

const register = async (user: IUserRegister): Promise<IResponse> => {
    let response = {} as IResponse;

    try {
        const data = await api.post("/users", user);

        response = {
            status: 201,
            success: true,
            message: "Usuário cadastrado com sucesso",
            data: data.data,
        };

    } catch (err: any) {
        response = {
            status: 400,
            success: false,
            message: "Usuário não pode ser cadastrado",
            data: err.response.data,
        };
    }

    return response;
}

const login = async (user: IUserLogin) => {
    let response = {} as IResponse;

    try {
        const data = await api.post("/login", user);

        response = {
            status: 200,
            success: true,
            message: "Login feito com sucesso",
            data: data.data,
        };

    } catch (err: any) {
        response = {
            status: 401,
            success: false,
            message: "Usuário ou senha inválidos",
            data: err.response.data,
        };
    }

    return response;
}

const AuthService = {
    register,
    login
}

export default AuthService;