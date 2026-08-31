export interface Hero {
  key: string;
  name: string;
  portrait: string;
  role: string;
  subrole: string;
  gamemodes: string[];
}

export interface HeroAbilityVideoLink {
  mp4: string;
  webm: string;
}

export interface HeroAbilityVideo {
  thumbnail: string;
  link: HeroAbilityVideoLink;
}
export interface HeroAbility {
  name: string;
  description: string;
  icon: string;
  video: HeroAbilityVideo;
}

export interface HeroDetails {
  name: string;
  description: string;
  portrait: string;
  role: string;
  subrole: string;
  location: string;
  age: number | null;
  birthday: string | null;
  abilities: HeroAbility[];
}