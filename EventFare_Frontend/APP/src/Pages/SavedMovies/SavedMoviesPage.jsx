import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, X } from "lucide-react";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import { getList, removeSaved, subscribeLists } from "../../utils/listStorage.js";

const PAGE_SIZE = 10;

export default function SavedMoviesPage({ type, title, subtitle }) {
  const navigate = useNavigate();
  const [movies, setMovies] = useState(() => getList(type));
  const [category, setCategory] = useState("All");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => subscribeLists(() => setMovies(getList(type))), [type]);

  const categories = useMemo(() => ["All", ...new Set(movies.map((m) => m.genre).filter(Boolean))], [movies]);
  const filtered = category === "All" ? movies : movies.filter((m) => m.genre === category);
  const shown = filtered.slice(0, visible);

  const openMovie = (movie) => navigate(`/movie/${movie.slug || movie.id}`);

  return (
    <div className="min-h-screen w-full bg-[#000109] text-white">
      <Navbar />

      <main className="mx-auto w-[88vw] max-w-[1400px] pb-24 pt-[150px]">
        <h1 className="m-0 text-[56px] font-bold leading-none">{title}</h1>
        <p className="mt-4 mb-0 max-w-[740px] text-[20px] leading-[1.15] text-[#b5b5c0]">{subtitle}</p>

        <div className="relative mt-12 w-[176px]">
          <button
            type="button"
            onClick={() => setCategoryOpen((v) => !v)}
            className="flex h-[46px] w-full cursor-pointer items-center justify-between border border-[#8c8c9a] bg-transparent px-5 text-[16px] font-semibold text-white"
          >
            {category === "All" ? "Category" : category}
            <ChevronDown size={18} />
          </button>

          {categoryOpen && (
            <div className="absolute left-0 top-full z-20 mt-1 w-full border border-[#3b3b46] bg-[#121218]">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCategory(c);
                    setCategoryOpen(false);
                    setVisible(PAGE_SIZE);
                  }}
                  className="block w-full cursor-pointer border-0 bg-transparent px-5 py-2 text-left text-[14px] text-white hover:bg-white/10"
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {shown.length === 0 ? (
          <p className="mt-20 text-center text-[16px] text-[#8c8c9a]">Nothing here yet.</p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-14 md:grid-cols-3 lg:grid-cols-5">
            {shown.map((movie) => (
              <div key={movie.id} className="flex flex-col">
                <div className="relative aspect-[257/330] w-full overflow-hidden bg-[#121218]">
                  {movie.poster && <img src={movie.poster} alt={movie.title} className="h-full w-full object-cover" />}

                  {movie.isNew && (
                    <span className="absolute left-0 top-0 bg-[#D01F1F] px-2 py-[3px] text-[11px] font-bold">
                      New Release
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => removeSaved(type, movie.id)}
                    aria-label="Remove"
                    className="absolute right-2 top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 bg-black/70 text-white hover:bg-black"
                  >
                    <X size={14} />
                  </button>
                </div>

                <h3 className="mt-4 mb-0 truncate text-[20px] font-bold uppercase">{movie.title}</h3>
                <p className="mt-3 mb-0 text-[13px] leading-[1.45] text-[#b5b5c0]">
                  {movie.language}
                  <br />
                  {movie.genre}
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => openMovie(movie)}
                    className="h-10 w-[40%] cursor-pointer rounded-[2px] border border-[#D01F1F] bg-[#D01F1F] text-[12px] font-bold text-white hover:brightness-110"
                  >
                    BOOK
                  </button>
                  <button
                    type="button"
                    onClick={() => openMovie(movie)}
                    className="h-10 flex-1 cursor-pointer rounded-[2px] border border-[#D01F1F] bg-transparent text-[12px] font-bold text-white hover:bg-white/10"
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filtered.length > 0 && (
          <div className="mt-14 flex flex-col items-center">
            {visible < filtered.length && (
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="h-[46px] w-[168px] cursor-pointer rounded-[4px] border-2 border-white bg-black text-[15px] font-bold text-white hover:bg-white/10"
              >
                Load more
              </button>
            )}
            <p className="mt-3 mb-0 text-[13px] text-[#b5b5c0]">
              Showing {shown.length} of {filtered.length} movies
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}