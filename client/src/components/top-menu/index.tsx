import { Menubar } from "primereact/menubar";
import type { MenuItem } from "primereact/menuitem";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/hooks/use-auth";
import "./style.css";

export default function TopMenu(){
    const navigate = useNavigate();

    const { authenticated, authenticatedUser, handleLogout } = useAuth();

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
        <div className="menu-search" >
            <input type="search" placeholder="Pesquisar jogos" aria-label="Pesquisar jogos"/>
            <i className="pi pi-search" aria-hidden="true" />
        </div>
        
    );

    return(
        <header className="top-menu-layout">
            {logo}
            {searchfield}
            <Menubar className="top-menu" model={items}/>
        </header>
    );
}

