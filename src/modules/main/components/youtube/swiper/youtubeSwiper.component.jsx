import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "./youtubeSwiper.scss";

import { useRef } from "react";

export default function MySwiper({ slides, navigationRef }) {
  const swiperRef = useRef(null);

  if (navigationRef) navigationRef.current = swiperRef.current;

  return (
    <Swiper
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        if (navigationRef) navigationRef.current = swiper;
      }}
      slidesPerView={3}
      spaceBetween={20}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="youtube__slide-item">
            <img
              src={`${import.meta.env.BASE_URL}${slide.img}`}
              alt={slide.label}
            />
            <div className="youtube__slider-info">
              <p className="youtube__slider-info-label">{slide.label}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
