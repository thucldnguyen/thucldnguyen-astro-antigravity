---
template: blog-post
title: "I Built an AI Cartoon Studio for My 3-Year-Old. Generating Cartoons Was the Easy Part."
slug: ai-cartoon-studio-for-my-daughter
date: 2026-12-05
pubDate: 2026-12-05
updatedDate: 2026-12-23
featured: false
heroImage: ../../assets/ai-cartoon-studio-for-my-daughter/episode-5-lightning-strike.webp
heroImageAlt: "Mira flies toward Linh Dương’s balloon and fires a bolt of lightning from her hammer."
description: "I built a reusable AI cartoon production pipeline for my three-year-old daughter using ChatGPT, ElevenLabs, Codex, and Remotion. The hardest problems weren't technical. They were storytelling, consistency, and creative judgment."
tags: ["AI", "Product Management", "Side Projects", "Fatherhood", "Creativity"]
---

<aside class="not-prose my-8 rounded-xl border border-sky-200 bg-sky-50 px-5 py-4 text-sm leading-relaxed text-slate-800 dark:border-sky-900 dark:bg-slate-800 dark:text-slate-100" aria-label="Article update">
  Originally published on <time datetime="2026-12-05">December 5, 2026</time>. Updated on <time datetime="2026-12-23">December 23, 2026</time> with my experiments in animating episode five.
  <a class="block mt-2 font-semibold text-sky-800 underline dark:text-sky-300" href="#december-update">Jump to the December update and watch the new episode ↓</a>
</aside>

My toughest product critic is three years old.

She doesn't care about model benchmarks, token consumption, or how sophisticated my AI orchestration pipeline is. If the cartoon is boring, I've lost her.

Her name is Mira. She's my daughter.

What started as a parenting experiment turned into a miniature AI-powered animation studio. The hardest part? Not the animation. The storytelling.

## It started with a parenting problem

I wanted to teach Mira that it's okay to cry, but expressing what she wants in words is more effective. And sometimes, even when she asks nicely, the answer is still no.

I could explain that to her repeatedly. Or I could make her the protagonist of a story where she discovers the lesson herself.

The second option sounded a lot more fun.

## The first cartoon: technically impressive, visually underwhelming

I initially asked an AI coding agent to build a cartoon using HTML, SVG, CSS, and JavaScript. Animated characters, facial expressions, speech bubbles, Vietnamese narration. It worked, but the characters didn't quite resemble my kids, the visuals were underwhelming, and getting the result onto my phone was unnecessarily cumbersome.

![Screenshot of the original HTML cartoon prototype, with simple illustrations of Mira and Mino beside a tower of blocks](../../assets/ai-cartoon-studio-for-my-daughter/episode-1-html-prototype.webp)

*The first prototype running in my phone’s browser.*

I changed the architecture:

- **ChatGPT:** script, storyboard, character designs, and illustrations.
- **ElevenLabs:** expressive Vietnamese narration.
- **Codex + Remotion:** animation, subtitles, audio synchronization, and MP4 rendering.

I wanted a cartoon, not a web application that happened to tell a story.

![Cartoon production workflow](../../assets/ai-cartoon-studio-for-my-daughter/production-workflow.svg)

## Don't automate the task. Automate the capability.

After the first episode, I asked Codex to turn the implementation into a reusable pipeline. Each subsequent episode would supply a script, numbered illustrations, narration MP3, and configuration. The rendering engine would handle the rest.

New story, same infrastructure.

I didn't want AI to make me a cartoon. I wanted AI to give me the ability to make cartoons.

## Lesson 1: Generating assets is easy. Maintaining continuity is hard.

Imagine watching a cartoon where the protagonist changes her hairstyle and facial features every ten seconds. That's what happens when you generate scenes independently without a reliable visual reference.

I created character turnaround sheets for the entire family. Mommy had to retain her glasses. Grandpa needed his glasses too. Grandma shouldn't suddenly acquire a mole. Daddy could use a little extra muscle (creative liberty, obviously).

![Six family characters shown from multiple angles](../../assets/ai-cartoon-studio-for-my-daughter/family-turnaround.webp)

These sheets became the visual source of truth. When Mira wanted to become a superhero, I only had to update her character design.

**Consistency is a system-level property, not an output-level property.** Ten individually excellent images can still make a terrible cartoon.

## Lesson 2: AI has plenty of ideas. Not all of them deserve to exist.

In episode two, AI introduced a dinosaur that sneezed and repeatedly changed size. Cute? Maybe. Relevant to the plot? No. Delete it.

In another brainstorming session, AI kept bringing the moon into the story. Then came the plot holes: Why would a villain surrender without being defeated? Why was there conveniently a rope hanging from an airship?

I spent more time removing ideas than generating them. A sequence of events is not necessarily a story.

The parallel with product management is hard to miss: **when production becomes cheap, the discipline of subtraction becomes more valuable.**

## Lesson 3: Visual fidelity is not entertainment value.

In episode four, *Mira and the Wind Thief*, Mommy and Grandma transform into superheroes to defeat Captain Quạ and restore the wind so everyone can fly their kites again.

The initial storyboard had 12 frames. Beautiful illustrations, but too much action happened between them. I asked for more frames, a visible transformation, and a satisfying defeat and apology from the villain.

![Storyboard panels showing the superhero transformation and encounter with Captain Quạ](../../assets/ai-cartoon-studio-for-my-daughter/wind-thief-storyboard.webp)

![Continuation storyboard: the superheroes chase Captain Quạ and his airship](../../assets/ai-cartoon-studio-for-my-daughter/wind-thief-action.webp)

Mira loved seeing Mommy and Grandma turn into superheroes. The next morning, she told me she wanted to be one too.

## Lesson 4: Use generative AI for ambiguity. Use code for predictability.

For episode five, Mira picked the superpowers: flying and shooting lightning. I gave her a Thor-like hammer.

![Mira's superhero character reference sheet with hammer and lightning](../../assets/ai-cartoon-studio-for-my-daughter/superhero-mira.webp)

Designing her costume is a creative problem. Making lightning appear at the precise moment a thunder sound plays is a synchronization problem.

Why regenerate an entire scene if I already love the illustration and only need to animate a few elements? This is the hybrid approach I'm exploring with layered effects and programmatic animation.

**The best AI-powered system isn't the one that uses the most AI. It's the one that knows where AI is unnecessary.**

## Lesson 5: The human becomes the creative director.

I expected the workflow to be idea → AI → cartoon. In practice, I review the plot, storyboard, character consistency, and narration before rendering. Fixing a plot hole after generating twenty illustrations is a lot more expensive than fixing it in the script.

The most valuable input I bring isn't technical. It's knowing that Mira loves action, that her favorite police chief Labrador should join the adventure, and that she should be the one teaching the safety lesson rather than being lectured about it.

AI can generate a thousand stories about a three-year-old girl. It takes a father to know which one is worth telling his daughter.

## From content consumers to content creators

I used to look on YouTube for a cartoon that taught the lesson I had in mind, in Vietnamese, and was fun enough that Mira would actually watch it. I could usually find a cartoon. Finding the *right* cartoon was another matter.

The morning after she watched Mommy and Grandma become superheroes, I asked what powers she'd want. Flying and lightning. Then I asked what she wanted to happen. She wanted to beat the bad guy. What did the bad guy do?

“bắt cóc á,” she said. Kidnapping.

That was the whole brief. She gave it to me in the morning. By the afternoon, she was watching herself fly, shoot lightning from her hammer, and beat the bad guy. She jumped up and down and yelled “Yay!” That warmed my heart.

That's the moment I knew I wanted to write about this. I could make a cartoon on demand, with the powers she picked and the lesson I wanted to teach. When she tried to squash a spider another morning and asked me about tarantulas, I didn't have to hope someone had made a good Vietnamese cartoon about giving unfamiliar spiders space. I had the next episode idea.

AI makes it cheap enough to create something for an audience of one. For me, that means I get to pick the lesson, Mira gets to pick the superpowers, and neither of us has to settle for whatever YouTube has.

That's a pretty damn good use of AI.

This is one of the projects in my [personal AI agents guide](/topics/personal-ai-agents/), alongside experiments with OpenClaw and managed assistants. I also wrote about [how GPT Dot drafted this post from a one-line ask](/blog/grok-bot-shopping-gpt-dot-blog/).

---

<h2 id="december-update" style="scroll-margin-top: 7rem;">December Update: From Still Images to Animation</h2>

After seeing some incredible AI-animated videos on TikTok, I had high hopes for 6.3 Astra. I wanted to take episode five, *Mira and the Kidnapper*, beyond a series of beautiful still images and turn it into a cartoon with actual movement.

My first attempt at cut-out animation looked broken. The characters moved, but I couldn't get past how sloppy the result looked. So I tried something more ambitious: asked Astra to build a 3D model of Mira in Blender.

It was horrifying. The result looked more like a character from a horror movie than the little superhero my daughter had designed. Definitely not something I wanted to show a three-year-old.

![Six original Blender renders of Mira: full-body everyday and superhero designs, a side profile, and laughing, blinking and worried expressions](../../assets/ai-cartoon-studio-for-my-daughter/mira-blender-prototype-collage.webp)

*The actual Blender experiments: everyday and superhero outfits, a side view, and three facial expressions.*

I was chasing the wrong goal. I already had a visual style that worked. Why was I trying to rebuild Mira from scratch when all I wanted was to make her world come alive?

After a few more experiments, I went back to a simpler approach: keep the illustrations I liked, animate selectively, and spend the effort on the moments that make the story engaging. I didn't need an elaborate 3D production pipeline or another expensive software license. I needed motion that served the story, without burning through my AI token budget every time I produced an episode.

Even that simpler approach produced some AI slop. The bear and rabbit seemed to float above the ground, and a police car parked on the lawn simply shrank and vanished instead of driving away.

I pointed out these problems to Astra in a single prompt. To my surprise, it understood what was physically wrong. It brought the two characters down to earth and gave them realistic shadows, paved an asphalt road under the car, and made the car drive away on all four wheels.

![Two episode frames after the animation correction: the bear and rabbit standing on the ground with contact shadows circled in red, and the police car driving on an asphalt road](../../assets/ai-cartoon-studio-for-my-daughter/astra-spatial-reasoning-fixes.webp)

*The corrected scenes: grounded characters with shadows, and a police car on a proper road.*

That's what impressed me about 6.3 Astra. I could describe what looked wrong, and it figured out how to fix the scene. In my experience, its visual and spatial reasoning was better even than Opus 5.5. Despite that disastrous Blender experiment, I think Astra is a really good model. My only complaint is the cost.

The new version is far more engaging than the original slideshow. And it's a process I can see myself using again for episode six, seven, and beyond.

**The lesson for me: more sophisticated technology is not necessarily a better creative tool.** I can use one of the most capable AI models I've ever tried and still arrive at a fairly simple solution. The freedom to experiment is wonderful, but knowing when to stop experimenting matters just as much.

### Watch episode five (version 2)

<div class="not-prose mx-auto my-8" style="width:100%;max-width:400px;aspect-ratio:9 / 16;">
  <iframe src="https://www.tiktok.com/player/v1/7722339230047063316?autoplay=0" title="Mira and the Kidnapper, episode 5 version 2, animated cartoon" width="360" height="640" style="width:100%;height:100%;display:block;border:0;border-radius:12px;" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>
</div>

[Watch on TikTok if the embedded video doesn't load](https://vt.tiktok.com/ZSG3acyH3/).

### Watch episode five (version 3)

Version 3 has smoother scene transitions. Thỏ (the rabbit), Gấu (the bear) and Labrador no longer jump to different positions between scenes. I used three.js to define the physical location of each cartoon character in the scene.

<div class="not-prose mx-auto my-8" style="width:100%;max-width:400px;aspect-ratio:9 / 16;">
  <iframe src="https://www.tiktok.com/player/v1/7723921869220482325?autoplay=0" title="Mira and the Kidnapper, episode 5 version 3, animated cartoon" width="360" height="640" style="width:100%;height:100%;display:block;border:0;border-radius:12px;" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>
</div>

[Watch on TikTok if the embedded video doesn't load](https://vt.tiktok.com/ZSth1MCuH/).
