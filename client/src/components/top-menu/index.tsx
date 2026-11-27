import { Menubar } from "primereact/menubar";
import type { MenuItem } from "primereact/menuitem";
import { Link, useNavigate } from "react-router-dom";

export default function TopMenu(){
    const navigate = useNavigate();

    const items: MenuItem[] = [
        {
            label: "Categorias",
            icon: "pi pi-list",
            items: [
                { label: "Estratégia" },
                { label: "Tiro" },
                { label: "Esporte" },
                { label: "Ação" },
                { label: "Exploração" },
            ],
        },
        {
            icon: "pi pi-shopping-cart",
            command: () => navigate("/cart"),
        },
        {
            label: "Entrar",
            icon: "pi pi-user",
            command: () => navigate("/login"),
        },
    ]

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

