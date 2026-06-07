import { useState } from "react";
import { motion } from "framer-motion";
import data from "../data/members.json";
import type { Member } from "../types/type";
import Brands from "./Brands";
import Discography from "./Discography";
import {
  // FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaCrown,
  // FaStar,
} from "react-icons/fa";
// import { Flower } from "lucide-react";
function DesktopDetails() {
  // const [current, setCurrent] = useState(0);
  const [currentMusic, setCurrentMusic] = useState("");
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

  const currentMember: Member = data.members[0] as Member;
  console.log(currentMember);
  return (
    <>
      <section className="bg-[#eeeeee] py-10 ps-10">
        <motion.section className="z-0 grid min-h-screen grid-cols-2 gap-6">
          {/* Content Div */}

          <motion.div
            className="px-10 py-30"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-5xl tracking-wider uppercase">
              {currentMember.fullName}
              <span>{currentMember.nationality}</span>
            </p>
            <div className="mt-10 grid grid-cols-2 gap-4">
              {currentMember?.roles?.map((role) => (
                <p
                  className={`inline-flex w-fit rounded-full bg-linear-to-r ${colors[currentMember.id]?.gradientColor} px-5 py-1 text-xs text-gray-200`}
                >
                  {role}
                </p>
              ))}
              {/* <p className="inline-flex w-fit rounded-full bg-linear-to-r from-black to-purple-200 px-5 py-1 text-xs text-gray-200">
                Main Dancer
              </p>
              <p className="inline-flex w-fit rounded-full bg-linear-to-r from-black to-purple-200 px-5 py-1 text-xs text-gray-200">
                Lead Rapper
              </p>
              <p className="inline-flex w-fit rounded-full bg-linear-to-r from-black to-purple-200 px-5 py-1 text-xs text-gray-200">
                Sub Vocalist
              </p> */}
            </div>
            <div className="mt-10 flex items-center gap-20 text-sm">
              <div className="flex flex-col items-start gap-4">
                <span className="tracking-wide uppercase">Birthday:</span>
                <span className="text-sm font-bold">
                  {currentMember.birthDate} [29]
                </span>
              </div>
              <div className="flex flex-col items-start gap-4">
                <span className="tracking-wide uppercase">Debut:</span>
                <span className="text-sm font-bold">{currentMember.debut}</span>
              </div>
            </div>
            <hr className="mt-10" />
            <div className="mt-10 space-y-4">
              <p className="text-sm italic">{currentMember.quote}</p>
              <p className="text-sm leading-loose font-light tracking-wide">
                {currentMember.overview}
              </p>
            </div>
          </motion.div>

          {/* Img Div */}
          <div className="p-10">
            <div
              className={`relative h-full w-full rounded-2xl bg-linear-to-tr ${colors[currentMember.id]?.gradientColor}`}
            >
              <div className="absolute -top-4 -right-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#eeeeee]">
                {/* <FaStar size={60} color="#FFEA00" className="" /> */}
                {/* <Flower className="h-10 w-10 text-purple-500" /> */}
                <FaCrown size={60} color="red" />
              </div>
              <div className="absolute -bottom-4 -left-8 z-99 flex h-40 w-20 flex-col items-center justify-center gap-4 rounded-full bg-[#eeeeee]">
                <FaTwitter size={30} color="#000000" className="" />
                <FaInstagram size={30} color="#000000" className="" />
                <FaYoutube size={30} color="#000000" className="" />
              </div>
              <div className="absolute top-1/2 left-1/2 h-100 w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-2xl">
                <img
                  src={currentMember.images.profile}
                  alt=""
                  className="h-full w-full rounded-2xl object-cover"
                />
              </div>

              <button
                className={`absolute right-4 bottom-4 rounded-2xl border-b-4 border-gray-900 bg-black px-5 py-3 text-sm font-semibold ${colors[currentMember.id]?.color}`}
              >
                {" "}
                Listen Now
              </button>
            </div>
          </div>
        </motion.section>
        {/* Discography */}
        <section className="my-10">
          <Discography
            data={currentMember.albums[0]}
            // setCurrentMusic={setCurrentMusic}
          />
        </section>

        {/* Brand Section */}
        <section className="my-10">
          <h2 className="font-logo text-5xl font-semibold tracking-wider">
            Brands
          </h2>
          <div className="mt-20">
            <Brands />
          </div>
        </section>
      </section>
    </>
  );
}

export default DesktopDetails;
