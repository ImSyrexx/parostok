export default function Section({ id, title, children }) {
    return (
        <section className="info" id={id}>
            <div className="container">
                <h2 className="section-title">{title}</h2>
                {children}
            </div>
        </section>
    );
}
