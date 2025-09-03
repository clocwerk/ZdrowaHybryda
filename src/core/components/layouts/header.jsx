import { useState } from "react";
import { Link } from "react-router-dom";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="header-section">
      <div className="header container">
        <Link to="/">
          <img src="/img/logo1.png" alt="" />
        </Link>
        <div className="header-links">
          <a href="">katalog</a>
          <a href="">Usługi</a>
          <a href="">łączność</a>
          <div className="header-lang">
            <img src="/img/PL.png" alt="" />
            <p>PL</p>
          </div>
        </div>
        <button
          className={`header-burger  ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={`mobile-menu  ${isOpen ? "open" : ""}`}>
          <a href="">katalog</a>
          <a href="">Usługi</a>
          <a href="">łączność</a>
          <div className="header-lang">
            <img src="/img/PL.png" alt="" />
            <p>PL</p>
          </div>
        </nav>
      </div>
    </div>
  );
};
