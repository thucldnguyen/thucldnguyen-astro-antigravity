---
template: blog-post
title: "I Asked AI for a Cartoon and Got a Horror Movie"
slug: i-asked-ai-for-a-cartoon-and-got-a-horror-movie
date: 2026-12-28
pubDate: 2026-12-28
draft: false
heroImage: ../../assets/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/hero.webp
heroImageAlt: "On the left, an early grey 3D head with blank eyes, next to the cute reference character. On the right, a frame from the finished 3D cartoon: my daughter as a superhero strikes the goat's cannon with her hammer and it explodes."
description: "I wanted a 3D cartoon for my daughter, on an old laptop and with no extra budget. The AI kept handing me horror-movie characters. It got good when I stopped asking it to sculpt and started asking it to assemble."
tags: ["AI", "Fatherhood", "Side Projects", "Creativity"]
---

I wanted to make a 3D cartoon for my daughter. I had already [built an AI cartoon studio for her](/blog/ai-cartoon-studio-for-my-daughter/), and those episodes were beautiful illustrations with Vietnamese narration. I got curious about real 3D anyway. This is the story behind the cartoon I mentioned in [my weekly journal](/blog/3d-cartoon-for-my-daughter-week-of-dec-21/).

The rules were mine, and they were strict. An old Intel MacBook. $0 extra spend. No rented computers, no AI video generators, and no manual work by me. The agents do every step. The episode is about 3.5 minutes and 60 shots, and the Vietnamese voiceover stays exactly as it was. The pictures have to follow the words, never the other way around.

## Stiff puppets, then horror

The first attempts were stiff puppets. One early version had odd anatomy, the same flying pose in shot after shot, and the same mild smile even in the middle of a fight. Cute, in the way a mannequin is cute.

Then came the horror phase. Gemini Neon, despite all the hype, creates terrible 3D models. The creepiest baby head I have ever seen came out of it, straight out of a horror movie. One head was a squashed grey ball with blank eyes. Another plan was to stretch a realistic child's head into cartoon proportions, and the result had bulging eyes and a bumpy skull. A later version had a beard from the side and fangs from the front. I was trying to make something my little girl would love, and I kept getting something that could give her nightmares.

![Early 3D head study: the cute reference character on the left, a blank grey head in the middle, and a pale overlay of the two.](../../assets/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/neon-horror-head.webp)

*One of the horror heads. The cute character I wanted is on the left. The grey head in the middle is what came back.*

Even 6.3 Astra had an early character sheet I would call slop. Astra is still the best of the models I used. It was surprisingly good at fixing problems once I pointed them out, and its spatial reasoning kept impressing me. Neon was the disappointment.

![Early character review sheet with turnaround views, close-ups, and action poses of the little superhero.](../../assets/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/astra-character-review-sheet.webp)

*An early character review sheet from 6.3 Astra. Not the finished cartoon, but Astra was the one that kept getting better.*

## Floating animals and a shrinking police car

The models weren't the only problem. The bear and the rabbit floated near the seesaw instead of sitting on it. A police car parked on someone's lawn slowly shrank and disappeared into oblivion. The police dog grabbed the headphones by the empty air in the middle.

Then the characters started looking like they belonged in a medieval RPG. Everyone had the same body from a fantasy game, so everyone had a chubby belly and medieval clothes. Nobody moved their lips. And when my daughter ran, her skirt flew up and there was nothing underneath. All dresses now come with shorts.

There were smaller jokes too. In one early hand experiment, the fingers were parallel cylinders on a round palm, so posing her hand near her ear to listen made her look like she was throwing a punch. Later, the characters got mitten hands, and the automated check that counts five fingers on every visible hand solemnly logged NOT_ASSESSABLE on all 60 shots. Very thorough. Completely useless.

![Turnaround sheet comparing the cute 2D reference character with washed-out 3D models and a grey clay sculpt.](../../assets/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/neon-turnaround-and-clay-sculpt.webp)

*The 2D reference I wanted, above, and the 3D versions that came back, below. Close in costume, far away in charm.*

## Stop sculpting, start assembling

At one point I asked why it had to be so hard. I wasn't asking for Hollywood tools. I asked for a good tech stack, not just another push of the model. And I asked why we couldn't learn from the best and use a lot of pre-built 3D assets.

That was the turning point. We stopped asking AI to sculpt a cute character from nothing, and started asking it to assemble what open-source game developers had already built. [Three.js](https://threejs.org/) gave us a real 3D world in code, which the AI could edit more easily than objects in Blender. KayKit gave us ready-made characters and moves. My daughter looked like a toy at first, but nobody was scared.

Opus 5.6 deserves credit here. It helped design the architecture of this video production pipeline, found open-source libraries, and thoroughly tested them before proposing anything. I like that due diligence. The physics engine, [Rapier](https://rapier.rs/), was Opus 5.6's suggestion, and it dramatically improved the 3D world of this cartoon.

There was a funny catch. With real weights, the heavier bear sank and stayed down, so there was no seesaw game. Physics follows weight, not the story. Our rule became: physics moves loose things, and we direct the characters.

![Clay-style character sheet with turnaround views, action poses, facial expressions, and hand poses.](../../assets/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/neon-clay-character-sheet.webp)

*A later clay-style sheet, after we stopped sculpting from scratch and started assembling.*

## What finally worked

After all of that, we got a roughly 3.5-minute 3D cartoon I'm genuinely proud of. It ran locally on my Mac, for $0 extra, and the voiceover was left untouched. The peak is the climax, when my daughter defeats the goat with her hammer and it explodes. It isn't a Pixar movie. There was a lot of human direction, looking, and complaining.

Meanwhile I kept a parallel 2D pipeline, MotionStudio, improving the illustrated version of the same episode. The 3D approach looks richer and costs more effort. The 2D approach is easier to repeat. For the next episode, I'll let the two compete, for an audience of one little girl.

The takeaway is simple. AI is bad at sculpting a cute face from nothing. It is good at assembling, adjusting, and directing parts that already exist. Taste was my job. I can't model or animate, but I could say "horrifying," "medieval," and "not cute enough," and that moved the project.

## Watch the 3D cartoon

<div class="not-prose mx-auto my-8" style="width:100%;max-width:400px;aspect-ratio:9 / 16;">
  <iframe src="https://www.youtube.com/embed/8WdI7n18p7M" title="My daughter's 3D cartoon, YouTube Short" width="360" height="640" style="width:100%;height:100%;display:block;border:0;border-radius:12px;" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

[Watch on YouTube if the embedded video doesn't load](https://youtube.com/shorts/8WdI7n18p7M).
