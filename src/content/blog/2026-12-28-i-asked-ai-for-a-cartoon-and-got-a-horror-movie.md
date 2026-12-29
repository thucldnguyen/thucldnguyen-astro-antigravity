---
template: blog-post
title: "I Asked AI for a Cartoon and Got a Horror Movie"
slug: i-asked-ai-for-a-cartoon-and-got-a-horror-movie
date: 2026-12-28
featured: true
pubDate: 2026-12-28
draft: false
heroImage: ../../assets/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/hero.webp
heroImageAlt: "Before and after: on the left, an early grey 3D head with blank eyes. On the right, a frame from the finished 3D cartoon, where my daughter as a superhero strikes the goat's cannon with her hammer and it explodes."
description: "I wanted a 3D cartoon for my daughter, on an old laptop and with no extra budget. The AI kept handing me horror-movie characters. It got good when I stopped asking it to sculpt and started asking it to assemble."
tags: ["AI", "Fatherhood", "Side Projects", "Creativity"]
---

Five days ago, in the [December update to my cartoon studio post](/blog/ai-cartoon-studio-for-my-daughter/#december-update), I wrote down a lesson: more sophisticated technology is not necessarily a better creative tool, and knowing when to stop experimenting matters just as much.

Apparently, I learned absolutely nothing.

I wanted to make a 3D cartoon for my daughter anyway, and I spent the next few days building a full 3D pipeline. She wanted to fly, shoot lightning, and defeat a kidnapper, and soon her dad was spending his vacation on skeletal animation, physics engines, and automated visual checks. This is the story behind the cartoon I mentioned in [my weekly journal](/blog/christmas-eve-and-a-week-off/).

The rules were mine, and they were strict. An old Intel MacBook. $0 extra spend beyond my existing AI subscriptions. No rented computers, no AI video generators, and no manual work by me: no hand animation or modeling, though I still did plenty of creative direction and QA. The episode is about 3.5 minutes and 60 shots, and the Vietnamese voiceover stays exactly as it was. The pictures have to follow the words, never the other way around.

## Stiff puppets, then horror

The first attempts were stiff puppets. One early version had odd anatomy, the same flying pose in shot after shot, and the same mild smile even in the middle of a fight. Cute, in the way a mannequin is cute.

Then came the horror phase. Gemini Neon, despite all the hype, creates terrible 3D models. The creepiest baby head I have ever seen came out of it, straight out of a horror movie. One head was a squashed grey ball with blank eyes. Another plan was to stretch a realistic child's head into cartoon proportions, and the result had bulging eyes and a bumpy skull. A later version had a beard from the side and fangs from the front. I was trying to make something my little girl would love, and I kept getting something that could give her nightmares.

<img src="/blog-media/slop-collage.webp" alt="Collage of six labeled early failures: a blank grey horror face, an early Astra superhero head, a grinning face with fangs, clay characters in matching medieval tunics, an early 3D face, and a grey clay sculpt." width="1600" height="2737" loading="lazy" decoding="async" />

*The early slop, collected. A horror face, fangs, medieval tunics, and a grey clay sculpt.*

Even 6.3 Astra had an early character sheet I would call slop. Astra is still the best of the models I used. It was surprisingly good at fixing problems once I pointed them out, and its spatial reasoning kept impressing me. Neon was the disappointment.

## Floating animals, a shrinking police car, and medieval clothes

Some of these problems weren't new. In my [earlier illustrated animation experiments](/blog/ai-cartoon-studio-for-my-daughter/#december-update), the bear and the rabbit seemed to float above the ground, and a police car parked on the lawn slowly shrank and vanished instead of driving away. The 3D build had its own problems, like the police dog grabbing the headphones by the empty air in the middle.

Then the characters started looking like they belonged in a medieval RPG. Everyone had the same body from a fantasy game, so everyone had a chubby belly and medieval clothes. Nobody moved their lips.

There were smaller jokes too. In one early hand experiment, the fingers were parallel cylinders on a round palm, so posing her hand near her ear to listen made her look like she was throwing a punch. Later, the characters got mitten hands, and the automated check that counts five fingers on every visible hand solemnly logged NOT_ASSESSABLE on all 60 shots. Very thorough. Completely useless.

## Stop sculpting, start assembling

At one point I asked why it had to be so hard. I wasn't asking for Hollywood tools. I asked for a good tech stack, not just another push of the model. And I asked why we couldn't learn from the best and use a lot of pre-built 3D assets.

That was the turning point. We stopped asking AI to sculpt a cute character from nothing, and started asking it to assemble what open-source game developers had already built. [Three.js](https://threejs.org/) gave us a real 3D world in code, which the AI could edit more easily than objects in Blender. KayKit gave us ready-made characters and moves. My daughter looked like a toy at first, but nobody was scared.

I have no animation background, and Three.js, Rapier and KayKit already existed. What changed is that AI agents let an outsider like me put decades of game-dev community work together. I wonder how much expert knowledge in open source is now usable by people outside those specialties.

Opus 5.6 deserves credit here. It helped design the architecture of this video production pipeline, found open-source libraries, and thoroughly tested them before proposing anything. I like that due diligence. The physics engine, [Rapier](https://rapier.rs/), was Opus 5.6's suggestion, and it dramatically improved the 3D world of this cartoon.

There was a funny catch. With real weights, the heavier bear sank and stayed down, so there was no seesaw game. Physics follows weight, not the story. Our rule became: physics moves loose things, and we direct the characters.

One version of my daughter had a head shaped like a pear. In another, I couldn't figure out where her chin had gone. By this point I'd have been delighted to borrow somebody else's physics engine. I was a little pickier about borrowing somebody else's daughter.

So we took the illustration I liked and studied her face from three angles. We measured how far apart her eyes sat, how much her nose stuck out in profile, even the width of her jaw at three different heights. That last one probably sounds excessive unless you've just been looking for a chin.

Then we took that painstakingly modeled little smile off her face.

We replaced it with a mouth we could animate. Rhubarb Lip Sync analyzed the Vietnamese recording we already had. Our code refined the timing and assigned the mouth movements to whoever was speaking. At 1:47, my daughter flies in and calls out, 'Thỏ! Gấu! Mình tới giải cứu hai bạn đây!' Same recording I'd been listening to throughout the project. Now I could see her saying it.

<img src="/blog-media/head-comparison.webp" alt="Three columns compare my daughter's cartoon head. Before, pear-shaped: a front view with both arms raised, and a flying pose. Before, chinless: a front view and a flying pose, with pigtails and almost no chin. After, the canonical head: a front view and the same flying pose, now with a defined chin and bangs. The last two columns share the same body, camera and background." width="1488" height="982" loading="lazy" decoding="async" />

*Same body, same camera. Just a different head.*

## What finally worked

After all of that, we got a roughly 3.5-minute 3D cartoon I'm genuinely proud of. It ran locally on my Mac, with no new spending, and the voiceover was left untouched. The peak is the climax, when my daughter strikes the goat's cannon with her hammer and the cannon explodes. It isn't a Pixar movie. There was a lot of human direction, looking, and complaining.

The takeaway is simple. AI is bad at sculpting a cute face from nothing. It is good at assembling, adjusting, and directing parts that already exist. Taste was still my job: I could say "horrifying," "medieval," and "not cute enough," and that moved the project.

Meanwhile I kept improving the illustrated version of the same episode in a parallel 2D pipeline, MotionStudio. So I now have two competing animation pipelines, one in 2D and one in 3D. For the next episode, I'll compare their cost, quality, and scalability before deciding which one to keep building on.

Somehow, on vacation, I set up an R&D department, complete with competing technology stacks and a roadmap. My entire addressable market is one little girl, and she's a pretty demanding customer.

## Watch the 3D cartoon

<div class="not-prose mx-auto my-8" style="width:100%;max-width:400px;aspect-ratio:9 / 16;">
  <iframe src="https://www.youtube.com/embed/8WdI7n18p7M" title="My daughter's 3D cartoon, YouTube Short" width="360" height="640" style="width:100%;height:100%;display:block;border:0;border-radius:12px;" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

[Watch on YouTube if the embedded video doesn't load](https://youtube.com/shorts/8WdI7n18p7M).
