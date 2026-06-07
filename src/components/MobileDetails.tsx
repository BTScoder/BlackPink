import type { Member } from "../types/type";
import data from "../data/members.json";
// import MobileDiscography from "./MobileDiscography";
import Discography from "./Discography";

function MobileDetails() {
  const colors = {
    jennie: {
      gradientColor: "from-black to-red-400",
      color: "text-red-500",
    },
    jisoo: {
      gradientColor: "from-black to-purple-200",
      color: "text-purple-500",
    },
    rose: {
      gradientColor: "from-black to-pink-200",
      color: "text-pink-200",
    },
    lisa: {
      gradientColor: "from-black to-yellow-400",
      color: "text-yellow-400",
    },
  };

  const currentMember: Member = data.members[3] as Member;
  console.log(currentMember);
  return (
    <>
      <section>
        <div className="relative h-100 w-full bg-linear-to-r from-black to-yellow-700/80">
          {/* <div className="absolute inset-0 bg-black/10 backdrop-blur-3xl" /> */}
          <div className="custom-shape-divider-bottom-1779750856 z-90">
            <svg
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
            >
              <path
                d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
                className="shape-fill"
              ></path>
            </svg>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <img
              src="/background/lisa-2.jpg"
              alt=""
              className="h-75 w-auto object-cover"
            />
          </div>
        </div>
        <div className="min-h-screen px-6">
          <p className="text-3xl font-light uppercase">
            {currentMember.fullName}
          </p>
          <div className="mt-6 space-y-2">
            {/* <p className="text-xs font-light italic">...Main Dancer</p>
            <p className="text-xs font-light italic">...Lead Rapper</p>
            <p className="text-xs font-light italic">...Sub Vocalist</p>
            <p className="text-xs font-light italic">...Soloist</p>
            <p className="text-xs font-light italic">...CEO of LLOUD</p> */}
            {currentMember?.roles?.map((role) => (
              <p className="text-xs font-light italic">...{role}</p>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-light uppercase">Age</p>
              <p className="text-sm font-semibold">29</p>
            </div>
            <div>
              <p className="text-sm font-light uppercase">Birthday</p>
              <p className="text-sm font-semibold">
                {currentMember?.birthDate}
              </p>
            </div>
            <div>
              <p className="text-sm font-light uppercase">Height</p>
              <p className="text-sm font-semibold">166.5 cm (5’5.6″)</p>
            </div>
            <div>
              <p className="text-sm font-light uppercase">Weight</p>
              <p className="text-sm font-semibold">44.7 kg (98.5 lbs)</p>
            </div>
          </div>
          <div className="mt-10 space-y-4">
            <h2 className="text-2xl font-light tracking-wider uppercase">
              Overview
            </h2>
            <p className="text-justify text-sm leading-relaxed font-light">
              {currentMember?.overview}
            </p>
          </div>
        </div>
        <div className="rounded-lg bg-linear-to-br from-black via-zinc-900 to-yellow-900 py-20 text-white lg:text-black">
          {/* <MobileDiscography member={currentMember} /> */}
          <Discography data={currentMember?.albums[0]} />
        </div>
      </section>
    </>
  );
}

export default MobileDetails;
