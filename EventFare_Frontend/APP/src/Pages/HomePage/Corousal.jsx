import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

import { useHomePage } from "./HomePageContext";


const Carousel = () => {
  const { carouselItems, currentIndex, setCurrentIndex } = useHomePage();
  const swiperRef = useRef(null);

  if (!carouselItems.length) return null;

  const dotCount = Math.min(4, carouselItems.length);
  const activeDot = currentIndex % dotCount;
  const handleDotClick = (index) => swiperRef.current?.slideToLoop(index);

  return (
    <div className="relative z-20 w-full">
      <Swiper
        centeredSlides
        slidesPerView="auto"
        spaceBetween={44}
        grabCursor
        loop
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={800}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
        className="w-full"
      >
        {carouselItems.map((item) => (
          <SwiperSlide
            key={item.id}
            className="!h-[48vh] !w-[82vw] overflow-hidden rounded-2xl opacity-60 transition-opacity duration-500 md:!w-[54vw] [&.swiper-slide-active]:opacity-100"
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="h-full w-full object-cover contrast-[1.2] brightness-105"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-5 flex w-full justify-center gap-2">
        {Array.from({ length: dotCount }).map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => handleDotClick(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeDot === index ? "true" : undefined}
            className={`h-2 w-2 cursor-pointer rounded-full border-0 p-0 transition-colors duration-300 ${
              activeDot === index ? "bg-red-600" : "bg-white/90 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;