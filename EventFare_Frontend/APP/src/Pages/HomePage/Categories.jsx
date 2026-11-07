import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useHomePage } from "./HomePageContext";

const GAP = 22;
const CategoryCard = ({ category }) => (
  <Link
    to={`/in-theatres?genre=${encodeURIComponent(category.name)}`}
    className="block h-full cursor-pointer no-underline transition hover:scale-[1.02]"
  >
    <div className="h-full rounded-[7px] border border-white/10 bg-[#191919] p-4 xl:p-[23px]">
      <div className="grid grid-cols-2 gap-[5px]">
        {category.images.map((image, index) => (
          <div
            key={index}
            className="relative aspect-[182/192] overflow-hidden rounded-[7px] bg-neutral-800"
          >
            {image && (
              <img
                src={image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <h3 className="text-[14px] font-medium text-white">{category.name}</h3>
        <ArrowRight size={20} strokeWidth={1.8} className="text-white" />
      </div>
    </div>
  </Link>
);

const ScrollButtons = ({ currentPage, totalPages, onPrev, onNext }) => (
  <div className="flex h-[67px] shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-[#181818] px-3">
    <button
      type="button"
      onClick={onPrev}
      disabled={currentPage === 0}
      aria-label="Previous categories"
      className="flex h-[43px] w-[43px] cursor-pointer items-center justify-center rounded-lg border-0 bg-[#222222] text-white transition hover:bg-[#292929] disabled:cursor-not-allowed disabled:opacity-40"
    >
      <ArrowLeft size={21} strokeWidth={1.8} />
    </button>

    <div className="flex items-center gap-[5px]" aria-hidden="true">
      {Array.from({ length: totalPages }).map((_, index) => (
        <span
          key={index}
          className={`h-[4px] w-[16px] rounded-full transition-colors duration-300 ${
            index === currentPage ? "bg-red-500" : "bg-[#444444]"
          }`}
        />
      ))}
    </div>

    <button
      type="button"
      onClick={onNext}
      disabled={currentPage >= totalPages - 1}
      aria-label="Next categories"
      className="flex h-[43px] w-[43px] cursor-pointer items-center justify-center rounded-lg border-0 bg-[#222222] text-white transition hover:bg-[#292929] disabled:cursor-not-allowed disabled:opacity-40"
    >
      <ArrowRight size={21} strokeWidth={1.8} />
    </button>
  </div>
);

const Categories = () => {
  const { homeData } = useHomePage();
  const categories = homeData?.categories?.items ?? [];

  const trackRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const pageWidth = el.clientWidth + GAP;
    const pages = Math.max(Math.ceil((el.scrollWidth + GAP) / pageWidth - 0.01), 1);
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setTotalPages(pages);
    setCurrentPage(atEnd ? pages - 1 : Math.min(Math.round(el.scrollLeft / pageWidth), pages - 1));
  }, []);

  useEffect(() => {
    measure();
    const el = trackRef.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, categories.length]);

  const goToPage = (page) => {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.min(Math.max(page, 0), totalPages - 1);
    el.scrollTo({ left: next * (el.clientWidth + GAP), behavior: "smooth" });
  };

  if (!categories.length) return null;

  return (
    <section className="mx-auto mt-5 w-[84vw] bg-black py-10">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row">
        <div>
          <h2 className="text-[clamp(1.5rem,2.3vw,2.6rem)] font-bold leading-tight text-white">
            Explore our wide variety of categories
          </h2>
          <p className="mt-3 max-w-[55ch] text-[clamp(0.8rem,1.1vw,1.15rem)] leading-relaxed text-gray-400">
            Whether you're looking for a comedy to make you laugh, a drama to make you think, or a
            documentary to learn something new
          </p>
        </div>

        <ScrollButtons
          currentPage={currentPage}
          totalPages={totalPages}
          onPrev={() => goToPage(currentPage - 1)}
          onNext={() => goToPage(currentPage + 1)}
        />
      </div>

      <div
        ref={trackRef}
        onScroll={measure}
        className="flex snap-x snap-mandatory gap-[22px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => (
          <div
            key={category.id}
            className="shrink-0 basis-[78%] snap-start sm:basis-[calc((100%-22px)/2)] md:basis-[calc((100%-44px)/3)] lg:basis-[calc((100%-66px)/4)] xl:basis-[calc((100%-88px)/5)]"
          >
            <CategoryCard category={category} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
