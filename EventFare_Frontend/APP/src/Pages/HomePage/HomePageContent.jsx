import Carousel from "./Corousal";
import { useHomePage } from "./HomePageContext";
import Categories from "./Categories";
import MovieSelection from "./MovieSelectionPage";
import SpecialEventsSection from "./SpecialOffers";
import UpcomingMovies from './Upcoming'
import GenreBased from './GenreBasedMovies'
import LastSections from './lastSections'
import StartTrail from './StartTrail'
import Footer from '../../components/Footer/Footer'
const HomePageContent = () => {
  const { carouselItems, currentCarouselItem, loading } = useHomePage();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        Loading...
      </div>
    );
  }

  if (!carouselItems.length) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        No data available
      </div>
    );
  }

  return (
    <main className="bg-black">
      {/* The changing swiper image is intentionally limited to this top area. */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={currentCarouselItem.imageUrl}
            alt=""
            className="h-full w-full scale-105 object-cover blur-lg"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black" />
        </div>

        <div className="relative z-10 pb-10 mt-[15vh]">
          <section className="mx-auto m-10 flex h-[25vh] w-[40vw] flex-col items-center justify-center pt-5 pb-5 text-center text-white">
            <h1 className="max-w-[45vw] text-3xl font-extrabold leading-tight">
              Where Music Takes The
              <br />
              Center Stage
            </h1>

            <p className="mt-4 max-w-[42vw] text-xs font-bold leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Nullam sagittis sollicitudin dui, quis consequat arcu
              interdum id. Vivamus efficitur ante id sem bibendum
              dignissim
            </p>
          </section>

          <section className="mt-8 flex w-full justify-center sm:mt-10">
            <Carousel />
          </section>
        </div>
      </section>

      <section className="flex w-full justify-center bg-black py-8 sm:py-10">
        <Categories />
      </section>

      <section className="flex w-full justify-center bg-black">
        <MovieSelection />
      </section>
      <section className="flex w-full justify-center bg-black">
        <SpecialEventsSection />
      </section>
      <section className="flex w-full justify-center bg-black">
        <UpcomingMovies />
      </section>
      <section className="flex w-full justify-center bg-black">
        <GenreBased />
      </section>
      <section className="flex w-full justify-center bg-black">
        <LastSections />
      </section>
      <section className="flex w-full justify-center bg-black">
        <StartTrail />
      </section>
      <section className="flex w-full justify-center bg-black">
        <Footer/>
      </section>
    </main>
  );
};

export default HomePageContent;
