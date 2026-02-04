export default function Home() {

  // Rendu du composant Home
  return (
    <div className="fade-in">
      <section className="hero">
        <h1 className="hero-title">ZOOM <span className="note-highlight">NOTE</span></h1>
        <p className="hero-subtitle">
          Ton second cerveau numérique pour organiser, prioriser et réussir.
        </p>
      </section>

      <section className="features-grid">
        <div className="feature-card card">
          <h3>👨‍💻 À propos</h3>
          <p>
            Conçu par <strong>ZOOMxx</strong>, passionné par la productivité
            et les outils intelligents.
          </p>
        </div>

        <div className="feature-card card">
          <h3>🌍 Communauté</h3>
          <p>
            Plus de <strong>15 000 utilisateurs</strong> utilisent ZOOM NOTE
            chaque jour.
          </p>
        </div>

        <div className="feature-card card">
          <h3>📈 Résultats</h3>
          <p>
            +87% de productivité,  
            +63% de concentration,  
            -40% de stress.
          </p>
        </div>
      </section>

      <section className="cta-section card">
        <h2>Télécharger ZOOM NOTE</h2>
        <p>Disponible sur Windows, Linux & MacOS</p>
        <div className="btn-group">
          <a href="/" className="btn">💻 Version PC</a>
          <a href="/" className="btn">📱 Version Mobile</a>
          <a href="/" className="btn">🌐 Version Web</a>
        </div>
      </section>
    </div>
  );
}