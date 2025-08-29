import React from "react";
import LanguageSelect from "../select/langSelect";
import logo from "../../../../public/img/logo1.png";

export const Header = () => {
  return (
    <div className="header-section">
      <div className="header container">
        <img src={logo} alt="" />
        <div className="header-links">
          <a href="">katalog</a>
          <a href="">Usługi</a>
          <a href="">łączność</a>
          <LanguageSelect />
        </div>
      </div>
    </div>
  );
};
