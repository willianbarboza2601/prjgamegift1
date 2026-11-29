export interface ICategory {
  id?: number;
  name: string;
}

export interface IProduct {
  id?: number;
  name: string;
  description: string;
  price: number;
  url_image: string;
  category: ICategory;
}

export interface ICartItem {
  productId?: number;
  name: string;
  price: number;
  url_image: string;
  quantity: number;
}

export interface IAddress {
    id?: number;
    street: string;
    complement: string;
    cep: string;
}

export interface IOrderItemResponse {
    productId: number;
    productName: string;
    quantity: number;
    price: number;
}

export interface IOrderResponse {
    id: number;
    date: string;
    addressId: number;
    items: IOrderItemResponse[];
    totalPrice: number;
    freightId: number;
    freightName: string;
    freightCompany: string;
    freightPrice: number;
    deliveryTime: number;
    payment: "PIX" | "CARD";
}

export interface IViaCep {
    cep: string;
    logradouro: string;
    complemento: string;
    bairro: string;
    localidade: string;
    uf: string;
    erro?: boolean | string;
}

export interface IFreight {
    id: number;
    name: string;
    company: string;
    price: number;
    deliveryTime: number;
}

export interface IOrderItemRequest {
    productId: number;
    quantity: number;
}

export interface IOrderRequest {
    addressId: number;
    freightId: number;
    payment: "PIX" | "CARD";
    orderItems: IOrderItemRequest[];
}

export interface Authorities {
  authority: string;
}

export interface AuthenticatedUser {
  email: string;
  name: string;
  authorities: Authorities[];
}

export interface AuthenticationResponse {
  token: string;
  user: AuthenticatedUser;
}

export interface IUserLogin {
  email: string;
  password: string;
}

export interface IUserRegister {
  email: string;
  name: string;
  password: string;
}

export interface IResponse {
  status?: number;
  success?: boolean;
  message?: string;
  data?: object
}

