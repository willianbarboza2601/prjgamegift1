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