import "./blog.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import blogData from "../../../../../public/config/blog.config.json";
import { Link } from "react-router-dom";
import { Autoplay } from "swiper/modules";
import { useEffect, useRef } from "react";

export const Blog = () => {
  const blogSwiperRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      blogSwiperRef.current?.slideNext();
    }, 30);

    return () => clearTimeout(timer);
  }, []);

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
          onSwiper={(swiper) => (blogSwiperRef.current = swiper)}
          modules={[Autoplay]}
          observer={true}
          observeParents={true}
          speed={1000}
          centeredSlides={true}
          spaceBetween={20}
          loop={true}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2.5,
            },
            1024: {
              slidesPerView: 3.8,
            },
          }}
        >
          {blogData.map((slide) => (
            <SwiperSlide className="swiper-slide" key={slide.id}>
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
