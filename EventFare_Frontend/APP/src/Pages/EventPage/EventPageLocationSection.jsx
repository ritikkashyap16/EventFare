import { useContext } from "react";
import { EventContext } from "./EventPageProvider.jsx";
import {
  PlaceOutlinedIcon,
  DirectionsWalkIcon,
  TrainIcon,
  LocalParkingIcon,
  RestaurantOutlinedIcon,
  AccessibleOutlinedIcon,
  LocationOnIcon,
  CalendarTodayOutlinedIcon,
  AccessTimeOutlinedIcon,
  TranslateOutlinedIcon,
  TheaterComedyIcon,
  Groups2OutlinedIcon,
  NoAccountsIcon,
  DirectionsIcon,
  DirectionsCarOutlinedIcon,
  LocationOnOutlinedIcon,
} from "./EventIcons.js";


export default function EventPageLocationSection() {
  const { eventData } = useContext(EventContext);

  if (!eventData) return null;

  return (
    <section className="w-full px-[6vw] py-[6vh] bg-black text-white">
      {/* Heading */}
      <div className="flex justify-between items-center mb-[2vh] w-[98%] ">
        <div>
          <h2 className="text-[2vw] font-semibold">Location & Venue</h2>
        </div>

        <button className="text-[#F84464] font-medium hover:underline">
           <LocationOnOutlinedIcon fontSize="small" className="mr-[1px]"/> Get Directions
        </button>
      </div>
 <hr className="mb-2 text-gray-600 h-3"/>
      {/* Content */}
      <div className="flex justify-between">

        {/* LEFT MAP */}
        <div className="relative w-[65%] h-[70vh] rounded-[5px] overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b"
            alt="Venue Map"
            className="w-full h-full object-cover"
          />

          {/* Metro */}
          <div className="absolute top-[15%] left-[18%] flex items-center gap-2 bg-white text-black rounded-full px-3 py-1 shadow-lg">
            <TrainIcon fontSize="small" />
            <span className="text-sm">Metro</span>
          </div>

          {/* Parking */}
          <div className="absolute bottom-[18%] right-[12%] flex items-center gap-2 bg-white text-black rounded-full px-3 py-1 shadow-lg">
            <LocalParkingIcon fontSize="small" />
            <span className="text-sm">Parking</span>
          </div>

          {/* Walking Info */}
          <div className="absolute top-[38%] left-[34%] bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-medium shadow-lg">
            🚶 8 min walk
          </div>

          {/* Venue Card */}
          <div className="absolute bottom-6 left-6 bg-white text-black rounded-xl shadow-xl p-4 w-[320px]">

            <p className="text-xs uppercase text-gray-500 font-medium">
              Event Venue
            </p>

            <h3 className="text-lg font-semibold mt-1">
              {eventData.eventName}
            </h3>

            <div className="flex items-center gap-2 text-gray-600 mt-2">
              <LocationOnIcon fontSize="small" />
              <span className="text-sm">
                DY Patil Stadium, Navi Mumbai
              </span>
            </div>

          </div>
        </div>

      {/* RIGHT CARD */}
{/* ===================== RIGHT CARD ===================== */}
<div className="w-[32%] h-fit bg-[#18181D] border border-[#2B2B35] rounded-[5px] px-8 py-4 flex flex-col">

  {/* ---------- Venue ---------- */}
  <div>
    <h3 className="text-[1.8rem] font-semibold leading-tight">
      {eventData.venue.name}
    </h3>

    <p className="mt-5 text-[0.95rem] leading-7 text-[#9B9BAA]">
      {eventData.venue.address}
    </p>
  </div>

  {/* Divider */}
  <div className="my-8 h-px bg-[#30303A]" />

  {/* ---------- Facilities ---------- */}
  <div className="space-y-5">

    <div className="flex items-start">
      <DirectionsCarOutlinedIcon
        className="text-cyan-400 mt-1 mr-5"
        fontSize="small"
      />

      <p className="w-[120px] text-[#CFCFD6] text-[15px]">
        Parking
      </p>

      <p className="flex-1 text-right text-[15px] text-white leading-6">
        {eventData.venue.facilities.parking}
      </p>
    </div>

    <div className="flex items-start">
      <AccessibleOutlinedIcon
        className="text-cyan-400 mt-1 mr-5"
        fontSize="small"
      />

      <p className="w-[120px] text-[#CFCFD6] text-[15px]">
        Accessibility
      </p>

      <p className="flex-1 text-right text-[15px] text-white leading-6">
        {eventData.venue.facilities.wheelchairAccessibility}
      </p>
    </div>

    <div className="flex items-start">
      <RestaurantOutlinedIcon
        className="text-cyan-400 mt-1 mr-5"
        fontSize="small"
      />

      <p className="w-[120px] text-[#CFCFD6] text-[15px]">
        Food
      </p>

      <p className="flex-1 text-right text-[15px] text-white leading-6">
        {eventData.venue.facilities.food}
      </p>
    </div>

    <div className="flex items-start">
      <PlaceOutlinedIcon
        className="text-cyan-400 mt-1 mr-5"
        fontSize="small"
      />

      <p className="w-[120px] text-[#CFCFD6] text-[15px]">
        Metro
      </p>

      <p className="flex-1 text-right text-[15px] text-white leading-6">
        {eventData.venue.facilities.metroStation}
      </p>
    </div>

  </div>

  {/* Divider */}
  <div className="my-8 h-px bg-[#30303A]" />

  {/* ---------- Event Details ---------- */}
  <div className="space-y-5">

    <div className="flex items-center">
      <CalendarTodayOutlinedIcon
        className="text-[#9B9BAA] mr-5"
        fontSize="small"
      />

      <p className="text-[15px]">
        {eventData.date}
      </p>
    </div>

    <div className="flex items-center">
      <AccessTimeOutlinedIcon
        className="text-[#9B9BAA] mr-5"
        fontSize="small"
      />

      <p className="text-[15px]">
        Show starts at {eventData.time}
      </p>
    </div>

    <div className="flex items-center">
      <Groups2OutlinedIcon
        className="text-[#9B9BAA] mr-5"
        fontSize="small"
      />

      <p className="text-[15px]">
        Age Limit : {eventData.ageLimit}
      </p>
    </div>

    <div className="flex items-center">
      <TranslateOutlinedIcon
        className="text-[#9B9BAA] mr-5"
        fontSize="small"
      />

      <p className="text-[15px]">
        {eventData.language} • {eventData.genre}
      </p>
    </div>

  </div>

  {/* Spacer */}
  <div className="flex-1" />

  {/* ---------- Button ---------- */}
  <button
    onClick={() =>
      window.open(
        eventData.venue.location.googleMapLink,
        "_blank"
      )
    }
    className="mt-8 h-[56px] rounded-xl bg-[#E53935] hover:bg-[#d32f2f] transition-all duration-200 flex items-center justify-center gap-3 font-semibold text-white"
  >
    <LocationOnOutlinedIcon />
    Open in Maps
  </button>

</div>   </div>
    </section>
  );
}
