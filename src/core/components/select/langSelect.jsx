import React, { useState } from "react";

import "./langSelect.scss";

const LanguageSelect = () => {
  const [language, setLanguage] = useState("PL");

  return (
    <div className="custom-select">
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="no-arrow"
      >
        <option value="PL">
          <img src="../../../../public/img/PL.png" alt="" />
          <p>PL</p>
        </option>
        <option value="EN">EN</option>
        <option value="UA">UA</option>
        <option value="DE">DE</option>
      </select>
    </div>
  );
};

export default LanguageSelect;
