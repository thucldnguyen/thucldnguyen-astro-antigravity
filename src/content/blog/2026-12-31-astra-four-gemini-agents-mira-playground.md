---
template: blog-post
title: "I really hate to be a human API between models."
slug: astra-four-gemini-agents-mira-playground
date: 2026-12-31
featured: true
pubDate: 2026-12-31
draft: false
heroImage: ../../assets/astra-four-gemini-agents-mira-playground/hero.webp
heroImageAlt: "An illustration of superhero Mira watering a sprout on my MacBook keyboard as a rabbit, a train and a treehouse spill out of the screen"
description: "I was tired of copying prompts between Codex and Antigravity. Then Astra used my MacBook to brief four Gemini agents building games for my daughter, Mira."
tags: ["AI", "Game Development", "Godot", "Fatherhood", "Product Management", "Side Projects"]
---

> I don't want to be your human API, like basically copying prompt from you and passing it over to Gemini.

That’s what I told Astra while we were building a 3D game for my three-year-old daughter, Mira. I had Codex open on my MacBook. Gemini was running in Antigravity on the very same MacBook. Somehow I was the one carrying messages between them.

My proposed fix was a folder.

> Like put it in a subfolder and with all the markdowns so that Gemini can read it. Like you guys are living in the same folder on my MacBook. Like passing the baton between you two should be easy. And you guys should not make me do all the like messenger work

A little later, I decided to add four more games. I had plenty of Gemini credits left, so I asked Astra for four briefs and a prompt for each agent.

There I was, volunteering to copy and paste again.

**Astra switched over to Antigravity and did it for me.**

It found the Gemini conversation that had just finished working on the picnic game, changed the effort setting from High to Medium and gave it the garden. Then it opened three more conversations, gave each one a different game and went back to check that all four had started working.

Here’s what I said when I saw what it had done.

> Then you were smart enough to use computer use to trigger all four new Gemini agents without me copying anything. Yeah, I really hate to be a human API between models. So this is spot on.

[**Play all six games in Mira's Magical Adventures 3D →**](/game/mira-adventures-3d/)

## How many times can you lose the same three rabbits?

Mira loves the [3D game we built for her](/blog/mira-3d-game-with-gemini-neon/). She can fly and strike lightning with her hammer. She's still learning to use the arrow keys. And she'd already rescued those rabbits in [her 2D game](/blog/mira-magical-adventures-with-6-3-astra/).

One thing I really liked in the 2D game was matching animals to food. When I asked for something along those lines in 3D, I got a multiple-choice quiz.

Mira already knows a monkey likes bananas. What I wanted her to figure out was how to get across the picnic blanket with a banana in her hands.

So we fixed the camera in place. Now when she presses the up arrow, she walks up the screen. If she takes the banana to the elephant, the elephant can gently shake its head. She can turn around and try another animal. When she gets it right, I want the game to make a big deal out of it. Balloons, fireworks, a rainbow. Go ahead. She's the only person I built it for.

![A rainbow, balloons and fireworks over the elephant and the picnic blanket in the game](../../assets/astra-four-gemini-agents-mira-playground/party.webp)

*An actual celebration in Animal Picnic. I had to ask the agents to be a little more generous with the special effects.*

There was also a surprisingly long discussion about whose fault it was that the food was scattered around. The agents kept volunteering the monkey. I like monkeys. Why does it have to be anybody's fault?

## How the agents handed work to each other

By then we had Rabbit Rescue and Animal Picnic. I wanted four more activities and I was getting impatient doing them one at a time. I'd also run out of Codex usage once already, while I still had plenty of capacity in Antigravity.

I put **GPT Astra 6.3**, running in Codex, in charge of the architecture, the assignments and the review. **Four Gemini Neon agents** wrote the code for the new games in parallel.

![Paper-cut illustration of a garden, a toy basket, a train and a treehouse feeding into one six-picture game menu](../../assets/astra-four-gemini-agents-mira-playground/four-games.webp)

*One existing conversation and three new ones. Each Gemini agent had its own working copy of the game.*

The existing agent knew how Mira picked something up and carried it across the picnic. It got **Little Garden**, where she carries seeds and a watering can. The other three got **Missing Toys**, **Rainbow Train** and **Treehouse**. They needed more background, including the fairly important detail that the player can't read.

Astra wrote four briefs and gave each agent a separate Git worktree. I had asked whether we even needed those, since the games were so different. Then there's the obvious question. Who gets to edit the Home screen?

Gemini had already built a beautiful illustrated menu with six spots. Two worked. Astra took responsibility for the shared code and made one small change before the four agents branched off. For each of the four remaining spots, the menu would look for two files. Here’s what the garden needed.

```text
activities/garden/main.tscn
activities/garden/card.png
```

One is the place Mira can walk into. The other is how she knows she wants to go there.

As soon as both files were in the build, the garden appeared on Home. Each agent could try its own game through the real menu without editing that menu. Astra could review the four versions, bring them together and make a fresh build for the Mac and the website.

And the bit about operating Antigravity? The local command to reach it couldn't find its server. Astra used computer use to operate the same visible controls I would have used. When we needed a second round, I asked it to go back to the same four conversations. The agent that built the train already knew quite a bit about that train.

## I walked onto a button

![Mira facing two rabbit passengers on a wooden platform, with matching patterns on the carriage doors and a separate selector in the upper left](../../assets/astra-four-gemini-agents-mira-playground/train.webp)

*Rainbow Train. The two little passengers are waiting for a lift. The four colored squares in the top left are for changing the sorting rule.*

In an earlier version of Rainbow Train, I could walk up to a passenger, step on a button on the platform and accidentally change the game I was playing.

Imagine trying to learn what the arrow keys do when one of them occasionally changes the rules of the game.

We moved those controls off the ground in both Train and Missing Toys. We also pushed the train farther back. There was a perfectly nice river behind it, but I'd much rather give Mira more room to walk.

In Missing Toys, two baskets switched places once. Come on. She's three. We went up to three baskets and three swaps.

In Treehouse, I finished building the house, put a flower in front of it and stood there wondering what to do next. If I couldn't tell when the game ended, how was Mira supposed to know? Now there's a housewarming after she places all three decorations. Then I went back to test it and discovered we'd done such a good job of saving my finished house that I couldn't build it again. We added a replay button.

## Three drops of water

![One filled drop over the first plant, two over the second and a ripe carrot with gold sparkles in the third bed](../../assets/astra-four-gemini-agents-mira-playground/drops.webp)

*The three beds shown at different stages of growth. The screenshots in this post come from our game tests.*

The garden might be my favorite. A plant needs watering three times. How was Mira supposed to know that after she'd watered it once?

I asked for a health bar for the plant. We ended up with three little water drops. I love that you can look at the picture above and figure out which plant is ready to harvest without understanding a word of English or Vietnamese.

We recorded Vietnamese guidance with ElevenLabs and used Mira's name. I wanted her to hear a familiar voice when she needed help. I also remembered exactly what she said when the guide kept reminding her to use her hammer in the first game. “Hông đâu!”

The little drops can sit there quietly until she's ready to water again.

## I got impatient again

After all that, I played the games again and felt the stuttering. We'd already celebrated getting the original game to run at 60 frames per second on my MacBook.

Astra timed the six games separately. Most frames on the Mac still took about 17 milliseconds. One frame in Treehouse took 93. Going back to the six pictures on Home took another 130 to 149 milliseconds each time. We were loading the same artwork over and over.

Keeping those pictures in memory brought Home down to 15 or 16 milliseconds in the next run. There are still occasional slower frames. I care about that particular button a lot.

I made a mistake in the 2D game by treating each activity as a stage. This time I asked for a buffet. Mira can leave a half-built treehouse, go find a toy, water a carrot and come back to the house. She doesn't owe me a completed level.

The funny thing is that I still had a lot to say to all five agents. Why does the monkey get blamed? How is Mira supposed to know the plant needs watering again? Why can I change the rules of a game by walking across a train platform?

Those are the conversations I wanted to have. Getting the train instructions from one window on my MacBook to another was the part I wanted to quit.

I got my wish. I didn't copy a single one of those four prompts.
