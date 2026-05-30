function Footer(){
    return(
        <footer className="home-footer">
            <div className="footer-links">
                <p>© 2026 SkinAura. All Rights Reserved.</p>
                <div className="socials">
                    <a 
                        href="https://www.instagram.com/your_skinaura_handle" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="footer-social-link"
                    >
                        Instagram
                    </a> 
                    · 
                    <a 
                        href="https://www.pinterest.com/your_skinaura_profile" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="footer-social-link"
                    >
                        Pinterest
                    </a> 
                    · 
                    <a 
                        href="https://www.facebook.com/your_skinaura_page" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="footer-social-link"
                    >
                        Facebook
                    </a>
                </div>
            </div>
        </footer>
    );
}
export default Footer;