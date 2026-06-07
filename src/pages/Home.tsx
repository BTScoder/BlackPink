function Home() {
  const members = [
    {
      name: "Kim Jisoo",
      position: "Leader",
      image: "/jisoo.jpeg",
    },
    {
      name: "Jennie Kim",
      position: "Main Rapper, Vocalist",
      image: "/jennie.jpeg",
    },
    {
      name: "Roseanne Park",
      position: "Main Vocalist",
      image: "/rose.jpeg",
    },
    {
      name: "Lisa Manoban",
      position: "Main Dancer, Lead Rapper, Vocalist",
      image: "/lisa.jpeg",
    },
  ];
  return (
    <>
      <section className="">
        {/* Hero */}
        <div className="grid min-h-screen lg:grid lg:grid-cols-2">
          <div className="relative flex h-full items-center justify-center bg-black px-4">
            <nav className="absolute top-6 left-5">
              <div className="border-pink font-logo text-pink inline-block border-3 p-2 text-2xl font-extrabold tracking-wider uppercase">
                BLAↄKPIИK
              </div>
            </nav>
            <div className="text-pink font-logo text-center text-6xl font-extrabold tracking-wider uppercase">
              BLAↄK
            </div>
          </div>
          <div className="bg-pink flex h-full items-center justify-center">
            <div className="flex flex-col items-end text-center">
              <span className="font-logo text-6xl font-extrabold tracking-wider text-black uppercase">
                PIИK
              </span>
              <p className="mt-4 inline-block text-sm text-black italic">
                ...in your area
              </p>
            </div>
          </div>
        </div>

        <section className="mt-20 px-5 py-10 lg:px-10">
          <h2 className="text-3xl font-bold tracking-wider uppercase">
            Members
          </h2>
          <div className="mt-10 space-y-10 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">
            {members.map((member, index) => (
              <div className="flex items-center gap-10" key={index}>
                {/* pic */}
                <div className="hover:border-pink group inline-block rounded-full border-10 border-transparent transition duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-30 w-30 rounded-full object-cover object-top-left transition-all duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="space-y-5">
                  <p className="font-logo text-sm uppercase">{member.name}</p>
                  <p className="gap-3 text-sm font-semibold">
                    <div className="flex flex-wrap items-center gap-3">
                      {member.position.split(", ").map((pos, idx) => (
                        <span
                          key={idx}
                          className="inline-block rounded-full bg-gray-200 px-4 py-1 text-xs font-light"
                        >
                          {pos}
                        </span>
                      ))}
                    </div>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}

export default Home;
