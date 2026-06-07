import { useState, useRef, useEffect } from "react";

// Shape based on your JSON structure
type Track = {
  number: number;
  title: string;
  duration: string;
  previewUrl?: string;
};

type Album = {
  name: string;
  year: string;
  trackCount: number;
  duration: string;
  spotifyUrl: string;
  featuredQuote: string;
  image: string;
  tracks: Track[];
};

type Member = {
  stageName: string;
  albums: Album[];
  colors: {
    primary: string;
  };
};

// ------- Mobile Discography Component -------
export default function DiscographyMobile({ member }: { member: Member }) {
  const album = member.albums[0];
  const [activeTrack, setActiveTrack] = useState<Track | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioRef.current || !activeTrack?.previewUrl) return;
    audioRef.current.load();
    audioRef.current.play().catch(() => {});
  }, [activeTrack]);

  return (
    <section className="min-h-screen bg-white px-4 py-6">
      {/* Page Title */}
      <h1 className="mb-10 text-3xl font-bold tracking-wide">Discography </h1>

      {/* Album Card */}
      <div className="my-6 overflow-hidden">
        {/* Album cover — full width on mobile */}
        <div className="relative z-10 mx-auto mb-10 h-70 w-70 overflow-visible rounded-lg">
          <div className="h-full w-full">
            <div className="absolute top-0 left-0 h-full w-full bg-black/40"></div>
            <img
              src={album?.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute top-5 -right-15 -z-10 h-55 w-55">
            <img src="/record.png" alt="" className="" />
          </div>
        </div>

        {/* Album Info */}
        <div className="p-4">
          <h2 className="text-2xl font-bold">{album.name}</h2>

          {/* Meta row */}
          <div className="mt-1 flex items-center gap-3 text-sm text-gray-400">
            <span>{album.year}</span>
            <span className="h-1 w-1 rounded-full bg-gray-300" />
            <span>{album.trackCount} tracks</span>
            <span className="h-1 w-1 rounded-full bg-gray-300" />
            <span>{album.duration}</span>
          </div>

          {/* Spotify link */}
          <a
            href={album.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-gray-800 transition-opacity hover:opacity-70"
          >
            <svg
              className="h-4 w-4 text-green-500"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
            Listen on Spotify
          </a>

          {/* Featured quote */}
          <p className="mt-4 text-xs leading-relaxed text-gray-500 italic">
            {album.featuredQuote}
          </p>
        </div>
      </div>

      {/* Audio player — only shows if a track is selected */}
      {activeTrack?.previewUrl && (
        <div className="fixed right-0 bottom-0 left-0 z-50 flex items-center gap-3 border-t border-gray-100 bg-white/90 px-4 py-3 backdrop-blur-md">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-gray-400">Now playing</p>
            <p className="truncate text-sm font-medium text-gray-900">
              {activeTrack.title}
            </p>
          </div>
          <audio
            ref={audioRef}
            src={activeTrack.previewUrl}
            controls
            className="h-8 w-36"
          />
        </div>
      )}

      {/* Tracklist */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
        <div className="border-b border-gray-100 px-4 py-3">
          <h3 className="text-sm font-semibold tracking-widest text-gray-500 uppercase">
            Tracklist
          </h3>
        </div>

        <ul>
          {album.tracks.map((track, index) => {
            const isActive = activeTrack?.number === track.number;
            return (
              <li
                key={track.number}
                onClick={() => track.previewUrl && setActiveTrack(track)}
                className={`flex items-center gap-3 border-b border-gray-100 px-4 py-3 transition-colors last:border-b-0 ${track.previewUrl ? "cursor-pointer active:bg-gray-100" : ""} ${isActive ? "bg-gray-100" : ""} `}
              >
                {/* Track number or playing indicator */}
                <span
                  className="w-5 shrink-0 text-right text-xs"
                  style={{
                    color: isActive ? member.colors.primary : "#9ca3af",
                  }}
                >
                  {isActive ? "▶" : track.number}
                </span>

                {/* Title */}
                <span
                  className={`flex-1 truncate text-sm ${isActive ? "font-medium" : "text-gray-800"}`}
                  style={{
                    color: isActive ? member.colors.primary : undefined,
                  }}
                >
                  {track.title}
                </span>

                {/* Duration */}
                <span className="shrink-0 text-xs text-gray-400">
                  {track.duration}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Bottom padding so last track isn't hidden by the fixed player */}
      {activeTrack?.previewUrl && <div className="h-20" />}
    </section>
  );
}
