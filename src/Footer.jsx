function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">

                <h2 className="footer-logo">MRI Collections</h2>

                <p className="footer-text">
                    Luxury You Can Feel. Fashion You Can Wear.
                </p>

                <div className="footer-links">
                    <a href="/">Home</a>
                    <a href="/about">About</a>
                </div>

                <p className="footer-copy">
                    © {new Date().getFullYear()} MRI Collections. All Rights Reserved.
                </p>

            </div>
        </footer>
    )
}

export default Footer;