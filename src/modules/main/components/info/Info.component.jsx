import { Swiper, SwiperSlide } from "swiper/react";
import "./info.scss";
import { useRef } from "react";
import "swiper/css";
import info from "../../../../../public/config/info.config.json";

export const Info = () => {
  const swiperRef = useRef(null);

  return (
    <div className="info-section">
      <div className="info-container">
        <div className="info__img">
          <Swiper
            slidesPerView={1}
            loop={true}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
          >
            {info.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div>
                  <img src={slide.img} alt={slide.label} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div style={{ zIndex: 5 }}>
          <h3>O nas</h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
            faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi
            pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
            tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
            Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut
            hendrerit semper vel class aptent taciti sociosqu. Ad litora
            torquent per conubia nostra inceptos himenaeos.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
            faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi
            pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
            tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
            Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut
            hendrerit semper vel class aptent taciti sociosqu. Ad litora
            torquent per conubia nostra inceptos himenaeos.
          </p>
          <div className="info__buttons">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="info__buttons-swiper"
            >
              <svg
                width="20"
                height="13"
                viewBox="0 0 20 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.10305 6.5L0.593774 7.02848L0.0859375 6.5L0.593774 5.97152L1.10305 6.5ZM1.61233 5.97152L7.36685 11.943L6.3483 13L0.593774 7.02848L1.61233 5.97152ZM0.593774 5.97152L6.3483 -2.73736e-07L7.36685 1.05696L1.61233 7.02848L0.593774 5.97152ZM1.10305 5.75356L19.0859 5.75356V7.24644L1.10305 7.24644V5.75356Z"
                  fill="#0D0D0D"
                />
                <path
                  d="M3.05273 6.74609L18.5859 6.74609V6.25391L3.05273 6.25391L2.81543 6.5L3.05273 6.74609ZM2.62695 5.25391L6.67188 1.05664L6.34766 0.719726L1.97949 5.25391L2.62695 5.25391ZM6.34766 12.2793L6.67187 11.9424L2.62695 7.74609L1.97949 7.74609L6.34766 12.2793Z"
                  stroke="#343434"
                  stroke-opacity="0.34"
                />
              </svg>
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="info__buttons-swiper"
            >
              <svg
                width="20"
                height="13"
                viewBox="0 0 20 13"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.0688 6.5L18.5781 7.02848L19.0859 6.5L18.5781 5.97152L18.0688 6.5ZM17.5595 5.97152L11.805 11.943L12.8236 13L18.5781 7.02848L17.5595 5.97152ZM18.5781 5.97152L12.8236 -2.73736e-07L11.805 1.05696L17.5595 7.02848L18.5781 5.97152ZM18.0688 5.75356L0.0859375 5.75356V7.24644L18.0688 7.24644V5.75356Z"
                  fill="#0D0D0D"
                />
                <path
                  d="M16.1191 6.74609L0.585938 6.74609V6.25391L16.1191 6.25391L16.3564 6.5L16.1191 6.74609ZM16.5449 5.25391L12.5 1.05664L12.8242 0.719726L17.1924 5.25391L16.5449 5.25391ZM12.8242 12.2793L12.5 11.9424L16.5449 7.74609L17.1924 7.74609L12.8242 12.2793Z"
                  stroke="#343434"
                  stroke-opacity="0.34"
                />
              </svg>
            </button>
          </div>
          <button className="info__buttons-contact">
            Skontaktuj się z nami
          </button>
        </div>
      </div>
    </div>
  );
};
