export default function Hero() {
    const title = "Оживіть свій дім зеленню";
    const isOpen = true;

    return (
        <section className="hero" id="hero">
            <div className="container hero-inner">
                <div className="hero-content">
                    <p className="hero-eyebrow">Інтернет-магазин рослин</p>
                    <h1 className="hero-title">{title}</h1>
                    <p className="hero-text">
                        Кімнатні рослини з доставкою та порадами з догляду для початківців.
                    </p>
                    <a className="button" href="#catalog">Переглянути каталог</a>
                    <p className="hero-status">
                        {isOpen ? "Приймаємо замовлення до 20:00" : "Замовлення обробимо зранку"}
                    </p>
                </div>
                <img className="hero-photo" src={`${import.meta.env.BASE_URL}images/hero.jpg`} width="900" height="600"
                     alt="Кімнатні рослини в горщиках біля вікна" />
            </div>
        </section>
    );
}
