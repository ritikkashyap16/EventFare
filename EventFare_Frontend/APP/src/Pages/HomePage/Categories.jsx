import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useHomePage } from "./HomePageContext";

// =====================================================
// CATEGORY CARD
// =====================================================

const CategoryCard = ({ category }) => {
  return (
    <div className="h-[264px] w-[228px] shrink-0 rounded-[7px] border border-white/10 bg-[#191919] p-[23px]">

      {/* IMAGE GRID */}
      <div className="grid h-[192px] grid-cols-2 gap-[5px]">
        {category.images.map((image, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-[7px]"
          >
            <img
              src={image}
              alt=""
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
        ))}
      </div>

      {/* CARD FOOTER */}
      <div className="mt-3 flex items-center justify-between">
        <h3 className="text-[14px] font-medium text-white">
          {category.name}
        </h3>

        <ArrowRight
          size={20}
          strokeWidth={1.8}
          className="text-white"
        />
      </div>

    </div>
  );
};


// =====================================================
// SCROLL BUTTONS
// =====================================================

const ScrollButtons = ({
  currentPage,
  setCurrentPage,
  totalPages,
}) => {

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentPage((prev) =>
      Math.min(prev + 1, totalPages - 1)
    );
  };

  return (
    <div className="flex h-[67px] items-center gap-3 rounded-xl border border-white/10 bg-[#181818] px-3">

      {/* LEFT BUTTON */}
      <button
        onClick={handlePrevious}
        disabled={currentPage === 0}
        className="flex h-[43px] w-[43px] items-center justify-center rounded-lg bg-[#222222] text-white transition hover:bg-[#292929] disabled:opacity-40"
      >
        <ArrowLeft size={21} strokeWidth={1.8} />
      </button>


      {/* EXACTLY 4 RED INDICATORS */}
      <div className="flex items-center gap-[5px]">

        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className={`h-[4px] w-[16px] rounded-full transition-all duration-300 ${
              index === currentPage
                ? "bg-red-500"
                : "bg-[#444444]"
            }`}
          />
        ))}

      </div>


      {/* RIGHT BUTTON */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages - 1}
        className="flex h-[43px] w-[43px] items-center justify-center rounded-lg bg-[#222222] text-white transition hover:bg-[#292929] disabled:opacity-40"
      >
        <ArrowRight size={21} strokeWidth={1.8} />
      </button>

    </div>
  );
};


// =====================================================
// MAIN COMPONENT
// =====================================================

const Categories = () => {

  const [currentPage, setCurrentPage] = useState(0);
  const { homeData } = useHomePage();
  const categories = homeData?.categories?.items ?? [];

  // 5 cards visible
  const cardsPerPage = 5;

  const totalPages = Math.max(
    Math.ceil(categories.length / cardsPerPage),
    1
  );


  return (
    <section className="mx-auto w-[80vw] bg-black py-10 mt-5">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="mb-14 flex items-start justify-between">

        {/* LEFT */}
        <div>
          <h2 className="text-[26px] font-bold leading-tight text-white">
            Explore our wide variety of categories
          </h2>

          <p className="mt-3 max-w-[550px] text-[12px] leading-relaxed text-gray-400">
            Whether you're looking for a comedy to make you laugh,
            a drama to make you think, or a documentary to learn
            something new
          </p>
        </div>


        {/* RIGHT */}
        <ScrollButtons
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />

      </div>


      {/* =================================================
          CARDS
      ================================================= */}

      <div className="flex gap-[22px] overflow-hidden">

        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
          />
        ))}

      </div>

    </section>
  );
};

export default Categories;
