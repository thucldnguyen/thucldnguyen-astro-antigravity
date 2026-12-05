---
template: blog-post
title: "I Built an AI Cartoon Studio for My 3-Year-Old. Generating Cartoons Was the Easy Part."
slug: ai-cartoon-studio-for-my-daughter
date: 2026-12-05
pubDate: 2026-12-05
heroImage: ../../assets/ai-cartoon-studio-for-my-daughter/cover.webp
heroImageAlt: "Cartoon superhero Mira holding a magical hammer that shoots lightning"
description: "I built a reusable AI cartoon production pipeline for my three-year-old daughter using ChatGPT, ElevenLabs, Codex, and Remotion. The hardest problems weren't technical. They were storytelling, consistency, and creative judgment."
tags: ["AI", "Product Management", "Side Projects", "Fatherhood", "Creativity"]
---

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

In episode four, *Mira and the Wind Thief*, Mommy and Grandma transform into superheroes to defeat Captain Wah and restore the wind so everyone can fly their kites again.

The initial storyboard had 12 frames. Beautiful illustrations, but too much action happened between them. I asked for more frames, a visible transformation, and a satisfying defeat and apology from the villain.

![Storyboard panels showing the superhero transformation and encounter with Captain Wah](../../assets/ai-cartoon-studio-for-my-daughter/wind-thief-storyboard.webp)

![Continuation storyboard: the superheroes chase Captain Wah and his airship](../../assets/ai-cartoon-studio-for-my-daughter/wind-thief-action.webp)

Mira jumped on the sofa when she saw Mommy and Grandma turn into superheroes. She wanted to be one too.

That's my success metric. Not resolution, frame count, or animation sophistication.

## Lesson 4: Use generative AI for ambiguity. Use code for predictability.

For episode five, Mira wanted to fly and shoot lightning. I gave her a Thor-like hammer.

![Mira's superhero character reference sheet with hammer and lightning](../../assets/ai-cartoon-studio-for-my-daughter/superhero-mira.webp)

Designing her costume is a creative problem. Making lightning appear at the precise moment a thunder sound plays is a synchronization problem.

Why regenerate an entire scene if I already love the illustration and only need to animate a few elements? This is the hybrid approach I'm exploring with layered effects and programmatic animation.

**The best AI-powered system isn't the one that uses the most AI. It's the one that knows where AI is unnecessary.**

## Lesson 5: The human becomes the creative director.

I expected the workflow to be idea → AI → cartoon. In practice, I review the plot, storyboard, character consistency, and narration before rendering. Fixing a plot hole after generating twenty illustrations is a lot more expensive than fixing it in the script.

The most valuable input I bring isn't technical. It's knowing that Mira loves action, that her favorite police chief Labrador should join the adventure, and that she should be the one teaching the safety lesson rather than being lectured about it.

AI can generate a thousand stories about a three-year-old girl. It takes a father to know which one is worth telling his daughter.

## From content consumers to content creators

Yesterday morning, Mira tried to squash a spider. I explained that spiders help catch flies and mosquitoes. She immediately asked about big spiders — she meant tarantulas.

Another episode idea: appreciating helpful creatures while keeping a safe distance from unfamiliar ones.

Previously, I'd have to find an existing cartoon that taught the right lesson, in Vietnamese, and was entertaining enough for Mira. Now I can make one specifically for her, inspired by something that happened that morning.

The economics of personalized content have changed. Producing something for an audience of one used to be impractical. Now it's a perfectly reasonable side project for a dad.

We talk a lot about AI transforming enterprises and democratizing software development. All incredibly exciting.

But sometimes, my daughter just wants to be a superhero. And her dad gets to make that happen.

That's a pretty damn good use of AI.
