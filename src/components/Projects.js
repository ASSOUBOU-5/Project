import React from 'react';

function Projects() {
  const projects = [
    {
      title: 'Site Restaurant Fictif',
      description:
        'Site vitrine pour un restaurant, responsive, avec menu, contact et localisation Google Maps.',
      link: 'http://vinothequedelome.com/',
      image: '/Acceuil.PNG'
    },
    {
      title: 'Site Entreprise Simple',
      description:
        "Présentation des services d'une entreprise fictive avec formulaire de contact et design moderne.",
      link: '#',
      image: 'https://via.placeholder.com/400x200.png?text=Business+Project'
    }
  ];

  return (
    <section id="projects" style={{ padding: '80px 40px', backgroundColor: '#fff' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Mes Projets</h2>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          flexWrap: 'wrap'
        }}
      >
        {projects.map((proj, index) => (
          <div
            key={index}
            style={{
              maxWidth: '400px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}
          >
            <img src={proj.image} alt={proj.title} style={{ width: '100%' }} />
            <div style={{ padding: '15px' }}>
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <a href={proj.link} style={{ color: '#00bfff', fontWeight: 'bold' }}>
                Voir en ligne
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

