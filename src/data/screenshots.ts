import type { Screenshot } from "@/types/project";
import type { StaticImageData } from "next/image";

const images = import.meta.glob<StaticImageData>(
  ["../images/screenshots/**/*.png", "!**/*-qr.png"],
  { eager: true, import: "default" },
);

export function getScreenshot(slug: string, name: string): StaticImageData {
  const path = `../images/screenshots/${slug}/${slug}-${name}.png`;
  const image = images[path];
  if (!image) throw new Error(`Screenshot not found: ${path}`);
  return image;
}

// The first screenshot in each array is the cover.
export const reacherScreenshots: Screenshot[] = [
  {
    image: getScreenshot("reacher", "dashboard"),
    alt: "Reacher dashboard with call and meeting stats, a team leaderboard and monthly meeting progress",
  },
  {
    image: getScreenshot("reacher", "kpi"),
    alt: "Reacher targets page with a table of daily KPI targets per sales rep",
  },
];

export const logimaxScreenshots: Screenshot[] = [
  {
    image: getScreenshot("logimax", "home"),
    alt: "LogiMax home page for the New York warehouse with order stats and an inventory value chart",
  },
  {
    image: getScreenshot("logimax", "inventory"),
    alt: "LogiMax inventory page with space usage, total stock value and stock level charts",
  },
  {
    image: getScreenshot("logimax", "bestsellers"),
    alt: "LogiMax best sellers table with product images, revenue and stock levels",
  },
  {
    image: getScreenshot("logimax", "processes"),
    alt: "LogiMax processes page for the Chicago warehouse with a chart of arrivals and shipments per day",
  },
  {
    image: getScreenshot("logimax", "productivity"),
    alt: "LogiMax employee performance table with completed orders and collected products",
  },
  {
    image: getScreenshot("logimax", "login"),
    alt: "LogiMax login page",
  },
];

export const trainingDataDashboardScreenshots: Screenshot[] = [
  {
    image: getScreenshot("training-data-dashboard", "home"),
    alt: "Training dashboard with swim, bike and run totals, a weekly volume chart and an activity list",
  },
  {
    image: getScreenshot("training-data-dashboard", "activity-detail"),
    alt: "Bike activity page with ride stats, time in heart-rate zones and heart-rate and speed charts",
  },
  {
    image: getScreenshot("training-data-dashboard", "activity-detail-2"),
    alt: "Bike activity page with an elevation chart, a lap table and a route map",
  },
];

export const myPokemonTeamScreenshots: Screenshot[] = [
  {
    image: getScreenshot("my-pokemon-team", "home"),
    alt: "My Pokémon Team home page with a searchable, sortable table of Pokémon",
  },
  {
    image: getScreenshot("my-pokemon-team", "pokemon-detail"),
    alt: "Detail page for Squirtle with its picture, description and stats",
  },
  {
    image: getScreenshot("my-pokemon-team", "pokemon-edit"),
    alt: "Edit form for Squirtle with nickname, description, meta and move fields",
  },
  {
    image: getScreenshot("my-pokemon-team", "abilities"),
    alt: "Pokémon abilities page with cards colored by type",
  },
  {
    image: getScreenshot("my-pokemon-team", "ability-detail"),
    alt: "Detail page for the Bug-bite ability with its description, power and accuracy",
  },
  {
    image: getScreenshot("my-pokemon-team", "login"),
    alt: "My Pokémon Team login page",
  },
];

export const azureDeploymentScreenshots: Screenshot[] = [
  {
    image: getScreenshot("github-actions", "pipeline"),
    alt: "Successful GitHub Actions run of the deploy-on-push workflow with its four jobs",
  },
];

export const avatarMobileAppScreenshots: Screenshot[] = [
  {
    image: getScreenshot("avatar-mobile-app", "character-list"),
    alt: "Avatar character list with a search field and a card for Aang",
  },
  {
    image: getScreenshot("avatar-mobile-app", "character-detail"),
    alt: "Character page for Toph Beifong with her picture and bio",
  },
  {
    image: getScreenshot("avatar-mobile-app", "home"),
    alt: "Avatar app home screen with the series logo and an introduction to the story",
  },
  {
    image: getScreenshot("avatar-mobile-app", "quiz-start"),
    alt: "Avatar quiz start screen with buttons to start the quiz or add questions",
  },
  {
    image: getScreenshot("avatar-mobile-app", "quiz-question"),
    alt: "Quiz question with the wrong answer marked red and the correct answer green",
  },
  {
    image: getScreenshot("avatar-mobile-app", "quiz-end"),
    alt: "Quiz results screen showing 3 out of 6 correct and 30 points earned",
  },
  {
    image: getScreenshot("avatar-mobile-app", "quiz-add-question"),
    alt: "Form for submitting a quiz question with four answers",
  },
  {
    image: getScreenshot("avatar-mobile-app", "profile"),
    alt: "Profile screen with an avatar, quiz points and submitted questions",
  },
  {
    image: getScreenshot("avatar-mobile-app", "profile-pic-change"),
    alt: "Dialog for updating the profile picture from the library or camera",
  },
  {
    image: getScreenshot("avatar-mobile-app", "login"),
    alt: "Avatar app login screen with a username field",
  },
];

export const tailtreatsScreenshots: Screenshot[] = [
  {
    image: getScreenshot("tailtreats", "home"),
    alt: "TailTreats home page with a large photo of a cat being petted",
  },
  {
    image: getScreenshot("tailtreats", "products"),
    alt: "TailTreats product overview with a shopping cart in the sidebar",
  },
  {
    image: getScreenshot("tailtreats", "product-detail"),
    alt: "TailTreats product page for cat treats with a review form and shopping cart",
  },
  {
    image: getScreenshot("tailtreats", "contact"),
    alt: "TailTreats contact page with a map of the meetup location",
  },
  {
    image: getScreenshot("tailtreats", "lighthouse-score"),
    alt: "Lighthouse scores: 100 Performance, 93 Accessibility, 100 Best Practices and 100 SEO",
  },
];

export const stageblogScreenshots: Screenshot[] = [
  {
    image: getScreenshot("stageblog", "home-1"),
    alt: "Stageblog home page introducing the internship at jstack",
  },
  {
    image: getScreenshot("stageblog", "home-2"),
    alt: "Stageblog home page with a section about Reacher and the latest blog post",
  },
  {
    image: getScreenshot("stageblog", "posts"),
    alt: "Stageblog posts page with the week 15 post at the top",
  },
  {
    image: getScreenshot("stageblog", "about-1"),
    alt: "Stageblog about page with a portrait, a short bio and the internship company",
  },
  {
    image: getScreenshot("stageblog", "about-2"),
    alt: "Stageblog about page with the internship role and tech stack",
  },
];
