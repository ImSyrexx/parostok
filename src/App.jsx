import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Section from "./components/Section";
import Footer from "./components/Footer";

export default function App() {
    const [count, setCount] = useState(0);

    function addToCart() {
        setCount((prev) => prev + 1);
    }

    return (
        <>
            <Header count={count} />
            <main>
                <Hero />
                <Catalog onBuy={addToCart} />
                <Section id="delivery" title="Доставка">
                    <p className="delivery-note">
                        Курʼєр по місту доставить замовлення в день оформлення, а від 1000&nbsp;грн
                        доставка безкоштовна. Кожну рослину пакуємо у жорстку коробку.
                    </p>
                </Section>
            </main>
            <Footer />
        </>
    );
}
