import React from 'react';

function About() {
  return (
    <section id="about" style={{ padding: '80px 40px', backgroundColor: '#f9f9f9' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>À propos de moi</h2>

      <div className="profile-wrapper">
        <img
          src="/télécharger.PNG"
          alt="Photo de profil de Jean ASSOUBOU"
          className="profile-front"
        />
        <img src="/dp2.JPEG" alt="Deuxième photo de Jean ASSOUBOU" className="profile-back" />
      </div>

      <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.6' }}>
        Bonjour ! Je suis <strong>Jean ASSOUBOU</strong>, développeur web actuellement en stage chez
        <strong> Highdi</strong> depuis plus d’un an. Passionné par la création de sites web modernes et
        fonctionnels, je cherche constamment à améliorer mes compétences en développement et design. Mon objectif est
        de devenir un développeur web freelance reconnu capable de livrer des projets professionnels et innovants.
      </p>
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <p>
          Email : <a href="mailto:jassoubou99@gmail.com">jassoubou99@gmail.com</a>
        </p>
        <p>
          WhatsApp : <a href="tel:+22893142926">+228 93142926</a>
        </p>
      </div>
    </section>
  );
}

export default About;

