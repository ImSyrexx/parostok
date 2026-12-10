import { useState } from "react";
import Card from "./Card";
import { products } from "../data/products";

export default function Catalog({ onBuy }) {
    const [query, setQuery] = useState("");

    const found = products.filter((item) =>
        item.title.toLowerCase().includes(query.trim().toLowerCase())
    );

    return (
        <section className="catalog" id="catalog">
            <div className="container">
                <h2 className="section-title">Наш каталог</h2>

                <div className="catalog-tools">
                    <label className="visually-hidden" htmlFor="search">Пошук рослини</label>
                    <input
                        id="search"
                        className="search"
                        type="search"
                        placeholder="Пошук рослини за назвою"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    <p className="found">знайдено товарів: {found.length}</p>
                </div>

                {found.length === 0 && (
                    <p className="empty">За запитом «{query}» нічого не знайдено.</p>
                )}

                <div className="card-list">
                    {found.map((item) => (
                        <Card key={item.id} {...item} onBuy={onBuy} />
                    ))}
                </div>
            </div>
        </section>
    );
}
