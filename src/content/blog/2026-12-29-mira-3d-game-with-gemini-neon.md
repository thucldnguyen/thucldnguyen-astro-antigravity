---
template: blog-post
title: "I Built a 3D Game for My Three-Year-Old With Gemini Neon and Astra"
slug: mira-3d-game-with-gemini-neon
date: 2026-12-29
pubDate: 2026-12-29
draft: false
heroImage: ../../assets/mira-3d-game-with-gemini-neon/hero.webp
heroImageAlt: "The start screen of Mira's Magical Adventures 3D: superhero Mira runs with her lightning hammer under a rainbow, beside a cottage, a windmill and three rabbits, with the button BẮT ĐẦU CHƠI!"
description: "I built a 3D game for my daughter Mira with Gemini Neon and Astra, partly while traveling. Both agents wrote down what happened separately. Here's what their reports taught me about building with AI and testing my own work."
tags: ["AI", "Game Development", "Fatherhood", "Product Management", "Side Projects"]
---

This morning I had a 3D game for my daughter.

I didn't build it alone. I built it with Gemini Neon and Astra, and part of it happened while I was traveling to Tây Ninh, about 85 km from my home.

Gemini Neon built the first playable episode. I brought Astra in, running in Codex on my MacBook, to evaluate it. Then I asked Astra to build too, and sometimes the two worked side by side. When I ran out of Codex credits, Gemini kept going, and the game got finished. It runs on my phone, on my MacBook, and in a desktop browser.

That still feels a little mind-blowing to me.

Mira is three. Earlier this month I wrote about [building an AI cartoon studio for her](/blog/ai-cartoon-studio-for-my-daughter/), and about [the 3D cartoon that started out looking like a horror movie](/blog/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/). She picked her superpowers back then. Flying and lightning. Last week she went from watching herself fly to [flying through her own 2D game](/blog/mira-magical-adventures-with-6-3-astra/). This new game brings that superhero into 3D, with the same Mira and the same rabbits from our cartoons. The episode is called *Mira và ba chú thỏ đi lạc*. Mira and the Three Lost Rabbits.

[**Play Mira's Magical Adventures 3D →**](/game/mira-adventures-3d/)

I had never made a 3D game before. So when I wanted to write about this, I didn't want only my memory of it. I asked both agents to report on the build. Each wrote its own report, and Astra hadn't read Gemini's.

The two reports mostly agree. Where they don't, it got interesting.

## It started with the wrong Mira

The first Mira couldn't move. According to Gemini, the early model had no skeleton, so she stood there like a statue.

Then Gemini brought in the rigged superhero from our 3D cartoon. I looked at her and knew right away. That wasn't her face. It wasn't the head we had already approved for the cartoon.

So Gemini exported the exact character from the studio, with the approved head and her hammer, and gave her animations from free open-source packs.

While Gemini upgraded the world around her, Astra worked on an optional way for her to move, using those animation packs and superhero poses from the cartoon. It added a check that her leg bone actually moved her body as she walked and ran. A character can travel across a map while looking perfectly frozen.

Then the cape. It looked frozen, like a wall on her back. Instead of heavy cloth physics, we gave her a small cape driven by a shader. It ripples when she stands still, streams back when she runs, and billows when she flies.

![Superhero Mira seen from behind, flying above Mother Rabbit's cottage with her purple cape flowing, while the fly button reads HẠ CÁNH](../../assets/mira-3d-game-with-gemini-neon/flight.webp)

*Mira in the air, with the cape streaming behind her. In flight, the button switches from BAY to HẠ CÁNH.*

## Why are you lost?

Astra remembers one moment best. We already had a playable world. The rabbits could follow Mira, cross a bridge and get home.

I asked Astra to imagine standing where a lost rabbit stood.

"Your house is in clear sight. You can see your house right where you stand and then walk a straight line back to your house. So why are you lost?"

The rabbit could get home on its own. It had almost no reason to need my daughter.

So Astra rebuilt the valley. It grew from 84 by 72 meters to 128 by 112, about 2.37 times the area. Astra hid the rabbits behind ridges and gave each winding route its own landmarks. White Rabbit's way home passes red mushrooms. Golden Rabbit's crosses the river and turns at yellow flowers. Gray Rabbit's goes past the windmill and sunflowers. A three-year-old can't rely on written directions yet, but she can recognize a mushroom.

Astra turned my question into two checks. Does a ridge block the straight line home? Can the rabbit still walk home?

Astra also made a butterfly to guide Mira along the way.

![Mira standing in the courtyard facing Mother Rabbit's cottage, with Mother Rabbit by the door and the caption "Mẹ Thỏ: Mira ơi, ba bạn thỏ con đi lạc mất rồi! Con giúp cô tìm các bạn nhé!"](../../assets/mira-3d-game-with-gemini-neon/cottage-start.webp)

*The start of the adventure. Mother Rabbit asks Mira to find her three lost babies.*

## The snags we hit together

Most of what I reported was plain observation. I didn't know the cause. I just knew what felt wrong.

The cape looks like a wall. Enter is too hard for her left hand. Why is the browser smoother than my Mac? It stutters near the mushrooms. She can fly, but she can't land on my phone.

**Her hands.** Lightning was on Enter. Her right hand is on the arrow keys and her left hand is on Space to fly, so Enter was awkward. Lightning moved to keys next to Space, like Z, F and Shift.

**Her choices.** At first the hammer zapped creatures automatically. That took the fun away. Now auto-lightning only happens at the opening flowers, as a tutorial. Creatures need three hits she makes herself. The spider chases her and can bite her, but she has no health bar and never dies. She flashes red, hops back, and tries again.

**Her magic.** I also asked why the electricity couldn't run over her hammer before it struck. Astra added arcs of lightning around the hammer. It also added her flight effects, hearts, fireworks and the rainbow that appears when the rabbits get home.

**The stutter hunt.** This was the longest part. The cartoon models were made for rendering videos, not for running live. Mira was about 373,000 polygons and each rabbit about 195,000. The prototype ran at around 21 to 30 frames per second and froze on takeoff, lightning and hits. Cutting the characters down by about 87 percent helped.

Astra had done some of the early performance work. It grouped effects together to draw them more cheaply, reduced the cost of shadows and built a timed test to measure performance.

Then a strange one. The browser version felt smoother than the Mac app. Gemini traced it to the Mac app running on Apple's old OpenGL driver, while the browser was drawing through Metal. The Mac game moved to Godot's Forward Mobile renderer.

Flight and lightning still froze the first time, for about 140 milliseconds. Those effects were being prepared only when first used, and an earlier attempt to prepare them ahead of time put them off camera, where they never got prepared. The fix prepares them behind the start screen, where the camera can see them.

The first spider bite froze the game for a split second. Gemini found that the red glow on Mira was switched on at the moment of the bite, and that made the graphics recompile. Now the glow is ready from the start, at zero strength. A stutter that looked like a spider problem came from Mira's costume.

Near the mushrooms it stuttered again. Gemini traced this one to a magic stone that used the only real-time lights in the valley. The stone kept its glow, but with a simple halo instead of a real light.

**The phone.** Gemini put together the Mac app, the web version and the touch controls. I played the game on my phone. On a wide 20:9 phone screen, held sideways, the start button painted into the illustration drifted away from the real button. We separated the art from the buttons.

Then the last bug. She could fly, but she could never land. One tap on the phone was also counted as a mouse click, so she landed and took off again in the same moment. Now one button says BAY on the ground and HẠ CÁNH in the air. Fly, and land.

The on-screen arrows and the BAY and SẤM SÉT buttons aren't only for touch. On my MacBook, they also light up the moment the matching keys are pressed, like a keyboard trainer that shows a three-year-old what her fingers just pressed.

![The game running in a phone-sized landscape browser, with Mira flying, touch controls for BAY and SẤM SÉT on the left, arrow buttons on the right, and a Toàn màn hình button at the top](../../assets/mira-3d-game-with-gemini-neon/mobile-flight.webp)

*The same game in a phone browser, held sideways, with touch controls for both thumbs.*

## Two reports from two builders

Gemini's report says the finished Mac build runs at a locked 60 frames per second, with no stutter on flight, lightning or a spider bite.

Astra read the same project and was more careful. The later Mac logs it looked at ran between 58.3 and 60.0 frames per second, over short runs of a few seconds. A saved screenshot tour reported 48.0, and that includes the cost of taking the screenshots. An earlier 60-second run averaged 41.1. Astra's point is that these runs used different scenes and lengths, so they don't prove an exact speedup. And none of them measures the phone.

Astra also hadn't tested my phone and hadn't checked the public link. Playing it on my phone is my part of the story.

At my request, Astra had set up a shared backlog and a handoff script in the project. They recorded the current task, who owned it and what to check next. When my Codex credits ran out, Gemini used those notes to keep going without me explaining the whole game again.

When Astra came back to review the later changes, it found that the README still said the hammer helps a creature when Mira stops near it. The newer code needed three hits she makes herself. The notes made switching tools possible. They didn't stay true.

I started my career in test automation. One habit stayed with me. A passing test only tells you what the test checked.

Astra wrote the butterfly guide. It also wrote the test that made the guide look better than it was. Its first simulated player knew every turn in advance. Astra had given its own tester the answers, so that player could rescue all three rabbits even when the butterfly was a poor guide.

The second player could only see where the butterfly was relative to Mira. It stalled 1.24 meters from the start, then got stuck at a bend. Astra changed how far ahead the butterfly flew and when it signaled a turn. Eventually, in the earlier version where the hammer still helped Mira automatically, the player brought all three rabbits home. The test told us that a player could follow the butterfly. Only Mira can tell us whether she understands it.

## What I took from it

**Plain observations are enough.** I never had to name a shader. "Why is the browser smoother than my Mac?" was enough to find a driver problem. A PM's job was never to know the cause. It's to notice what the user feels and describe it clearly.

**Design for the one player.** Every good change came back to a three-year-old. Keys near her left hand. Landmarks instead of words. A spider that bites but can't kill her. A rabbit that actually needs her.

**Get more than one account, then check the game.** I asked Gemini and Astra to write down what happened separately. Both had worked on the game. Astra could tell me exactly how it had managed to fool its own butterfly test. Gemini could tell me what happened when the spider made the game hitch. When their accounts differed, I had the code, the logs and a game I could open on my phone. A passing test only tells you what the test checked, no matter which builder wrote it.

**The notes drift.** A handoff file is only useful while it matches the product. Someone still has to read the real thing.

For phones and desktop browsers, the 3D game is just static files, mainly `index.wasm` and `index.pck`, added to my existing Astro blog on Netlify. There's no game server and no extra hosting cost.

The game is live, and you can [play it here](/game/mira-adventures-3d/) or find it in the [games collection](/game/). I'm showing it to friends and family first, before the toughest tester gets the phone.

Two agents can build a world for one small player and write a report about it. Neither of them can tell me what Mira thinks the first time she sees the butterfly.
