
import { Link } from "react-router-dom";
import "./style.css";

export default function Footer() {

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">

                    <Link to="/">
                        <img
                            src="/imgFooter/logo-extensa.png"
                            alt="GameGift"
                            className="footer-logo"
                        />
                    </Link>

                    <p>
                        Seu próximo jogo começa aqui.
                        Encontre os melhores títulos
                        em um só lugar.
                    </p>

                </div>

                <div className="footer-section">

                    <h3>Navegação</h3>

                    <Link to="/">Início</Link>

                    <Link to="/products">
                        Todos os produtos
                    </Link>

                    <Link to="/cart">
                        Carrinho de compras
                    </Link>

                </div>

                <div className="footer-section">

                    <h3>Minha conta</h3>

                    <Link to="/orders">
                        Meus pedidos
                    </Link>

                    <Link to="/addresses">
                        Meus endereços
                    </Link>

                </div>

                <div className="footer-section">

                    <h3>Formas de pagamento</h3>

                    <span>
                        <i className="pi pi-qrcode" />
                        Pix
                    </span>

                    <span>
                        <i className="pi pi-credit-card" />
                        Cartão de crédito
                    </span>
                </div>
            </div>

            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} GameGift.
                    Todos os direitos reservados.
                </p>

                <p>
                    Projeto acadêmico desenvolvido na UTFPR.
                </p>
            </div>
        </footer>
    );
}
