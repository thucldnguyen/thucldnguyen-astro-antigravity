---
template: blog-post
title: "I Built Mira’s Magical Adventures With 6.3 Astra"
slug: mira-magical-adventures-with-6-3-astra
date: 2026-12-23
pubDate: 2026-12-23
featured: false
heroImage: ../../assets/MiraAdventures.jpg
heroImageAlt: "Superhero Mira, Chief Labrador and the rabbit family at a carrot picnic, against the illustrated valley from the game."
description: "My three-year-old went from watching herself fly in AI cartoons to flying through her own game. Getting there meant bad first drafts, running out of 6.3 Astra tokens, a disappointing 6.2 Sol detour, and a much more rewarding way to spend my vacation."
tags: ["AI", "Side Projects", "Game Development", "Product Management"]
---

Yesterday, I watched Mira fly through a magical valley, rescue lost rabbits, and feed them carrots. She is three years old, and she still fumbles with the arrow keys. But the mission made sense to her immediately.

Until recently, she could only watch herself become a superhero in the [AI cartoons I make for her](/blog/ai-cartoon-studio-for-my-daughter/). Now she gets to be the superhero.

[**Play Mira’s Magical Adventures →**](/game/mira-adventures/)

## The first version of the game was AI slop

My idea was to teach Mira left, right, forward, backward, and some basic counting without making her sit through an educational app. I wanted a world she could explore and a reason to move in it.

I gave 6.3 Astra a fairly detailed brief for a Vietnamese adventure featuring Mira and Chief Labrador. It generated a beautiful-looking title screen and some polished individual illustrations, but the gameplay still felt like flat cutouts placed over a storybook. I wanted an adventure game, not another animated slideshow.

![Early game screenshot showing Mira, Chief Labrador and a rescued rabbit on a painted forest backdrop.](../../assets/mira-magical-adventures/first-rescue.png)

*The first implementation: handsome individual assets, but the scene did not feel like a world she could inhabit.*

I steered Astra toward **Stardew Valley**. That gave it a much more concrete visual target: a top-down world with winding paths, trees, a little farm, and characters moving around in it. The next version was a big improvement.

![Early open-valley implementation with a top-down grassy meadow, an on-screen rabbit count and Mira standing near Chief Labrador.](../../assets/mira-magical-adventures/open-valley.jpg)

*The first open-valley version. This was much closer to the game I had in mind.*

## 6.3 Astra is brilliant, but expensive

The problem with 6.3 Astra is how quickly I burn through my usage limit. After only a few minutes of work, I had exhausted it and had to wait five hours for the reset.

I handed the project over to 6.2 Sol in the meantime. That was deeply disappointing. I went from being excited about the direction of the game to feeling as though I had lost momentum. The quality gap between the two models was painfully obvious on this particular creative project.

When my Astra limit reset, I handed the game back. It rebuilt the valley in Phaser with a real tile map rather than merely layering more features onto what was there. The rabbits could navigate around fences, the world became larger, and rescuing each rabbit became something worth celebrating.

I learned an expensive lesson: the cheaper model is not necessarily cheaper if I spend the next session recovering the quality I had before. Next time I would rather wait for the reset than hand off the creative direction just to keep generating code.

## The game finally had a reason to exist

The first mission is simple: find three lost rabbits and bring them home to their mother. The second is to find three carrots and feed one to each rabbit.

![The game’s transition screen showing three rescued rabbits and three carrots, inviting the player to feed the rabbits.](../../assets/mira-magical-adventures/rabbit-feeding.jpg)

*Level 1 is split into the rescue and the feeding. Counting has a purpose: each rabbit needs one carrot.*

Mira tried it yesterday. She struggled with the keys, which I expected. What I didn't fully appreciate until I watched her play was how much the story and the superpowers mattered. She loved flying. She remembered that she had to bring the rabbits home and feed them.

This morning, I added background music, individual sounds for collecting carrots and finding rabbits, and cheerful celebrations for completing the missions. Those little details make the world feel much more complete.

![The playable game’s picnic finale with Mira, Chief Labrador and the rescued rabbits together.](../../assets/mira-magical-adventures/picnic-finale.jpg)

*The reward at the end of the adventure: everyone is home, and the rabbits have had their picnic.*

The game is not finished in the sense that I have solved childhood education. It is finished enough for my daughter to play with me and for me to see what I should build next. That is a much better starting point.

Try it on my website: [Mira’s Magical Adventures](/game/mira-adventures/). It lives alongside [GeoGuru](/game/geoguru/) in the games collection.

## A different kind of vacation

I'm taking these two weeks off until the new year. I'm not traveling anywhere. I still drop Mira off and pick her up in the afternoon. I go swimming, I go running, and in between I make cartoons and games.

I find this incredibly relaxing. I spend much of my working life thinking about customers and products. On vacation, I get to exercise those same creative muscles without a roadmap, a deadline, or a business case. My audience is a little girl who loves rabbits and wants to fly.

Watching her play a game I made for her is one of the most satisfying things I have done this year. I don't need to go anywhere to recharge.
