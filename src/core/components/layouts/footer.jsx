import React from "react";

export const Footer = () => {
  return (
    <div className="footer-section ">
      <div className="footer container">
        <div>
          <img
            className="footer-margin8"
            src="../../../../public/img/Group3.png"
            alt=""
          />
          <p className="footer__text-first  ">
            Zdrowa Hybryda 2025 © Wszelkie prawa zastrzeżone
          </p>
        </div>
        <div>
          <p className="footer__text-first footer-margin8">Adres</p>
          <p>ul. Tytusa Chałubińskiego 9/2, Warszawa</p>
        </div>
        <div>
          <p className="footer__text-first footer-margin8">Telefon</p>
          <p className="footer-margin12">+48 884 134 264</p>
          <p>+48 518 758 201</p>
        </div>
        <div>
          <div className="footer-margin32">
            <p className="footer__text-first footer-margin8">
              Godziny pracy w dni powszednie
            </p>
            <p>10:00-18:00</p>
          </div>
          <div>
            <p className="footer__text-first footer-margin8">
              Weekendowe godziny otwarcia
            </p>
            <p>11:00-14:00</p>
          </div>
        </div>
        <div>
          <div className="footer-margin32">
            <p className="footer__text-first footer-margin8">Email</p>
            <a href="">info@zdrowahybryda.pl</a>
          </div>
          <div>
            <p className="footer__text-first footer-margin8">
              Jesteśmy w mediach społecznościowych
            </p>
            <div className="footer__text-first-media">
              <img src="/public/img/footer-soc/Vector.png" alt="" />
              <img
                src="/public/img/footer-soc/ic_baseline-facebook.png"
                alt=""
              />
              <img src="/public/img/footer-soc/basil_viber-solid.png" alt="" />
              <img
                src="/public/img/footer-soc/mage_whatsapp-filled.png"
                alt=""
              />
              <img src="/public/img/footer-soc/ic_outline-tiktok.png" alt="" />
              <img
                src="/public/img/footer-soc/mingcute_youtube-fill.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
