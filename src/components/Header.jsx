export default function Header({ count }) {
    return (
        <header className="site-header">
            <div className="container header-inner">
                <a className="logo" href={import.meta.env.BASE_URL}>Паросток</a>

                <nav className="main-nav">
                    <ul className="nav-list">
                        <li className="nav-item"><a className="nav-link" href="#catalog">Каталог</a></li>
                        <li className="nav-item"><a className="nav-link" href="#contacts">Контакти</a></li>
                        <li className="nav-item">
                            <span className="cart" aria-live="polite">
                                Кошик: <span className="cart-count">{count}</span>
                            </span>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
