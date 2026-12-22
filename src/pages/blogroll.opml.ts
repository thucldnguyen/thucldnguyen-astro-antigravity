import type { APIRoute } from "astro";
import { blogroll } from "../data/blogroll.ts";
import { blogrollOpmlResponse } from "../utils/blogrollOpml.ts";

export const prerender = true;

export const GET: APIRoute = () => blogrollOpmlResponse(blogroll);
