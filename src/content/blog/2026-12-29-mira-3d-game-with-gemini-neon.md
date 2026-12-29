---
template: blog-post
title: "I Built a 3D Game for My Three-Year-Old With Gemini Neon and Astra"
slug: mira-3d-game-with-gemini-neon
date: 2026-12-29
featured: true
pubDate: 2026-12-29
draft: false
heroImage: ../../assets/mira-3d-game-with-gemini-neon/hero.webp
heroImageAlt: "The start screen of Mira's Magical Adventures 3D: the 3D superhero Mira runs with her lightning hammer under a rainbow, beside a cottage, a windmill and three rabbits, with the button BẮT ĐẦU CHƠI!"
description: "I built a 3D game in Godot for my daughter Mira with Gemini Neon and Astra, partly while traveling. Here are the snags we hit and what I learned about building with AI and testing my own work."
tags: ["AI", "Game Development", "Godot", "Blender", "Fatherhood", "Product Management", "Side Projects"]
---

While I was traveling to [Tây Ninh](/blog/two-rides-two-poems-two-postcards/), about 85 km from home, Gemini Neon and Astra kept building my daughter's 3D game on my MacBook. We finished it this morning. It's the first 3D game I've ever made, and being able to play it on my phone, my MacBook and a desktop browser is just mind-blowing.

My three-year-old, Mira, picked flying and lightning as her superpowers in the [AI cartoon studio](/blog/ai-cartoon-studio-for-my-daughter/) I built earlier this month. Her [first 3D cartoon looked like a horror movie](/blog/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/). Last week, her character started [flying through a 2D game](/blog/mira-magical-adventures-with-6-3-astra/). Now her character is in 3D with the same rabbits from our cartoons, in *Mira và ba chú thỏ đi lạc* (Mira and the Three Lost Rabbits). We built it in Godot 4.8 with Jolt Physics, and the same project exports as a Mac app and a browser game.

[**Play Mira's Magical Adventures 3D →**](/game/mira-adventures-3d/)

## The first superhero model couldn't move

The first 3D superhero model of Mira had no skeleton and couldn't move. I told the agents that this 3D Mira looked "frozen by Medusa." I exaggerated on purpose so they'd take the problem seriously and do better.

Astra later used that exact phrase in its report, after I'd forgotten saying it. The words you choose when you brief an agent matter. A vivid, specific phrase sticks with the agent and helps it make the right fix.

Next we tried the animated superhero from our 3D cartoon. Its face didn't look like my daughter. It wasn't the head we had approved for the cartoon.

So we brought over the exact character from the studio, with the approved head and hammer, and adapted 12 free, open-source animations from KayKit and Quaternius to its 60-bone skeleton. A character can cross a map while looking perfectly frozen, so we checked that the 3D character's legs actually moved when it walked and ran.

Then the cape. It looked frozen, like a wall on the 3D character's back. Instead of heavy cloth physics, we used a 160-triangle cape animated by a custom vertex shader. It ripples when the character stands still, streams back when it runs and billows when it flies.

![Superhero Mira seen from behind, flying above Mother Rabbit's cottage with her purple cape flowing, while the fly button reads HẠ CÁNH](../../assets/mira-3d-game-with-gemini-neon/flight.webp)

*The 3D Mira in flight. The BAY button switches to HẠ CÁNH.*

## Why are you lost?

In our first playable valley, the rabbits could follow Mira's character across a bridge and get home. I asked Astra to imagine standing where a lost rabbit stood.

"Your house is in clear sight. You can see your house right where you stand and then walk a straight line back to your house. So why are you lost?"

The rabbit could get home on its own, with almost no reason to need my daughter.

We rebuilt the valley more than twice as big and started each rabbit behind a ridge, out of sight of home. A butterfly guides Mira's character along winding paths marked by red mushrooms, yellow flowers and a windmill. A three-year-old can't rely on written directions yet, but she can recognize a mushroom.

Ready-made assets saved us from modeling the scenery: the cottage and windmill came from KayKit's Medieval Hexagon Pack, and the trees, plants and animated spider, frog and bee came from Quaternius.

![Mira standing in the courtyard facing Mother Rabbit's cottage, with Mother Rabbit by the door and the caption "Mẹ Thỏ: Mira ơi, ba bạn thỏ con đi lạc mất rồi! Con giúp cô tìm các bạn nhé!"](../../assets/mira-3d-game-with-gemini-neon/cottage-start.webp)

*Mother Rabbit asks Mira's character to find her three lost babies.*

## The snags we hit together

I didn't know what was causing most problems. I just told the agents what felt wrong.

"The cape looks like a wall." "Enter is too hard for her left hand." "Why is the browser smoother than my Mac?" "It stutters near the mushrooms." When the 3D Mira got stuck in the air, I wrote, "She can't land on my phone."

**Her hands.** Lightning was on Enter, too far from my daughter's hands. Her right hand uses the arrow keys and her left uses Space to fly. We moved lightning next to Space, to Z, F and Shift.

**Her choices.** At first the hammer zapped creatures automatically, which took the fun away. Now it only does that in the opening tutorial. After that, my daughter has to hit each creature three times herself. The spider chases Mira's game character and can bite it, but the character has no health bar and never dies. It flashes red and hops back. I also asked why the electricity couldn't crawl over the hammer before it struck. Now it crackles around the hammer, and fireworks and a rainbow appear when the rabbits get home. We disabled the Effekseer plugin in the released game and used only the engine's built-in effects.

**The stutter hunt.** Fixing stutters took the longest. The cartoon models were made for rendering videos, not for running live, and Mira's 3D model alone was about 373,000 polygons. The prototype ran at around 21 to 30 frames per second and froze on takeoff, lightning and hits. Cutting the characters' polygons by about 87 percent with a Blender script helped, while preserving their smooth shapes and cute faces.

Strangely, the browser version felt smoother than the Mac app. The Mac app used Apple's old OpenGL driver, while the browser used Metal. We switched the Mac game to the Forward Mobile renderer, which uses Vulkan and MoltenVK to draw through Metal, and kept a separate compatibility renderer for the web.

Flight and lightning froze on first use because their effects were only prepared then. Now those effects get ready behind the start screen. The first spider bite froze the game because of the red glow that turned on around the 3D Mira at that moment. Another stutter, which looked like a spider problem, came from that character's costume. Near the mushrooms, we replaced a magic stone's real-time lights with a simple halo. In the end, the game felt dramatically smoother.

**The browser and the phone.** The browser version couldn't use the fonts or emoji installed on my Mac, so Vietnamese letters and the rabbit portraits broke. We bundled the Be Vietnam Pro font and replaced the emoji with 12 SVG icons.

On my wide phone screen held sideways, the start button painted into the illustration drifted away from the real button, so we separated the art from the buttons.

In the last bug, the 3D Mira could fly but never land. One tap on the phone also counted as a mouse click because the engine emulates the mouse from touch (`emulate_mouse_from_touch`), so the character landed and took off again in the same moment. Now one button says BAY (fly) on the ground and HẠ CÁNH (land) in the air.

On my MacBook, the on-screen arrows, BAY and SẤM SÉT buttons also light up when the matching keys are pressed. They act as a keyboard trainer, showing a three-year-old what her fingers just pressed.

![The game running in a phone-sized landscape browser, with Mira flying, touch controls for BAY and SẤM SÉT on the left, arrow buttons on the right, and a Toàn màn hình button at the top](../../assets/mira-3d-game-with-gemini-neon/mobile-flight.webp)

*Touch controls for both thumbs in a phone browser held sideways.*

For phones and desktop browsers, Godot's WebGL 2 export is just static files, including `index.wasm` and `index.pck`, added to my existing Astro blog on Netlify, with no game server and no extra hosting cost. The [game's source code is on GitHub](https://github.com/thucldnguyen/mira-magical-adventures-3d).

## What the tests missed

Before writing this, I asked both agents to write down separately what happened. Their frame rates differed the most.

In an automated run of about four seconds on my MacBook, Gemini measured the finished Mac build at a locked 60 frames per second, with no stutter. Astra checked other Mac runs. Short ones landed between 58 and 60 frames per second. A screenshot tour averaged 48, including the cost of taking the screenshots, and an earlier one-minute run averaged 41. The scenes and lengths differed, so these numbers aren't a direct comparison. None measured the phone, so I played it there myself.

The first test of the butterfly guide passed because the simulated player already knew the route. It rescued all three rabbits even when the butterfly was a poor guide. I started my career in test automation, where I learned that a test only checks what it checks.

## What I took from it

**Plain observations are enough.** "Why is the browser smoother than my Mac?" led us to a driver problem. A PM doesn't need to know the cause. Notice what the user feels and describe it clearly.

**Design for the one player.** Every good change came back to a three-year-old: keys near her left hand, landmarks instead of words, a spider that bites her character but can't kill it, and a rabbit that actually needs her.

**Get more than one account, then check the game.** Both agents helped build the game, so I compared their accounts, checked the logs and played it myself.

## My daughter's first playtest

My daughter Mira played the game. She loves it and its 3D visuals, and the mission makes a lot of sense to her. She learned to use the lightning and flight abilities quite well. She still struggles with the arrow keys, so she needed quite some hand holding.

She defeated the bee and the frog just fine. Neither creature scared her much, so she was calm enough to remember her lightning strikes. The big black crawling spider frightened her. I don't know what to make of that yet. I helped her defeat the spider, and she was completely okay with it.

The [game is live](/game/mira-adventures-3d/) and listed in my [games collection](/game/).

Both agents can build, test and report on the game, and even grade each other's work. Neither replaces my taste as a dad who knows what makes the game entertaining for my daughter, or her own reaction when she plays. When I asked, "So why are you lost?" the rabbits could already get home. The hammer worked when it cast lightning by itself. Neither version was broken. But I wanted Mira to rescue rabbits that needed her, reach lightning with her small left hand and choose when to strike. Those choices came from knowing her.

Too much guidance, too much paternalism is annoying in game design, especially for a three-year-old. A voice kept reminding my daughter to use her lightning strikes, so we removed it in the latest update. She rejected that nagging voice wholeheartedly, in words that basically meant "hell no, don't tell me what to do":

"Hông đâu!"
