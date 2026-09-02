import { useEffect, useState } from "react";
import { fetchHomePageData } from "./HomePage_data";
import { HomePageContext } from "./HomePageContext";

const HomePageProvider = ({ children }) => {
  const [homeData, setHomeData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const carouselItems = homeData?.carousel?.items ?? [];
  const currentCarouselItem = carouselItems[currentIndex] ?? null;

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      const data = await fetchHomePageData();

      if (isMounted) {
        setHomeData(data);
        setCurrentIndex(0);
        setLoading(false);
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <HomePageContext.Provider
      value={{
        homeData,
        carouselItems,
        currentIndex,
        currentCarouselItem,
        setCurrentIndex,
        loading,
      }}
    >
      {children}
    </HomePageContext.Provider>
  );
};

export default HomePageProvider;
