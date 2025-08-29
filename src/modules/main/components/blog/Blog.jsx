import "./blog.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import blogData from "../../../../../public/config/blog.config.json";
import { Link } from "react-router-dom";

export const Blog = () => {
  return (
    <div className="section">
      <div className="blog-container">
        <div className="blog__top">
          <h2>Usługi</h2>
          <button>Subskrybować</button>
        </div>
      </div>
      <div className="blog__bottom">
        <Swiper
          slidesPerView={3.5}
          centeredSlides={true}
          spaceBetween={20}
          loop={true}
        >
          {blogData.map((slide) => (
            <SwiperSlide key={slide.id}>
              <Link to={`/services/${slide.id}`}>
                <div className="blog__card">
                  <div className="blog__card-img">
                    <img src={slide.img} alt={slide.label} />
                  </div>
                  <div className="blog__card-content">
                    <p className="blog__card-date">{slide.date}</p>
                    <p className="blog__card-title">{slide.title}</p>
                    <p className="blog__card-desc">{slide.label}</p>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
