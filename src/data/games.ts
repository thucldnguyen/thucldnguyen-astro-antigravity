import type { ImageMetadata } from "astro";
import geoGuruImg from "../assets/GeoGuru.png";
import miraAdventuresImg from "../assets/MiraAdventures.jpg";

export type GameListing = {
    slug: string;
    title: string;
    description: string;
    href: string;
    image?: ImageMetadata;
    imageAlt?: string;
    /** Only published games appear on /game/. Leave false until the game page exists. */
    published: boolean;
};

/**
 * Games hub catalog. Add a new game here after its page exists under /game/<slug>/.
 *
 * Mira Magical Adventures is served from public/game/mira-adventures/.
 */
export const games: GameListing[] = [
    {
        slug: "geoguru",
        title: "GeoGuru",
        description:
            "A rapid-fire geography game: guess the flag, then the country shape.",
        href: "/game/geoguru/",
        image: geoGuruImg,
        imageAlt: "GeoGuru",
        published: true,
    },
    {
        slug: "mira-adventures",
        title: "Mira Magical Adventures",
        description:
            "Help Mira find three lost rabbits and bring them home. A Vietnamese adventure game for children.",
        href: "/game/mira-adventures/",
        image: miraAdventuresImg,
        imageAlt: "Mira, Chief Labrador, and three rabbits on a meadow",
        published: true,
    },
];

export const publishedGames = games.filter((game) => game.published);
