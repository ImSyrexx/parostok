const year = 2026;

export default function Footer() {
    return (
        <footer className="site-footer" id="contacts">
            <div className="container footer-grid">
                <section className="footer-col">
                    <h2 className="footer-title">Паросток</h2>
                    <p className="footer-text">Кімнатні рослини з доставкою та порадами з догляду для початківців.</p>
                </section>

                <nav className="footer-col" aria-label="Розділи сайту">
                    <h2 className="footer-title">Розділи</h2>
                    <ul className="footer-links">
                        <li><a href="#catalog">Каталог</a></li>
                        <li><a href="#delivery">Доставка</a></li>
                    </ul>
                </nav>

                <section className="footer-col">
                    <h2 className="footer-title">Контакти</h2>
                    <address className="footer-address">
                        м. Київ, вул. Садова, 12<br />
                        <a href="tel:+380671234567">+380 67 123 45 67</a>
                    </address>
                </section>
            </div>
            <p className="footer-copy">&copy; {year} Паросток. Усі права захищено.</p>
        </footer>
    );
}
