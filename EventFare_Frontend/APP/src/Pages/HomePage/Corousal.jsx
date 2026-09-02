import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  EffectCoverflow,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

import { useHomePage } from "./HomePageContext";

const Carousel = () => {
  const { carouselItems, currentIndex, setCurrentIndex } = useHomePage();

  const swiperRef = useRef(null);

  if (!carouselItems.length) {
    return null;
  }

  const handleDotClick = (index) => {
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(index);
    }
  };

  return (
    <div className="relative z-20 w-full ">

      {/* CAROUSEL */}
      <Swiper
        modules={[Navigation, EffectCoverflow]}
        effect="coverflow"
        centeredSlides={true}
        slidesPerView="auto"
        spaceBetween={56}
        grabCursor={true}
        loop={true}

        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}

        onSlideChange={(swiper) => {
          setCurrentIndex(swiper.realIndex);
        }}

        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}

        className="w-full"
      >
        {carouselItems.map((item) => (
          <SwiperSlide
            key={item.id}
            className="!h-[48vh] overflow-hidden rounded-sm sm:!w-[60vw] lg:!w-[40vw]"
          >
            <div className="relative h-full w-full">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-full w-full object-fill contrast-120 brightness-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

     {/* DOTS - MAX 4 */}
<div className="mt-5 flex w-full justify-center gap-2">
  {carouselItems.slice(0, 4).map((item, index) => (
    <button
      key={item.id}
      onClick={() => handleDotClick(index)}
      aria-label={`Go to slide ${index + 1}`}
      className={`h-2 w-2 rounded-full transition-all duration-300 ${
        currentIndex === index
          ? "scale-125 bg-blue-500"
          : "bg-white hover:bg-white/80"
      }`}
    />
  ))}
</div>

    </div>
  );
};

export default Carousel;
