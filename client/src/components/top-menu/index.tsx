import { Menubar } from "primereact/menubar";
import type { MenuItem } from "primereact/menuitem";
import type { FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/hooks/use-auth";
import "./style.css";

export default function TopMenu(){
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q") ?? "";

    const { authenticated, authenticatedUser, handleLogout } = useAuth();

    function handleSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const name = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        const params = new URLSearchParams();
        const category = searchParams.get("category");

        if (category) params.set("category", category);
        if (name) params.set("q", name);

        navigate({ pathname: "/products", search: params.toString() });
    }

    const userItem: MenuItem = authenticated
        ? {
            label: "Perfil",
            icon: (
                <img
                    src="/imgHeader/icone-usuario.png"
                    alt="Perfil do Usuário"
                    className="menu-profile-avatar"
                />
            ),
            className: "menu-profile-item",
            items: [
                {
                    label: authenticatedUser?.name ?? "Usuário",
                    icon: "pi pi-user",
                    disabled: true,
                },
                {
                    separator: true,
                },
                {
                    label: "Meus endereços",
                    icon: "pi pi-map-marker",
                    command: () => navigate("/addresses"),
                },
                {
                    label: "Meus pedidos",
                    icon: "pi pi-shopping-bag",
                    command: () => navigate("/orders")
                },
                {
                    label: "Sair",
                    icon: "pi pi-sign-out",
                    command: () => {
                        handleLogout();
                        navigate("/");
                    },
                },
            ],
        } : {
            label: "Entrar",
            icon: "pi pi-user",
            command: () => navigate("/login"),
        };

    const items: MenuItem[] = [
        
        {
            icon: "pi pi-shopping-cart",
            command: () => navigate("/cart"),
        },
        userItem,
    ];

    const logo = (
        <Link to="/">
            <img src="/imgHeader/logo.png" alt="GameGift" className="menu-logo"/>
        </Link>
    );

    const searchfield = (
        <form className="menu-search" role="search" onSubmit={handleSearch}>
            <input
                key={query}
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Pesquisar jogos"
                aria-label="Pesquisar jogos"
            />
            <button type="submit" aria-label="Pesquisar">
                <i className="pi pi-search" aria-hidden="true" />
            </button>
        </form>
        
    );

    return(
        <header className="top-menu-layout">
            {logo}
            {searchfield}
            <Menubar className="top-menu" model={items}/>
        </header>
    );
}

