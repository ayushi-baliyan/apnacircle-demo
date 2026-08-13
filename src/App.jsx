import { useState } from "react";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: Arial, Helvetica, sans-serif;
          background: #faf7f2;
          color: #111;
        }

        button {
          font-family: inherit;
          cursor: pointer;
        }

        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          height: 88px;
          background: #faf7f2;
          border-bottom: 1px solid #e6ded5;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 7%;
        }

        .logo {
          font-size: 30px;
          font-weight: 800;
          cursor: pointer;
        }

        .logo span {
          color: #d66d3f;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .nav-links button {
          border: none;
          background: none;
          font-size: 16px;
          color: #111;
        }

        .nav-links button:hover {
          color: #d66d3f;
        }

        .join-btn {
          border: none !important;
          background: #d66d3f !important;
          color: white !important;
          padding: 17px 30px;
          border-radius: 30px;
          font-weight: 700;
          font-size: 16px;
        }

        .join-btn:hover {
          transform: translateY(-2px);
          background: #c45e32 !important;
        }

        .hero {
          min-height: 720px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          max-width: 1200px;
          margin: auto;
          padding: 80px 40px;
        }

        .eyebrow {
          color: #d66d3f;
          font-weight: 700;
          letter-spacing: 5px;
          margin-bottom: 35px;
        }

        .hero h1 {
          font-size: clamp(60px, 7vw, 95px);
          line-height: 0.95;
          letter-spacing: -5px;
          margin-bottom: 30px;
        }

        .hero h1 span {
          color: #d66d3f;
          font-family: Georgia, serif;
          font-weight: 400;
        }

        .hero p {
          font-size: 21px;
          line-height: 1.6;
          color: #52657a;
          max-width: 620px;
          margin-bottom: 35px;
        }

        .hero-buttons {
          display: flex;
          gap: 15px;
          margin-bottom: 35px;
        }

        .primary-btn,
        .secondary-btn {
          padding: 17px 30px;
          border-radius: 30px;
          font-size: 17px;
        }

        .primary-btn {
          background: #d66d3f;
          color: white;
          border: 1px solid #d66d3f;
        }

        .secondary-btn {
          background: transparent;
          border: 1px solid #cfc4b9;
        }

        .primary-btn:hover,
        .secondary-btn:hover {
          transform: translateY(-2px);
        }

        .members {
          display: flex;
          align-items: center;
          gap: 15px;
          font-size: 17px;
        }

        .avatars {
          display: flex;
        }

        .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #e3bda5;
          border: 3px solid #faf7f2;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-left: -7px;
          font-size: 20px;
        }

        .avatar:first-child {
          margin-left: 0;
        }

        .hero-card {
          position: relative;
          background: #dfb99e;
          min-height: 500px;
          border-radius: 35px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 40px;
          text-align: center;
        }

        .people {
          font-size: 80px;
          margin-bottom: 20px;
        }

        .hero-card h2 {
          font-size: 32px;
          margin-bottom: 15px;
        }

        .hero-card p {
          color: #554b45;
          font-size: 18px;
          margin-bottom: 30px;
        }

        .tags {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .tag {
          background: white;
          padding: 15px 22px;
          border-radius: 30px;
        }

        .notification {
          position: absolute;
          top: 80px;
          left: -45px;
          background: white;
          padding: 18px 25px;
          border-radius: 18px;
          box-shadow: 0 15px 40px rgba(0,0,0,.12);
          font-weight: 700;
        }

        .notification.bottom {
          top: auto;
          bottom: 30px;
          left: auto;
          right: -40px;
        }

        section {
          padding: 100px 7%;
        }

        .section-title {
          text-align: center;
          font-size: 48px;
          margin-bottom: 20px;
        }

        .section-subtitle {
          text-align: center;
          color: #637386;
          font-size: 18px;
          max-width: 650px;
          margin: 0 auto 55px;
          line-height: 1.6;
        }

        .cards {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .card {
          background: white;
          border: 1px solid #e8ded5;
          border-radius: 25px;
          padding: 35px;
          transition: .25s;
        }

        .card:hover {
          transform: translateY(-7px);
          box-shadow: 0 15px 35px rgba(0,0,0,.08);
        }

        .card-icon {
          font-size: 45px;
          margin-bottom: 20px;
        }

        .card h3 {
          font-size: 24px;
          margin-bottom: 12px;
        }

        .card p {
          color: #657486;
          line-height: 1.6;
        }

        .how {
          background: #ead6c7;
        }

        .steps {
          max-width: 1000px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .step {
          text-align: center;
          background: #faf7f2;
          border-radius: 25px;
          padding: 40px 25px;
        }

        .number {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: #d66d3f;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          font-size: 22px;
          font-weight: 700;
        }

        .about-box {
          max-width: 1000px;
          margin: auto;
          text-align: center;
        }

        .about-box p {
          color: #5d6c7d;
          font-size: 20px;
          line-height: 1.8;
        }

        .faq {
          max-width: 850px;
          margin: auto;
        }

        details {
          background: white;
          border: 1px solid #e6ddd5;
          border-radius: 15px;
          margin-bottom: 15px;
          padding: 20px 25px;
        }

        summary {
          cursor: pointer;
          font-size: 18px;
          font-weight: 700;
        }

        details p {
          color: #647386;
          line-height: 1.6;
          padding-top: 15px;
        }

        footer {
          background: #151515;
          color: white;
          padding: 60px 7%;
          text-align: center;
        }

        footer .logo {
          margin-bottom: 15px;
        }

        footer p {
          color: #aaa;
          margin-bottom: 25px;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 25px;
        }

        .footer-links button {
          color: #ddd;
          background: none;
          border: none;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,.55);
          z-index: 999;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .modal {
          width: 100%;
          max-width: 480px;
          background: #faf7f2;
          border-radius: 25px;
          padding: 35px;
          position: relative;
        }

        .close {
          position: absolute;
          top: 15px;
          right: 20px;
          border: none;
          background: none;
          font-size: 28px;
        }

        .modal h2 {
          font-size: 32px;
          margin-bottom: 10px;
        }

        .modal p {
          color: #667586;
          margin-bottom: 25px;
        }

        .form-group {
          margin-bottom: 15px;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 15px;
          border: 1px solid #d8cec4;
          border-radius: 12px;
          font-size: 16px;
          background: white;
        }

        .submit-btn {
          width: 100%;
          border: none;
          background: #d66d3f;
          color: white;
          padding: 16px;
          border-radius: 25px;
          font-size: 17px;
          font-weight: 700;
          margin-top: 10px;
        }

        .mobile-menu {
          display: none;
        }

        @media (max-width: 850px) {
          .navbar {
            padding: 0 5%;
          }

          .nav-links {
            display: none;
          }

          .mobile-menu {
            display: block;
            border: none;
            background: none;
            font-size: 28px;
          }

          .nav-links.open {
            display: flex;
            position: absolute;
            top: 88px;
            left: 0;
            right: 0;
            background: #faf7f2;
            flex-direction: column;
            padding: 25px;
            border-bottom: 1px solid #ddd;
          }

          .hero {
            grid-template-columns: 1fr;
            padding: 60px 25px;
          }

          .hero h1 {
            font-size: 60px;
          }

          .hero-card {
            min-height: 420px;
          }

          .notification {
            left: 10px;
          }

          .notification.bottom {
            right: 10px;
          }

          .cards,
          .steps {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 38px;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo" onClick={() => scrollTo("home")}>
          Apna<span>Circle</span>
        </div>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("circles")}>Circles</button>
          <button onClick={() => scrollTo("activities")}>Activities</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("safety")}>Safety</button>
          <button onClick={() => scrollTo("how")}>How It Works</button>
          <button onClick={() => scrollTo("faq")}>FAQ</button>

          <button
            className="join-btn"
            onClick={() => setShowModal(true)}
          >
            Join Now
          </button>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </header>

      {/* HERO */}
      <main id="home">
        <section className="hero">
          <div>
            <div className="eyebrow">
              ✦ A community made for connection
            </div>

            <h1>
              Find Your People.
              <br />
              <span>Build Your Circle.</span>
            </h1>

            <p>
              A welcoming community where you can meet like-minded
              people, explore your interests and create meaningful
              connections.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => setShowModal(true)}
              >
                Join the Circle →
              </button>

              <button
                className="secondary-btn"
                onClick={() => scrollTo("how")}
              >
                How It Works
              </button>
            </div>

            <div className="members">
              <div className="avatars">
                <div className="avatar">👩🏻</div>
                <div className="avatar">👨🏽</div>
                <div className="avatar">👩🏾</div>
                <div className="avatar">👨🏻</div>
              </div>

              <div>
                <strong>10,000+ members</strong>
                <br />
                <span>Already building connections</span>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="notification">
              💬 24 new conversations
            </div>

            <div className="people">🧑🏻‍🤝‍🧑🏽</div>

            <h2>Your circle is waiting.</h2>

            <p>
              Discover people who share your interests.
            </p>

            <div className="tags">
              <div className="tag">🎵 Music</div>
              <div className="tag">🎮 Games</div>
              <div className="tag">🎨 Art</div>
            </div>

            <div className="notification bottom">
              ✦ New connection!
            </div>
          </div>
        </section>

        {/* CIRCLES */}
        <section id="circles">
          <h2 className="section-title">Find Your Circle</h2>
          <p className="section-subtitle">
            Discover communities based on the things you love,
            the activities you enjoy and the people you want to meet.
          </p>

          <div className="cards">
            <div className="card">
              <div className="card-icon">🎵</div>
              <h3>Music Lovers</h3>
              <p>
                Connect with people who share your taste in music,
                concerts and artists.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">🎮</div>
              <h3>Gaming</h3>
              <p>
                Find gaming buddies, discuss your favorite games
                and build new friendships.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">🎨</div>
              <h3>Creative Minds</h3>
              <p>
                Meet artists, designers and creative people who
                love sharing ideas.
              </p>
            </div>
          </div>
        </section>

        {/* ACTIVITIES */}
        <section id="activities">
          <h2 className="section-title">Explore Activities</h2>
          <p className="section-subtitle">
            Turn shared interests into real conversations and
            memorable experiences.
          </p>

          <div className="cards">
            <div className="card">
              <div className="card-icon">🏃</div>
              <h3>Sports</h3>
              <p>Find people to play, train and stay active with.</p>
            </div>

            <div className="card">
              <div className="card-icon">📚</div>
              <h3>Learning</h3>
              <p>Study together and exchange knowledge with others.</p>
            </div>

            <div className="card">
              <div className="card-icon">☕</div>
              <h3>Social</h3>
              <p>Meet people for conversations, events and hangouts.</p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how" id="how">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Getting started takes only a few simple steps.
          </p>

          <div className="steps">
            <div className="step">
              <div className="number">1</div>
              <h3>Create Your Profile</h3>
              <p>Tell us about yourself and the things you enjoy.</p>
            </div>

            <div className="step">
              <div className="number">2</div>
              <h3>Find Your Circle</h3>
              <p>Explore communities that match your interests.</p>
            </div>

            <div className="step">
              <div className="number">3</div>
              <h3>Start Connecting</h3>
              <p>Meet people and start meaningful conversations.</p>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about">
          <div className="about-box">
            <h2 className="section-title">About ApnaCircle</h2>
            <p>
              ApnaCircle is a welcoming community designed to help
              people find meaningful connections through shared
              interests, activities and experiences. Whether you love
              music, gaming, sports, art or learning, there is a circle
              waiting for you.
            </p>
          </div>
        </section>

        {/* SAFETY */}
        <section id="safety">
          <h2 className="section-title">Your Safety Matters</h2>
          <p className="section-subtitle">
            We believe meaningful connections should also feel safe
            and comfortable.
          </p>

          <div className="cards">
            <div className="card">
              <div className="card-icon">🛡️</div>
              <h3>Safe Community</h3>
              <p>
                We promote respectful interactions and positive
                community behaviour.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">🔒</div>
              <h3>Privacy</h3>
              <p>
                Your personal information should always remain under
                your control.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">🚩</div>
              <h3>Report & Block</h3>
              <p>
                Easily report inappropriate behaviour and block
                unwanted interactions.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq">
          <h2 className="section-title">Frequently Asked Questions</h2>

          <div className="faq">
            <details>
              <summary>What is ApnaCircle?</summary>
              <p>
                ApnaCircle is a community platform where people can
                discover others with similar interests.
              </p>
            </details>

            <details>
              <summary>Is ApnaCircle free to join?</summary>
              <p>
                Yes. You can create a profile and explore communities
                to start building connections.
              </p>
            </details>

            <details>
              <summary>How do I find people with similar interests?</summary>
              <p>
                Select your interests and explore relevant circles
                and activities.
              </p>
            </details>

            <details>
              <summary>How can I report someone?</summary>
              <p>
                You can report inappropriate behaviour through the
                community safety features.
              </p>
            </details>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="logo">
          Apna<span>Circle</span>
        </div>

        <p>Find your people. Build your circle.</p>

        <div className="footer-links">
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("safety")}>Safety</button>
          <button onClick={() => scrollTo("faq")}>FAQ</button>
        </div>
      </footer>

      {/* JOIN MODAL */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <h2>Join ApnaCircle</h2>
            <p>
              Create your profile and start building meaningful
              connections.
            </p>

            <div className="form-group">
              <input placeholder="Full Name" />
            </div>

            <div className="form-group">
              <input type="email" placeholder="Email Address" />
            </div>

            <div className="form-group">
              <select>
                <option>Select your interest</option>
                <option>Music</option>
                <option>Gaming</option>
                <option>Art</option>
                <option>Sports</option>
                <option>Learning</option>
                <option>Social</option>
              </select>
            </div>

            <button
              className="submit-btn"
              onClick={() => {
                alert("Welcome to ApnaCircle! 🎉");
                setShowModal(false);
              }}
            >
              Create My Circle →
            </button>
          </div>
        </div>
      )}
    </>
  );
}