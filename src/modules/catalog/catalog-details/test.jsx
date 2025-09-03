import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { useState } from "react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import catalogData from "../../../../public/config/katalog.config.json";

export default function GallerySwiper({ id }) {
  const product = catalogData.find((p) => p.id === Number(id));

  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="gallery">
      <Swiper
        style={{ marginBottom: 12, maxHeight: 576, maxWidth: "100%" }}
        spaceBetween={10}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mainSwiper"
      >
        {product.images.map((src, index) => (
          <SwiperSlide key={index}>
            <img src={src} alt="" />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="thumbsSwiper"
      >
        {product.images.map((src, index) => (
          <SwiperSlide key={index}>
            <img src={src} alt="" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
