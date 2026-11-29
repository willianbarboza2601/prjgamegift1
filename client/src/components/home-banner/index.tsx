import GameCarousel from "../game-carousel";
import "./style.css";
import { Button } from "primereact/button";
import { Link } from "react-router-dom";

export default function HomeBanner() {
    return(
        <section className="home-banner">
            <div className="home-banner-content">
                <h1>Jogos é na GameGift!</h1>
                <p>Encontre seu desejado game e compre instantaneamente!</p>
                <Link to="/products">
                    <Button label="Ver produtos" />
                </Link>
            </div>
            <GameCarousel />
        </section>
    );
}