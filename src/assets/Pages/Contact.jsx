import React, { useState } from 'react';
import "./Contact.css";

function Contact() {
   
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    const resetForm = () => {
        setIsSubmitted(false);
        const form = document.getElementById("contactForm");
        if (form) form.reset();
    };

    return (
        <>
            <header>
                <div className="logo">BEAUTY<span>.</span></div>
            </header>

            <main className="contact-container">
                
                <section className="info-side">
                    <h1>Get in touch <br />with us.</h1>
                    <p>Have questions about our premium skincare formulas or need help tracking your collection order? Our clean beauty experts are ready to assist you.</p>
                    
                    <div className="info-card">
                        <div className="info-icon">📍</div>
                        <div className="info-text">
                            <h3>LOCATION</h3>
                            <p>123 Beauty Blvd, Suite 400<br />New York, NY 10001</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="info-icon">✉️</div>
                        <div className="info-text">
                            <h3>CONTACT INFO</h3>
                            <p>support@beautybrand.com<br />+1 (800) 555-0199</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <div className="info-icon">⏰</div>
                        <div className="info-text">
                            <h3>SUPPORT HOURS</h3>
                            <p>Mon - Fri: 9:00 AM - 6:00 PM EST<br />Sat - Sun: Closed</p>
                        </div>
                    </div>
                </section>

                <section className="form-side">
                    
                    <div className={`success-overlay ${isSubmitted ? 'active' : ''}`} id="successOverlay">
                        <div className="checkmark-circle">✓</div>
                        <h2>Message Sent!</h2>
                        <p>Thank you for reaching out. A beauty advisor will respond to you within 24 hours.</p>
                        <button 
                            type="button"
                            className="submit-btn" 
                            style={{ maxWidth: '200px' }} 
                            onClick={resetForm}
                        >
                            Send Another
                        </button>
                    </div>

                    <form id="contactForm" noValidate onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="userName">Full Name</label>
                            <input type="text" id="userName" placeholder="Your name" required />
                            <div className="error-msg" id="nameError">Please enter your name</div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="userEmail">Email Address</label>
                            <input type="email" id="userEmail" placeholder="you@example.com" required />
                            <div className="error-msg" id="emailError">Please enter a valid email address</div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="userMessage">Your Message</label>
                            <textarea id="userMessage" rows="5" placeholder="How can we help you?" required></textarea>
                            <div className="error-msg" id="messageError">Please type your message context here</div>
                        </div>

                        <button type="submit" className="submit-btn">Send Message</button>
                    </form>
                </section>
            </main>
        </>
    );
}

export default Contact;