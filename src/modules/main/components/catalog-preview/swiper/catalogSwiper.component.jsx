import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "./catalogSwiper.scss";

import { useRef } from "react";
import { Link } from "react-router-dom";

export default function CatalogSwiper({ slides, navigationRef }) {
  const swiperRef = useRef(null);

  if (navigationRef) navigationRef.current = swiperRef.current;

  return (
    <Swiper
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        if (navigationRef) navigationRef.current = swiper;
      }}
      spaceBetween={32}
      breakpoints={{
        320: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 3,
        },
        1024: {
          slidesPerView: 4,
        },
      }}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <Link to={`/catalog/${slide.id}`}>
            <div className="catalog__slide-item">
              <img src={slide.images[0]} alt={slide.name} />
              <div className="catalog__slider-info">
                <p className="catalog__slider-info-label">{slide.name}</p>
                <p className="catalog__slider-info-price">{slide.price} zl</p>
              </div>
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
