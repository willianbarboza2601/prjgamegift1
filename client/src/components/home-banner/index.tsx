import GameCarousel from "../game-carousel";
import "./style.css";
import { Button } from "primereact/button";
import { Link } from "react-router-dom";

export default function HomeBanner() {
    return(
        <section className="home-banner">
            <div className="home-banner-content">
                <h1>Gift cards é na GameGift!</h1>
                <p>Encontre seu jogo favorito e compre seus gift cards com cupom de desconto!</p>
                <Link to="/products">
                    <Button label="Ver produtos" />
                </Link>
            </div>
            <GameCarousel />
        </section>
    );
}