import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
const FreeTrialBanner = () => {
  const navigate = useNavigate();
  const handleStartTrial = () => {
    navigate("/");
  };
  return (
    <section className="w-full px-[10vw] py-[3vw]">
      <div className="relative mx-auto h-[14vw] min-h-[180px] w-[80vw] overflow-hidden rounded-[0.35vw] bg-[#160707] shadow-[0_0_35px_rgba(0,0,0,0.35)]">
        <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1800&q=85" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/20" />
        <div className="absolute inset-0 bg-red-950/20" />
        <div className="relative z-10 flex h-full w-full items-center justify-between px-[3vw]">
          <div className="max-w-[42vw]">
            <h2 className="text-[2vw] font-semibold leading-tight tracking-[-0.05vw] text-white">Start your free trial today!</h2>
            <p className="mt-[0.8vw] max-w-[40vw] text-[0.65vw] leading-[1.6] text-white/55">This is a clear and concise call to action that encourages users to sign up for a free trial of StreamVibe.</p>
          </div>
          <button type="button" onClick={handleStartTrial} className="flex shrink-0 items-center gap-[0.45vw] rounded-[0.3vw] bg-red-600 px-[1.35vw] py-[0.8vw] text-[0.65vw] font-semibold text-white transition duration-300 hover:bg-red-700 hover:scale-[1.03]">Start a Free Trial<ArrowRight size={14} strokeWidth={2} /></button>
        </div>
      </div>
    </section>
  );
};
export default FreeTrialBanner;