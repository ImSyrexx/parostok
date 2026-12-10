export default function Card({ title, text, price = 0, image, onBuy }) {
    return (
        <article className="card">
            <img className="card-photo" src={image} alt={title} width="600" height="450" />

            <div className="card-body">
                <h3 className="card-title">{title}</h3>
                <p className="card-text">{text}</p>

                <div className="card-footer">
                    <p className="price">{price}&nbsp;грн</p>
                    <button className="button button-small" type="button" onClick={onBuy}>
                        Купити
                    </button>
                </div>
            </div>
        </article>
    );
}
