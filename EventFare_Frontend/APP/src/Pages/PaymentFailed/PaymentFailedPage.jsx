import React from "react";
import {
  ArrowLeft,
  ChevronRight,
  UserRound,
  X,
  Copy,
  RotateCcw,
  CreditCard,
  RadioTower,
  Building2,
  Clock3,
} from "lucide-react";

const PaymentFailed = () => {
  return (
    <div className="relative w-[100vw] min-h-[140vh] overflow-x-hidden bg-[#08080d] text-white">
      {/* =========================================
          NAVBAR
      ========================================= */}

      <header className="absolute top-0 left-0 w-[100vw] h-[6.48vh] border-b border-[#16161d] flex items-center justify-between px-[3.499vw] z-30">
        <div className="flex items-center gap-[0.713vw] text-[#68666d]">
          <ArrowLeft size="1.2vw" strokeWidth={1.5} />

          <span className="text-[1.056vw]">
            Back
          </span>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-[0.713vw] text-[0.984vw]">
          <span className="text-[#4f4d54]">
            Ticket
          </span>

          <ChevronRight
            size="0.84vw"
            className="text-[#38373d]"
          />

          <span className="text-[#4f4d54]">
            Checkout
          </span>

          <ChevronRight
            size="0.84vw"
            className="text-[#38373d]"
          />

          <span className="text-[#4f4d54]">
            Payment
          </span>
        </div>

        <div className="flex items-center gap-[1.555vw]">
          <span className="text-[0.984vw] text-[#68666d]">
            Help
          </span>

          <div className="w-[2.4vw] h-[2.4vw] rounded-full border border-[#3d1718] bg-[#191014] flex items-center justify-center">
            <UserRound
              size="1.08vw"
              strokeWidth={1.3}
              className="text-[#b72d29]"
            />
          </div>
        </div>
      </header>

      {/* =========================================
          BACKGROUND GLOW
      ========================================= */}

      <div className="absolute left-1/2 -translate-x-1/2 top-[14.4vh] w-[50.4vw] h-[108vh] bg-[radial-gradient(circle,rgba(112,22,19,0.08),transparent_68%)]" />

      <div className="absolute left-1/2 -translate-x-1/2 top-[21.6vh] w-[43.2vw] h-[102vh] bg-[radial-gradient(circle,rgba(255,255,255,0.018),transparent_65%)]" />

      {/* =========================================
          BROKEN CARD
      ========================================= */}

      <div className="absolute left-1/2 -translate-x-1/2 top-[10.2vh] w-[19.2vw] h-[13.2vh] z-20">

        {/* Confetti */}

        <div className="absolute top-[0.24vh] left-[2.203vw] w-[0.54vw] h-[0.384vh] rounded-[0.12vw] bg-[#c83830] rotate-[-17deg]" />

        <div className="absolute top-[0.84vh] right-[2.074vw] w-[0.3vw] h-[0.3vw] rounded-full bg-[#d63b32]" />

        <div className="absolute top-[2.4vh] right-[5.314vw] w-[0.36vw] h-[0.54vh] bg-[#c8a328] rotate-[7deg]" />

        <div className="absolute bottom-[0.6vh] left-[2.592vw] w-[0.42vw] h-[0.42vw] rounded-full bg-[#c29d25]" />

        <div className="absolute bottom-[0.96vh] right-[0.518vw] w-[0.576vw] h-[0.36vh] rounded-[0.12vw] bg-[#cf382e] rotate-[8deg]" />

        {/* Left Card */}

        <div className="absolute left-[1.037vw] top-[1.44vh] w-[10.68vw] h-[9.12vh] rounded-[0.78vw] border border-[#626578] bg-[#171823] rotate-[-7deg] overflow-hidden shadow-[0_1.44vh_2.4vh_rgba(0,0,0,0.45)]">

          <div className="absolute top-[3.06vh] left-0 w-full h-[1.8vh] bg-[#20212f]" />

          <div className="absolute left-[1.037vw] top-[4.8vh] w-[1.98vw] h-[2.04vh] rounded-[0.24vw] bg-[#a88a35]">

            <div className="absolute inset-[0.24vw] rounded-[0.096vw] border border-[#756129]" />

            <div className="absolute left-[0.456vw] top-0 bottom-0 w-[0.036vw] bg-[#756129]" />

            <div className="absolute left-[0.876vw] top-0 bottom-0 w-[0.036vw] bg-[#756129]" />

            <div className="absolute left-0 right-0 top-[0.66vh] h-[0.036vw] bg-[#756129]" />

            <div className="absolute left-0 right-0 top-[1.26vh] h-[0.036vw] bg-[#756129]" />
          </div>

          <div className="absolute left-[3.953vw] top-[5.46vh] w-[3.24vw] h-[0.42vh] rounded-full bg-[#555767]" />

          <div className="absolute left-[3.9vw] top-[6.24vh] w-[4.08vw] h-[0.336vh] rounded-full bg-[#4a4c59]" />

          <div className="absolute left-[1.037vw] bottom-[1.14vh] w-[2.76vw] h-[0.48vh] rounded-full bg-[#414250]" />
        </div>

        {/* Right Card */}

        <div className="absolute left-[6.739vw] top-[1.5vh] w-[10.68vw] h-[9vh] rounded-[0.78vw] border border-[#757786] bg-[#1a1a28] rotate-[7deg] overflow-hidden shadow-[0_1.44vh_2.4vh_rgba(0,0,0,0.45)]">

          <div className="absolute top-[2.52vh] left-0 w-full h-[2.22vh] bg-[#20212f]" />

          <div className="absolute right-[1.102vw] top-[5.7vh] w-[2.4vw] h-[1.86vh] rounded-[0.24vw] border border-[#32323e] bg-[#242431]" />

          <div className="absolute left-[3.175vw] top-[5.34vh] w-[3.6vw] h-[0.42vh] rounded-full bg-[#585967]" />

          <div className="absolute left-[2.851vw] top-[6.24vh] w-[4.32vw] h-[0.336vh] rounded-full bg-[#484a58]" />
        </div>

        {/* Crack */}

        <div className="absolute left-[9.915vw] top-[0.24vh] w-[0.156vw] h-[10.8vh] bg-[#9e2b27] rotate-[15deg] shadow-[0_0_0.84vw_rgba(198,42,35,0.7)]" />

        <div className="absolute left-[10.562vw] top-[0.36vh] w-[0.096vw] h-[3vh] bg-[#d03830] rotate-[24deg]" />

        <div className="absolute left-[9.785vw] top-[2.88vh] w-[0.096vw] h-[2.4vh] bg-[#d03830] rotate-[-21deg]" />

        <div className="absolute left-[9.59vw] top-[4.98vh] w-[0.096vw] h-[2.16vh] bg-[#d03830] rotate-[13deg]" />

        <div className="absolute left-[10.174vw] top-[6.84vh] w-[0.096vw] h-[2.16vh] bg-[#d03830] rotate-[-18deg]" />

        <div className="absolute left-[9.785vw] top-[8.58vh] w-[0.096vw] h-[1.44vh] bg-[#d03830] rotate-[15deg]" />

        {/* Shadow */}

        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-0.48vh] w-[10.56vw] h-[0.96vh] rounded-full bg-black opacity-80 blur-[0.36vw]" />
      </div>

      {/* =========================================
          MAIN CARD
      ========================================= */}

      <main className="absolute left-1/2 -translate-x-1/2 top-[25vh] w-[28.72vw] min-h-[82.8vh] rounded-[1.32vw] border-[0.12vw] border-[#3c1819] bg-[#101017] shadow-[0_0_3.36vw_rgba(0,0,0,0.72)] z-10 px-[2.786vw] pt-[3.629vh] pb-[4.082vh] mt-[2vh]">

        {/* Top line */}

        <div className="absolute top-0 left-0 right-0 h-[0.456vh] rounded-t-[1.32vw] bg-[#a92a24]" />

        {/* =========================================
            INTERNAL CONTENT
        ========================================= */}

        <div className="w-full flex flex-col items-center">

          {/* Error Icon */}

          <div className="relative w-[6.96vw] h-[6.96vw] shrink-0">

            <div className="absolute inset-0 rounded-full border-[0.084vw] border-[#6e201d] opacity-70" />

            <div className="absolute inset-[0.54vw] rounded-full border-[0.084vw] border-[#81241f] opacity-70" />

            <div className="absolute inset-[1.08vw] rounded-full bg-[#b92f28] shadow-[0_0_2.16vw_rgba(196,45,38,0.45)] flex items-center justify-center">
              <X
                size="1.68vw"
                strokeWidth={2.4}
                className="text-white"
              />
            </div>
          </div>

          {/* Heading */}

          <h1 className="mt-[2.333vh] text-center text-[1.74vw] leading-[2.4vh] font-bold tracking-[-0.048vw] text-[#f0eef0] mb-[2.722vh]">
            Payment Failed
          </h1>

          {/* Description */}

          <div className="mt-[1.037vh] text-center">

            <p className="text-[0.9vw] leading-[1.74vh] text-[#77757b]">
              Looks like your payment didn't go through.
            </p>

            <p className="text-[0.9vw] leading-[1.74vh] text-[#77757b]">
              Your account has not been charged.
            </p>

          </div>

          {/* =========================================
              REASONS
          ========================================= */}

          <div className="w-full mt-[3.629vh]">

            <p className="text-[0.744vw] font-bold tracking-[0.096vw] text-[#4e4c52] mb-[1.361vh]">
              POSSIBLE REASONS
            </p>

            <div className="w-full flex gap-[0.842vw]">

              <div className="flex-1 min-w-0 h-[4.44vh] rounded-[0.66vw] border border-[#3d1b1e] bg-[#171117] flex items-center px-[0.842vw] gap-[0.583vw]">

                <CreditCard
                  size="1.08vw"
                  strokeWidth={1.5}
                  className="text-[#cac6a3] shrink-0"
                />

                <span className="text-[0.744vw] text-[#77747a] whitespace-nowrap">
                  Incorrect card details
                </span>

              </div>

              <div className="w-[10.44vw] shrink-0 h-[4.44vh] rounded-[0.66vw] border border-[#3d1b1e] bg-[#171117] flex items-center px-[0.842vw] gap-[0.583vw]">

                <RadioTower
                  size="1.08vw"
                  strokeWidth={1.5}
                  className="text-[#cac7af] shrink-0"
                />

                <span className="text-[0.744vw] text-[#77747a] whitespace-nowrap">
                  Network issue
                </span>

              </div>

            </div>

            <div className="w-full flex gap-[0.842vw] mt-[0.931vh]">

              <div className="w-[10.56vw] shrink-0 h-[4.44vh] rounded-[0.66vw] border border-[#3d1b1e] bg-[#171117] flex items-center px-[0.842vw] gap-[0.583vw]">

                <Building2
                  size="1.08vw"
                  strokeWidth={1.5}
                  className="text-[#cac6a3] shrink-0"
                />

                <span className="text-[0.744vw] text-[#77747a] whitespace-nowrap">
                  Bank declined
                </span>

              </div>

              <div className="w-[11.22vw] shrink-0 h-[4.44vh] rounded-[0.66vw] border border-[#3d1b1e] bg-[#171117] flex items-center px-[0.842vw] gap-[0.583vw]">

                <Clock3
                  size="1.08vw"
                  strokeWidth={1.5}
                  className="text-[#cac6a3] shrink-0"
                />

                <span className="text-[0.744vw] text-[#77747a] whitespace-nowrap">
                  Session expired
                </span>

              </div>

            </div>
          </div>

          {/* =========================================
              DETAILS BOX
          ========================================= */}

          <div className="w-full h-[20.4vh] mt-[3.578vh] rounded-[1.2vw] border border-[#28282e] bg-[#131319] px-[1.426vw] flex flex-col">

            {/* Event */}

            <div className="flex-1 flex items-center justify-between">

              <span className="text-[0.888vw] text-[#77757b]">
                Event
              </span>

              <span className="text-[0.84vw] font-bold text-[#eeeef0]">
                Samay Raina Unfiltered
              </span>

            </div>

            <div className="w-full h-[0.096vh] bg-[#29282e] shrink-0" />

            {/* Date */}

            <div className="flex-1 flex items-center justify-between">

              <span className="text-[0.888vw] text-[#77757b]">
                Date
              </span>

              <span className="text-[0.84vw] font-bold text-[#eeeef0]">
                August 25, 2025
              </span>

            </div>

            <div className="w-full h-[0.096vh] bg-[#29282e] shrink-0" />

            {/* Amount */}

            <div className="flex-1 flex items-center justify-between">

              <span className="text-[0.888vw] text-[#77757b]">
                Amount
              </span>

              <span className="text-[0.864vw] font-bold text-[#dcae25]">
                ₹4,097
              </span>

            </div>

            <div className="w-full h-[0.096vh] bg-[#29282e] shrink-0" />

            {/* Booking */}

            <div className="flex-1 flex items-center justify-between">

              <span className="text-[0.888vw] text-[#77757b]">
                Booking ID
              </span>

              <div className="flex items-center gap-[0.583vw]">

                <span className="text-[0.816vw] font-bold text-[#dcae25]">
                  TC2024-AB123456
                </span>

                <Copy
                  size="0.9vw"
                  strokeWidth={1.5}
                  className="text-[#dcae25]"
                />

              </div>

            </div>
          </div>

          {/* =========================================
              RETRY
          ========================================= */}
<button className="w-full h-[5.22vh] mt-[3.15vh] rounded-[1.08vw] bg-[#c7332a] shadow-[0_0_1.8vw_rgba(200,50,41,0.25)] flex items-center justify-center gap-[0.583vw] transition-all duration-200 hover:bg-[#df3b32] hover:shadow-[0_0_2.2vw_rgba(200,50,41,0.45)] hover:scale-[1.02]">

  <RotateCcw
    size="1.02vw"
    strokeWidth={2}
    className="transition-transform duration-300 group-hover:rotate-180"
  />

  <span className="text-[0.864vw] font-bold">
    Retry Payment
  </span>

</button>

{/* =========================================
    ANOTHER METHOD
========================================= */}

<button className="w-full h-[5.22vh] mt-[1.26vh] rounded-[1.08vw] border border-[#292930] bg-[#17171d] flex items-center justify-center transition-all duration-200 hover:bg-[#211d21] hover:border-[#5a3032] hover:text-white hover:shadow-[0_0_1.5vw_rgba(200,50,41,0.18)] hover:scale-[1.02]">

  <span className="text-[0.816vw] font-bold text-[#817e85] transition-colors duration-200 hover:text-[#d7d3d5]">
    Choose Another Payment Method
  </span>

</button>

        </div>
      </main>

      {/* =========================================
          SUPPORT
      ========================================= */}

      <div className="absolute top-[125vh] left-0 right-0 text-center">

        <span className="text-[0.816vw] text-[#5d5b61]">
          Need help?{" "}
        </span>

        <span className="text-[0.816vw] text-[#c8322a]">
          Contact our support team
        </span>

      </div>

      {/* =========================================
          NOTE
      ========================================= */}

      <div className="absolute top-[132vh] left-[20vw] right-[20vw] text-center">

        <p className="text-[0.744vw] leading-[1.44vh] text-[#525057]">

          <span className="font-bold text-[#67646b]">
            Note:
          </span>{" "}

          By using www.eventsfare.com, you fully accept the{" "}

          <span className="text-[#9b2927]">
            Privacy Policy
          </span>

          . By clicking Proceed, you agree to the terms and
          conditions.

        </p>

      </div>
    </div>
  );
};

export default PaymentFailed;