import "./about.scss";
export const About = () => {
  return (
    <div className="section">
      <div className="about-container">
        <div className="about__left">
          <div className="about__left-rating">
            <svg
              width="91"
              height="16"
              viewBox="0 0 91 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 0.5L9.18386 5.68237H14.6329L10.2245 8.88525L11.9084 14.0676L7.5 10.8647L3.09161 14.0676L4.77547 8.88525L0.367076 5.68237H5.81614L7.5 0.5Z"
                fill="#F8A600"
              />
              <path
                d="M26.5 0.5L28.1839 5.68237H33.6329L29.2245 8.88525L30.9084 14.0676L26.5 10.8647L22.0916 14.0676L23.7755 8.88525L19.3671 5.68237H24.8161L26.5 0.5Z"
                fill="#F8A600"
              />
              <path
                d="M45.5 0.5L47.1839 5.68237H52.6329L48.2245 8.88525L49.9084 14.0676L45.5 10.8647L41.0916 14.0676L42.7755 8.88525L38.3671 5.68237H43.8161L45.5 0.5Z"
                fill="#F8A600"
              />
              <path
                d="M64.5 0.5L66.1839 5.68237H71.6329L67.2245 8.88525L68.9084 14.0676L64.5 10.8647L60.0916 14.0676L61.7755 8.88525L57.3671 5.68237H62.8161L64.5 0.5Z"
                fill="#F8A600"
              />
              <path
                d="M83.5 0.5L85.1839 5.68237H90.6329L86.2245 8.88525L87.9084 14.0676L83.5 10.8647L79.0916 14.0676L80.7755 8.88525L76.3671 5.68237H81.8161L83.5 0.5Z"
                fill="#F8A600"
              />
            </svg>
            <p className="about__left-rating-score">4.7</p>
            <p className="about__left-rating-place">Ocena naszych klientów</p>
          </div>
          <h1>
            Przedłuż życie <span>baterii trakcyjnej</span> w swoim aucie
          </h1>

          <div className="about__left-media">
            <div>
              <img src="img/hero-soc/whats-app.svg" alt="" />
              <img src="img/hero-soc/viber.svg" alt="" />
              <img src="img/hero-soc/telegram.svg" alt="" />
              <img src="img/hero-soc/facebook.svg" alt="" />
            </div>
            <div>
              <img src="img/hero-soc/messager.svg" alt="" />
              <img src="img/hero-soc/instagram.svg" alt="" />
              <img src="img/hero-soc/youtube.svg" alt="" />
              <img src="img/hero-soc/tiktok.svg" alt="" />
            </div>
          </div>

          <div className="about__left-links">
            <a
              href="tel:+48 884 134 264"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button>+48 884 134 264</button>
            </a>
            <a
              href="tel:+48 884 134 264"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button>+48 884 134 264</button>
            </a>
            <a
              href="mailto:info@zdrowahybryda.pl"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button>info@zdrowahybryda.pl</button>
            </a>
          </div>
          <p className="about__left-label">
            Zapraszamy na darmową komputerową diagnostykę, pozwoli to
            zlokalizować problem i przedstawić szczególowe informacje na
            rozwiązanie usterki
          </p>
          <button className="about__left-contact">Skontaktuj się z nami</button>
        </div>
        <div className="about__right">
          <img src="img/map.png" alt="" />
        </div>
      </div>
    </div>
  );
};
