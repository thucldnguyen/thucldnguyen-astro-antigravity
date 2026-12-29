---
template: blog-post
title: "I Built a 3D Game for My Three-Year-Old With Gemini Neon and Astra"
slug: mira-3d-game-with-gemini-neon
date: 2026-12-29
pubDate: 2026-12-29
draft: false
heroImage: ../../assets/mira-3d-game-with-gemini-neon/hero.webp
heroImageAlt: "The start screen of Mira's Magical Adventures 3D: the 3D superhero Mira runs with her lightning hammer under a rainbow, beside a cottage, a windmill and three rabbits, with the button BẮT ĐẦU CHƠI!"
description: "I built a 3D game for my daughter Mira with Gemini Neon and Astra, partly while traveling. Here are the snags we hit and what I learned about building with AI and testing my own work."
tags: ["AI", "Game Development", "Fatherhood", "Product Management", "Side Projects"]
---

This morning I had a 3D game for my daughter.

I built it with Gemini Neon and Astra, and part of it happened while I was traveling to Tây Ninh, about 85 km from my home. My agents kept working on my MacBook while I was away. I had never made a 3D game before. This one runs on my phone, on my MacBook, and in a desktop browser.

That still feels a little mind-blowing to me.

Mira is three. She picked her superpowers, flying and lightning, in the [AI cartoon studio](/blog/ai-cartoon-studio-for-my-daughter/) I built for her earlier this month. Her [first 3D cartoon looked like a horror movie](/blog/i-asked-ai-for-a-cartoon-and-got-a-horror-movie/), and last week her character started [flying through a 2D game](/blog/mira-magical-adventures-with-6-3-astra/). Now her character is in 3D, with the same rabbits from our cartoons. The episode is called *Mira và ba chú thỏ đi lạc*. Mira and the Three Lost Rabbits.

[**Play Mira's Magical Adventures 3D →**](/game/mira-adventures-3d/)

## The first superhero model couldn't move

The first 3D superhero model of Mira had no skeleton, so the character couldn't move. I told the agents that this 3D Mira looked "frozen by Medusa." I chose such an exaggerated phrase on purpose. I wanted the agents to take the problem seriously and do better.

Later, Astra used that exact phrase in its report. I'd forgotten I'd ever said it, and reading the report brought it back to me. The words you choose when you brief an agent matter. A vivid, specific phrase sticks with the agent and helps it make the right fix.

Next we tried the animated superhero character from our 3D cartoon. I looked at that model and knew right away. The character's face didn't look like my daughter. It wasn't the head we had already approved for the cartoon.

So we brought over the exact character from the studio, with the approved head and her hammer, and gave her animations from free open-source packs. A character can travel across a map while looking perfectly frozen, so we checked that the 3D character's legs actually moved when it walked and ran.

Then the cape. It looked frozen, like a wall on the 3D character's back. Instead of heavy cloth physics, we gave the character a small cape driven by a shader. It ripples when the character stands still, streams back when it runs, and billows when it flies.

![Superhero Mira seen from behind, flying above Mother Rabbit's cottage with her purple cape flowing, while the fly button reads HẠ CÁNH](../../assets/mira-3d-game-with-gemini-neon/flight.webp)

*The 3D Mira in the air, with the cape streaming behind her. In flight, the button switches from BAY to HẠ CÁNH.*

## Why are you lost?

One question from me changed the whole valley. We already had a playable world. The rabbits could follow Mira's character, cross a bridge and get home.

I asked Astra to imagine standing where a lost rabbit stood.

"Your house is in clear sight. You can see your house right where you stand and then walk a straight line back to your house. So why are you lost?"

The rabbit could get home on its own. It had almost no reason to need my daughter.

So we rebuilt the valley and made it more than twice as big. Now each rabbit starts behind a ridge, where it can't see home. A butterfly guides Mira's character along winding paths marked by red mushrooms, yellow flowers and a windmill. A three-year-old can't rely on written directions yet, but she can recognize a mushroom.

![Mira standing in the courtyard facing Mother Rabbit's cottage, with Mother Rabbit by the door and the caption "Mẹ Thỏ: Mira ơi, ba bạn thỏ con đi lạc mất rồi! Con giúp cô tìm các bạn nhé!"](../../assets/mira-3d-game-with-gemini-neon/cottage-start.webp)

*The start of the adventure. Mother Rabbit asks Mira's character to find her three lost babies.*

## The snags we hit together

Most of my notes were plain observations about the game, its characters, and what my daughter would need. I didn't know the cause. I just knew what felt wrong.

"The cape looks like a wall." "Enter is too hard for her left hand." "Why is the browser smoother than my Mac?" "It stutters near the mushrooms." When the 3D Mira got stuck in the air, I wrote, "She can't land on my phone."

**Her hands.** Lightning was on Enter. Her right hand is on the arrow keys and her left hand is on Space to fly, so Enter was awkward. Lightning moved to keys next to Space, like Z, F and Shift.

**Her choices.** At first the hammer zapped creatures automatically. That took the fun away. Now the hammer only casts lightning by itself in the opening tutorial. After that, creatures need three hits that my daughter makes herself. The spider chases Mira's game character and can bite it, but that character has no health bar and never dies. It flashes red, hops back, and tries again. I also asked why the electricity couldn't crawl over the hammer before it struck. Now it crackles around the hammer, and fireworks and a rainbow appear when the rabbits get home.

**The stutter hunt.** This was the longest part. The cartoon models were made for rendering videos, not for running live. Mira's 3D model alone was about 373,000 polygons. The prototype ran at around 21 to 30 frames per second and froze on takeoff, lightning and hits. Cutting the characters down by about 87 percent helped.

Then a strange one. The browser version felt smoother than the Mac app. The Mac app was using Apple's old OpenGL driver, while the browser used Metal. We switched the Mac game to a newer renderer.

The other stutters hid in surprising places. Flight and lightning froze the first time because their effects were only prepared when first used, so now those effects get ready behind the start screen. The first spider bite froze the game because of the red glow on the 3D Mira, which turned on at the moment of the bite. A stutter that looked like a spider problem came from that character's costume. Near the mushrooms, a magic stone used real-time lights. We replaced those with a simple halo. In the end, the game felt dramatically smoother.

**The phone.** I played the game on my phone. On a wide phone screen held sideways, the start button painted into the illustration drifted away from the real button. We separated the art from the buttons.

Then the last bug. The 3D Mira could fly, but the character could never land. One tap on the phone was also counted as a mouse click, so it landed and took off again in the same moment. Now one button says BAY on the ground and HẠ CÁNH in the air. Fly, and land.

The on-screen arrows and the BAY and SẤM SÉT buttons aren't only for touch. On my MacBook, they also light up when the matching keys are pressed, like a keyboard trainer that shows a three-year-old what her fingers just pressed.

![The game running in a phone-sized landscape browser, with Mira flying, touch controls for BAY and SẤM SÉT on the left, arrow buttons on the right, and a Toàn màn hình button at the top](../../assets/mira-3d-game-with-gemini-neon/mobile-flight.webp)

*The same game in a phone browser, held sideways, with touch controls for both thumbs.*

Getting the game online was the easy part. For phones and desktop browsers, it's just static files added to my existing Astro blog on Netlify. There's no game server and no extra hosting cost.

## What the tests missed

When I decided to write about this, I asked both agents to write down what happened separately. The frame rates were the most interesting difference.

Gemini measured the finished Mac build at a locked 60 frames per second, with no stutter. That came from an automated run of about four seconds on my MacBook.

Astra checked other Mac runs. Short ones landed between 58 and 60 frames per second. A screenshot tour averaged 48, including the cost of taking the screenshots, and an earlier one-minute run averaged 41. The scenes and lengths differed, so these numbers aren't a direct comparison. And none of them measured the phone. I played it on my phone myself.

I started my career in test automation, and the butterfly reminded me of an old lesson.

The first test of the butterfly guide passed because the simulated player already knew the route. It rescued all three rabbits even when the butterfly was a poor guide. A test only checks what it checks. Only my daughter can tell us whether she understands the butterfly.

## What I took from it

**Plain observations are enough.** "Why is the browser smoother than my Mac?" was enough to find a driver problem. A PM's job was never to know the cause. It's to notice what the user feels and describe it clearly.

**Design for the one player.** Every good change came back to a three-year-old. Keys near her left hand. Landmarks instead of words. A spider that bites her character but can't kill it. A rabbit that actually needs her.

**Get more than one account, then check the game.** Both agents helped build the game, so neither account was the final word. I compared the two, checked the logs, and played the game myself.

The game is live, and you can [play it here](/game/mira-adventures-3d/) or find it in the [games collection](/game/). I'm showing it to friends and family first, before the toughest tester gets the phone.

Both agents can build the game, test it, and report back to me. They can even grade each other's work. Neither one replaces my taste as a dad who knows what makes the game entertaining for my daughter.

The rabbits could already get home when I asked, "So why are you lost?" The hammer worked when it cast lightning by itself. Neither version was broken. But I wanted Mira to rescue rabbits that needed her, reach lightning with her small left hand, and choose when to strike. Those choices came from knowing her. And when she finally plays, only she can tell us whether she understands the butterfly.
