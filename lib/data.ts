import {
  beerEagleLakeIPA,
  beerRooftopIrishRed,
  beerUptownBrown,
  eventBracketChallenge,
  eventCornedBeef,
  eventRooptownRed,
  foodBurger,
  foodPizza,
  foodWings,
} from "./images";

export interface Beer {
  style: string;
  name: string;
  description: string;
  image: string;
}

export interface Food {
  category: string;
  name: string;
  description: string;
  image: string;
}

export interface Event {
  tag: string;
  date: string;
  location: string;
  title: string;
  description: string;
  image: string;
  ctaLabel: string;
}

export const beers: Beer[] = [
  {
    style: "Irish Red Ale",
    name: "Rooftop Irish Red Ale",
    description: "Citrus and pine on a clean malt base · 6.8% abv",
    image: beerRooftopIrishRed,
  },
  {
    style: "IPA",
    name: "Eagle Lake IPA",
    description: "Bright, crisp, and easy after a long hike · 5.1% abv",
    image: beerEagleLakeIPA,
  },
  {
    style: "Brown Ale",
    name: "Uptown Brown Ale",
    description: "Toasty malt and a soft caramel finish · 5.6% abv",
    image: beerUptownBrown,
  },
];

export const foods: Food[] = [
  {
    category: "Pizza",
    name: "Wood-fire style pizza with house made sauce and local cheese",
    description:
      "A classic! Pepperoni sliced in-house, shredded mozzarella, and our house-made red sauce.",
    image: foodPizza,
  },
  {
    category: "Burgers",
    name: "Mt. Lassen burger on a brioche bun",
    description:
      "Short Rib and Ground Chuck beef patty. Lettuce, Tomato, Onion, Pickle. Pepper Jack Cheese, Bacon, and Jalapeños. Served on a brioche bun. Comes with Puzzle Tots.",
    image: foodBurger,
  },
  {
    category: "Wings",
    name: "Wings with 10 different sauce flavors",
    description:
      "Plain, Buffalo, BBQ, Korean BBQ, Thai Peanut (+$1), Chipotle, Lemon pepper, Cajun, Spicy, & Reaper (HOT!!)",
    image: foodWings,
  },
];

export const events: Event[] = [
  {
    tag: "music",
    date: "March 11th",
    location: "taproom",
    title: "Corned Beef & Cabbage – While Supplies Last!",
    description:
      "On March 11th we will be rolling out our St. Paddy's day special! Corned Beef & Cabbage, Red Potatoes, Carrots, and Irish Soda Bread for $19.95! Come and get it while supplies last!",
    image: eventCornedBeef,
    ctaLabel: "more events",
  },
  {
    tag: "trivia",
    date: "March 15th – 18th",
    location: "taproom",
    title: "Bracket Challenge – Free Entry",
    description:
      "Fill out an NCAA March Madness Bracket and submit BEFORE games begin on March 19th for your chance to win a $25 gift card. Brackets and gift cards available for mens and womens tournaments!",
    image: eventBracketChallenge,
    ctaLabel: "view event",
  },
  {
    tag: "community",
    date: "March 31st",
    location: "taproom",
    title: "Rooptown Irish Red – On Tap for ALL of March & possibly beyond!",
    description: "A shared meal with local produce and a few pints to pass around.",
    image: eventRooptownRed,
    ctaLabel: "view event",
  },
];

export const navLinks = [
  { label: "Our Story", href: "/our-story" },
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Visit", href: "/visit" },
];

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/our-story" },
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Visit", href: "/visit" },
];
