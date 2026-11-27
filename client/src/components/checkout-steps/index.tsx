import "./style.css";
import { Steps } from "primereact/steps";
import type { MenuItem } from "primereact/menuitem";

interface CheckoutStepsProps{
    activeStep: number;
};

const items: MenuItem[] = [
    { label: "Carrinho", icon: "pi pi-shopping-cart" },
    { label: "Checkout", icon: "pi pi-credit-card" },
    { label: "Revisão", icon: "pi pi-eye" },
    { label: "Concluído", icon: "pi pi-check" },
];

export default function CheckoutSteps({ activeStep }: CheckoutStepsProps) {
    return (
        <div className="checkout-steps-container">
            <Steps
                model={items}
                activeIndex={activeStep}
                readOnly
                className="checkout-steps"
                aria-label="Etapas da compra"
            />
        </div>
    );
}