---
template: blog-post
title: "A 3D Cartoon for My Daughter, and a Week of Knocking Things Off the List"
slug: 3d-cartoon-for-my-daughter-week-of-dec-21
date: 2026-12-28
pubDate: 2026-12-28
draft: false
heroImage: ../../assets/3d-cartoon-week-of-dec-21/hero.webp
heroImageAlt: "Frames from my daughter's 3D cartoon: the goat villain in a hot-air balloon, my daughter as a superhero flying toward the balloon, the climax in the center where she strikes the goat's cannon with her hammer and it explodes, the police chief Labrador she adores, and the happy ending on the grass."
description: "A vacation week of swimming, running and lifting, a 3D cartoon I made for my daughter, a kitchen island that showed me how good 6.3 Astra is at spatial reasoning, and the good feeling of knocking things off the to-do list."
tags: ["AI", "Fatherhood", "Life", "Reflection"]
---

<style>
  .shot-grid { display: grid; grid-template-columns: 1fr; gap: 12px; margin: 2rem 0 0.6rem; }
  .shot-grid img { width: 100%; height: auto; display: block; margin: 0 !important; border-radius: 16px; }
  /* Keep the two island views stacked and full width so both cards share one width and one rhythm. */
  .shot-grid.cols-2 { grid-template-columns: 1fr; max-width: 100%; }
  @media (min-width: 720px) {
    .shot-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
  }
</style>
I'm taking two weeks off until the new year. I wrote last week that I don't need to go anywhere to recharge, and this past week proved it again.

When I look back at December 21 to 27, three things stand out. I had a lot of time to exercise. I got to play around with AI, and the highlight was a 3D cartoon I made for my daughter. And we made good progress on our house.

## Moving my body

I swam three times, went for a run of about 4.3 km, and hit the gym once to lift.

None of these sessions was special on its own. What felt good was how normal they became. On a regular work week, exercise is something I squeeze in. Last week it was simply part of the day, like school drop-off or lunch. I want to remember that feeling, because it's easy to lose once work starts again.

## A 3D cartoon for my daughter

Most of my AI time went to my daughter, and the highlight was a 3D cartoon I made for her.

Earlier in the week I kept building the game I made for her with 6.3 Astra, and I wrote about it on this blog. Later in the week I moved on to 3D: making 3D models for her cartoons, then a full 3D cartoon. The peak is the climax, when my daughter defeats the goat with her hammer and it explodes. Getting there took a lot of bad first tries, including characters that looked straight out of a horror movie. I wrote the full story separately: [I asked AI for a cartoon and got a horror movie](/blog/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/). You can also watch the cartoon at the bottom of this post.

I find this kind of work relaxing. At work I think about customers, roadmaps, and deadlines. Here, my audience is my daughter, and she adores the police chief Labrador. That's why I put the Labrador in this cartoon. There's no business case. I just get to make something and watch her react to it.

## A kitchen island and 6.3 Astra's spatial reasoning

AI also helped with the house, and this is where I was thoroughly impressed by the spatial reasoning of 6.3 Astra.

I described our kitchen island to it: on the left, three drawers; on the right, just a door that opens to two shelves, with no drawers; no door handles; plus the dimensions I wanted. To my surprise, it generated a very spatially accurate, proportionate 3D rendering, using JavaScript behind the scenes to do the actual work.

<div class="not-prose shot-grid cols-2">
  <img src="/blog-media/island-compact.webp" alt="Kitchen island with the 80 cm table, compact: three drawers on the left and a door to two shelves on the right." width="1200" height="1160" loading="lazy" decoding="async" />
  <img src="/blog-media/island-extended.webp" alt="The same kitchen island with the 80 cm table extended." width="1170" height="942" loading="lazy" decoding="async" />
</div>

*The 3D rendering 6.3 Astra made of our kitchen island, with the 80 cm table my wife and I wanted.*

Then came the width. The manufacturer said 70 cm would be enough, but my wife and I felt that was a bit small, and we wanted 80 cm. To show them that 80 cm wasn't too big, I dropped in a picture of the 3D rendering of the island and asked Astra to overlay it and create a side-by-side comparison of the two options. It did an amazing job.

The manufacturer was impressed too. He asked me what kind of AI I used. My guess is that he has tried AI himself and found the results hit and miss. That question speaks volumes about how good 6.3 Astra is.

The other AI change last week was less playful. On Monday I moved my house construction project from Mies, the OpenClaw agent I've been running on a Raspberry Pi, to Grok Bot. I already run Miri, my chief of staff on Grok Bot, and I created a separate Grok Bot just for building the house. OpenClaw has been useful, but I find it cumbersome to maintain. I also asked for the whole project, including the construction diary, the photos, and the to-do list, to live on Google Drive instead of inside one assistant. If I ever run out of credit on one tool, another one should be able to pick up where it left off.

That taught me something about how I want to use these tools. The assistant matters less than the context. Photos of the wiring inside our walls will still matter years from now, long after whichever tool helped me organize them is gone.

## A house taking shape

The house moved forward too.

I knocked the cameras off my to-do list. My wife and I also chose our kitchen island, including the design, the size, the shelves, and the stone for the top.

A week ago, these things were still hanging over my head, and that felt stressful. Now they're done, and it feels great to knock things off your to-do list.

## What I want to keep

What I liked most about last week is that nothing in it was urgent. I swam, I made things for my daughter, and I watched the house slowly turn into a home.

I don't expect every week to look like this. But I'd like to carry a little of it into the new year: time to move, time to play, and patience with the slow parts of building a house.

## Watch the 3D cartoon

<div class="not-prose mx-auto my-8" style="width:100%;max-width:400px;aspect-ratio:9 / 16;">
  <iframe src="https://www.youtube.com/embed/8WdI7n18p7M" title="My daughter's 3D cartoon, YouTube Short" width="360" height="640" style="width:100%;height:100%;display:block;border:0;border-radius:12px;" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

[Watch on YouTube if the embedded video doesn't load](https://youtube.com/shorts/8WdI7n18p7M).
