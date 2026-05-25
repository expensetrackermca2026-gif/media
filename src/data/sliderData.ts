export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
}

export const sliderData: Slide[] = [
  {
    id: 1,
    tag: "CREATIVE MEDIA EXPERIENCE",
    title: "CREATIVITY WITHOUT LIMITS.",
    subtitle: "Photography • Branding • Storytelling • Creative Direction",
    image: "/src/assets/images/sathish_media_studio_portrait_1779444751261.png"
  },
  {
    id: 2,
    tag: "GLOBAL IDENTITY SYSTEMS",
    title: "PREMIUM BRAND STORYTELLING.",
    subtitle: "Editorial illustration, custom sketches & experimental campaign layouts",
    image: "/src/assets/images/artistic_newspaper_illustration_portrait_1779444774344.png"
  },
  {
    id: 3,
    tag: "PREMIUM BRAND VISUALS",
    title: "LUXURY LIFESTYLE EXPERIENCES.",
    subtitle: "High-end corporate travel, editorial captures & authoritative lifestyle portraits",
    image: "/src/assets/images/safari_jeep_portrait_1779444680943.png"
  },
  {
    id: 4,
    tag: "EDITORIAL PHOTOGRAPHY",
    title: "CINEMATIC CULTURAL CAPTURES.",
    subtitle: "Traditional visual narratives, sunset alignments & high-fidelity art creation",
    image: "/src/assets/images/bharatanatyam_sunset_portrait_1779444727143.png"
  }
];
