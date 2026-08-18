import { useContext, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  UserRound,
  ShieldCheck,
  Ban,
  Camera,
  Clock,
  Ticket,
} from "./EventIcons.js";

import { EventContext } from "./EventPageProvider.jsx";


export default function EventPolicies() {
  const { eventData } = useContext(EventContext);

  const [openPolicy, setOpenPolicy] = useState(null);

  const policies = eventData.eventPolicies || [];


  const policyIcons = {
    "Age Restriction": UserRound,
    "Security Check": ShieldCheck,
    "Prohibited Items": Ban,
    "Photography": Camera,
    "Late Entry": Clock,
    "Ticket Policy": Ticket,
  };


  return (
    <section className="w-[90vw] px-8 py-10 m-auto mt-5 h-fit">


      {/* Header */}
      <div className="
        flex
        justify-between
        items-center
        mb-3
      ">

        <h2 className="
          text-2xl
          font-semibold
          text-white
        ">
          Event Policy
        </h2>


        <p className="
          text-gray-400
          text-sm
        ">
          Please read policy before booking
        </p>

      </div>

         <hr className=" text-gray-600 h-3 mb-5"/>

      {/* Policies */}
      <div className="grid grid-cols-3 gap-5 items-start">

        {
          policies.map((policy) => {

            const Icon = policyIcons[policy.title];


            return (

              <div
                key={policy.id}
                className="
                  break-inside-avoid
                  mb-5
                  rounded-xl
                  border
                  border-gray-700
                bg-[#141418]
                  overflow-hidden
                "
              >


                {/* Policy Header */}
                <button
                  onClick={() =>
                    setOpenPolicy(
                      openPolicy === policy.id
                        ? null
                        : policy.id
                    )
                  }
                  className="
                    w-full
                    flex
                    items-center
                    justify-between
                    p-5
                    text-white
                    cursor-pointer
                  "
                >

                  <div className="
                    flex
                    items-center
                    gap-3
                  ">

                    {
                      Icon && (
                        <Icon
                          size={20}
                          className="text-red-600"
                        />
                      )
                    }


                    <span>
                      {policy.title}
                    </span>

                  </div>



                  {
                    openPolicy === policy.id
                      ? <ChevronUp size={20}/>
                      : <ChevronDown size={20}/>
                  }


                </button>



                {/* Description */}
                {
                  openPolicy === policy.id && (

                    <div className="
                      px-5
                      pb-5
                      text-gray-400
                      text-sm
                      leading-6
                    ">
                      {policy.description}
                    </div>

                  )
                }


              </div>

            );

          })
        }


      </div>


    </section>
  );
}
