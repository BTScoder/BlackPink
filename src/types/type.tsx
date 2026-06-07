export type Member = {
  id: MemberId;
  stageName: string;
  fullName: string;
  nationality: string;
  birthDate: string;
  debut: string;
  roles: string[];
  quote: string;
  overview: string;
  albums: Album[];
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
  };
  icon: {
    name: string;
    library: string;
  };
  images: {
    profile: string;
    // album: string;
    banner: string;
  };
  socials: {
    instagram: string;
    youtube: string;
    twitter: string;
  };
};

export type Track = {
  number: number;
  title: string;
  duration: string;
  music: string;
};

export type Album = {
  name: string;
  year: string;
  theme: string;
  trackCount: number;
  duration: string;
  spotifyUrl: string;
  featuredQuote: string;
  image: string;
  tracks: Track[];
};

export type MemberId = "jennie" | "jisoo" | "rose" | "lisa";
