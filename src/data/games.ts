import type { ImageMetadata } from "astro";
import geoGuruImg from "../assets/GeoGuru.png";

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
 * Mira Magical Adventures is reserved at /game/mira-adventures/. Keep it
 * unpublished until src/pages/game/mira-adventures/index.astro and the game
 * files are in the repo, then set published: true and supply a share image.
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
        description: "A magical adventure game.",
        href: "/game/mira-adventures/",
        published: false,
    },
];

export const publishedGames = games.filter((game) => game.published);
