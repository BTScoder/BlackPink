import { useState } from "react";
import { FaSpotify } from "react-icons/fa";
import type { Album } from "../types/type";
import AudioPlayer from "./AudioPlayer";
function Discography({
  data,
  // setCurrentMusic,
}: {
  data: Album;
  // setCurrentMusic: (music: string) => void;
}) {
  const [currentMusic, setCurrentMusic] = useState("");
  const [title, setTitle] = useState("");
  return (
    <>
      <div className="flex flex-col items-start justify-between px-10 lg:flex-row lg:items-center lg:space-y-0 lg:bg-none">
        <h2 className="font-logo text-4xl font-semibold tracking-wider lg:text-5xl">
          Discography
        </h2>
        <div className="hidden flex-col items-end space-y-3 lg:flex">
          <AudioPlayer src={currentMusic} />
          {title && <p className="text-xs font-light">Now playing: {title}</p>}
        </div>
      </div>
      <section className="">
        <div className="">
          <div className="px-6 py-10 lg:my-0 lg:grid lg:grid-cols-[2fr_1.5fr_1.5fr] lg:items-center lg:gap-8 lg:bg-none">
            {/* CD */}
            <div className="relative z-10 h-80 w-auto overflow-visible rounded-lg lg:h-110 lg:w-100">
              <div className="h-80 w-80 lg:h-full lg:w-full">
                <div className="absolute top-0 left-0 h-80 w-80 bg-black/40 lg:h-full lg:w-full"></div>
                <img
                  src={data?.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute top-5 right-0 -z-10 h-70 w-70 lg:-right-15 lg:h-90 lg:w-90">
                <img
                  src="/record.png"
                  alt=""
                  className="animate-[spin_8s_linear_infinite]"
                />
              </div>
            </div>
            {/* Content */}
            <div className="relative z-0 flex h-full w-full flex-col items-start justify-between px-4 py-10">
              <div className="flex w-full items-center justify-between lg:block">
                <div className="space-y-4">
                  <h2 className="font-logo text-3xl font-bold">{data.name}</h2>
                  <div className="flex items-center gap-4 text-xs font-bold">
                    <p className="text-gray-500">{data.year}</p>
                    <p className="text-gray-500">{data.trackCount} tracks</p>
                    <p className="text-gray-500">{data.duration}</p>
                  </div>
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm font-bold">
                  <FaSpotify
                    color="oklch(55.4% 0.135 66.442)"
                    size={30}
                    className="mb-6 lg:mb-0"
                  />
                  <span className="hidden lg:block">Listen on Spotify</span>
                </p>
              </div>

              <div className="mt-10 text-xs lg:mt-0">
                <p className="text-xs leading-[3] italic">
                  "Gold teeth, sitting on a dash, shes a rockstart"
                </p>
                <p className="mt-6 font-semibold tracking-wider uppercase">
                  "RockStar"
                </p>
              </div>
            </div>
            {/* Tracks */}
            <div className="relative z-0 h-125 w-full scrollbar-thin scrollbar-thumb-gray-900 overflow-y-auto rounded-l-2xl bg-none p-10 px-6 text-xs lg:bg-gray-200 lg:px-15">
              {data?.tracks.map((track) => (
                <div
                  className="mb-3 flex items-center justify-between *:font-light"
                  key={track.number}
                  onClick={() => {
                    setCurrentMusic(track.music || "");
                    setTitle(track.title);
                  }}
                >
                  <div className="flex items-center gap-10">
                    <p className="">{track.number}.</p>
                    <p className="w-20 text-start">{track.title}</p>
                  </div>
                  {/* <p>{track.features || "Solo"}</p> */}
                  <p>{track.duration}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Discography;
