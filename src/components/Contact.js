import React from 'react';

function Contact() {
  return (
    <section id="contact" style={{ padding: '80px 40px', backgroundColor: '#f9f9f9' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Contactez-moi</h2>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div className="contact-card">
          <form action="mailto:jassoubou99@gmail.com" method="post" encType="text/plain">
            <label>Nom :</label>
            <input type="text" name="name" placeholder="Votre nom" />
            <label>Email :</label>
            <input type="email" name="email" placeholder="Votre email" />
            <label>Message :</label>
            <textarea name="message" placeholder="Votre message" />
            <button type="submit">Envoyer</button>
          </form>
        </div>
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <p>
            Email : <a href="mailto:jassoubou99@gmail.com">jassoubou99@gmail.com</a>
          </p>
          <p>
            WhatsApp : <a href="tel:+22893142926">+228 93142926</a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;

