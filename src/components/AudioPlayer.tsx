import { useEffect, useRef } from "react";
function AudioPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current && src) {
      audioRef.current.load();
      audioRef.current.play();
    }
  }, [src]);
  return <audio ref={audioRef} src={src} controls />;
}

export default AudioPlayer;
