import type { StaticImageData } from "next/image";
import fashionImage from "../Images/craft/Fashion.jpg";
import homeDecorativeImage from "../Images/craft/HomeDecrative.jpg";
import clayImage from "../Images/craft/clay.jpg";
import keepsakeImage from "../Images/craft/keepsake.jpg";
import lanternImage from "../Images/craft/lantern.jpg";
import paintImage from "../Images/craft/paint.jpg";
import paperCraftImage from "../Images/craft/papercraft.jpg";
import wearableImage from "../Images/craft/wearable.jpg";

export type Craft = {
  slug: string;
  title: string;
  category: string;
  description: string;
  story: string;
  image: StaticImageData;
  emoji: string;
  color: string;
  tag: string;
};

export const categories = [
  "All crafts",
  "Home decor",
  "Laddu Gopal",
  "Paper craft",
  "Clay art",
  "Painting",
  "Wearable art",
];

export const crafts: Craft[] = [
  {
    slug: "sunshine-wall-hanging",
    title: "A little sunshine wall hanging",
    category: "Home decor",
    description: "A cheerful handmade accent to brighten up a cozy corner.",
    story: "A happy decorative piece for a favorite corner at home. This sample project celebrates warm colors, thoughtful details, and the joy of making something by hand.",
    image: homeDecorativeImage,
    emoji: "🌼",
    color: "sunshine",
    tag: "Made with joy",
  },
  {
    slug: "laddu-gopal-festive-outfit",
    title: "Laddu Gopal festive outfit",
    category: "Laddu Gopal",
    description: "A lovingly stitched little look for special celebrations.",
    story: "A tiny festive outfit made with care for a special celebration. The sample entry can be updated with fabric details, sizing, and photos of the finished handmade look.",
    image: fashionImage,
    emoji: "🪷",
    color: "lotus",
    tag: "Tiny details",
  },
  {
    slug: "paper-garden-bouquet",
    title: "Paper garden bouquet",
    category: "Paper craft",
    description: "Colorful paper blooms that keep their happy feeling forever.",
    story: "A bunch of colorful paper blooms that never wilt. Try different shapes, layers, and colors to make a one-of-a-kind bouquet for a desk, shelf, or thoughtful gift.",
    image: paperCraftImage,
    emoji: "💐",
    color: "garden",
    tag: "Paper magic",
  },
  {
    slug: "clay-friend-miniatures",
    title: "Clay friend miniatures",
    category: "Clay art",
    description: "Small, playful characters shaped and painted by hand.",
    story: "These little characters begin as soft clay and become tiny friends with their own personalities. Replace this sample story with the real materials and process behind each model.",
    image: clayImage,
    emoji: "🐻",
    color: "clay",
    tag: "Little characters",
  },
  {
    slug: "window-full-of-color",
    title: "A window full of color",
    category: "Painting",
    description: "A bright hand-painted scene inspired by everyday beauty.",
    story: "A cheerful painted scene inspired by the colors and small details of everyday life. Add the real medium, inspiration, and close-up images to make this project page your own.",
    image: paintImage,
    emoji: "🎨",
    color: "paint",
    tag: "Brush & color",
  },
  {
    slug: "wear-your-art-accessories",
    title: "Wear-your-art accessories",
    category: "Wearable art",
    description: "Fun, handmade pieces that add a pop of personality.",
    story: "Playful accessories bring handmade color along for the day. Share the materials, care instructions, and custom options for each wearable piece here.",
    image: wearableImage,
    emoji: "🧡",
    color: "wearable",
    tag: "Made to wear",
  },
  {
    slug: "festive-paper-lantern",
    title: "Festive paper lantern",
    category: "Paper craft",
    description: "A happy handmade glow for parties, festivals and home.",
    story: "A handmade lantern adds a warm, colorful touch to a celebration or cozy evening. Update this sample with the making steps and photographs of the finished craft.",
    image: lanternImage,
    emoji: "🏮",
    color: "lantern",
    tag: "Party favorite",
  },
  {
    slug: "little-floral-keepsake",
    title: "Little floral keepsake",
    category: "Home decor",
    description: "A sweet decorative piece inspired by flowers and sunshine.",
    story: "A small keepsake for the home, inspired by flowers and sunshine. Each detail can be personalized with colors and motifs to suit the space it is made for.",
    image: keepsakeImage,
    emoji: "🌷",
    color: "keepsake",
    tag: "One of a kind",
  },
];
