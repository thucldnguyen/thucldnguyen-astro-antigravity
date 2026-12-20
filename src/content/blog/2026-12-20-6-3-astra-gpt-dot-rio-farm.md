---
template: blog-post
title: "6.3 Astra Had the Eye. GPT Dot Shipped the Website."
slug: 6-3-astra-gpt-dot-rio-farm
date: 2026-12-20
pubDate: 2026-12-20
heroImage: ../../assets/6-3-astra-gpt-dot-rio-farm/hero.webp
heroImageAlt: "Illustration of a phone showing a farm storefront, alongside browser frames that follow macadamia from orchard to package."
description: "6.3 Astra critiqued my family’s farm website. GPT Dot rebuilt it, tested it in a browser, and sent a recording. What changed since my February OpenClaw rebuild."
tags: ["AI", "Personal AI Assistants", "OpenClaw", "Product Management", "Side Projects"]
---

6.3 Astra didn’t write a line of code for [Rio Farm](https://riofarm.vn/). It still changed what we shipped.

Back in February, I [rebuilt my family’s farm website with OpenClaw](https://thucldnguyen.com/blog/openclaw-riofarm-demo/) from my phone while rocking Mino to sleep. Clawy ran browser tests. They passed. I still found the floating Zalo button covering the checkout drawer when I tried the site myself.

So the surprise this time wasn’t that an agent could build a website. I already knew that. It was how much of the work I could hand off, and how little I had to take on faith.

## 6.3 Astra knew what the first draft was missing

Miro, my GPT Dot, built a first preview. It looked better than the live site. It still felt like a stack of storefront components.

I showed both versions to **6.3 Astra** in a regular ChatGPT conversation. I wanted progressive disclosure: give people a reason to keep scrolling, not just make the same cards fade in. Astra turned that into a design brief. Open on the real orchard. Let the image pull back as you scroll. Show where the macadamia grows, what the nut looks like, and how it ends up in the yellow bag.

I gave that brief to Miro. Miro built a second preview without replacing the first. Then it opened the site in a browser, checked it on desktop and mobile, and sent me screenshots and a short recording of the scroll.

A screenshot can show you a beautiful hero. The video showed me what I actually asked for: the orchard receding into a frame and the story moving from tree to nut to bag. I could judge the rhythm without guessing from the code or a green test report.

## I stopped turning everything into a ticket

I wanted visitors to be able to switch among Vietnamese, English, and Korean. Miro shipped the switcher and translated homepages without me writing a single translation. The full catalog and journal are still in Vietnamese, and the site tells visitors that before they follow those links.

Then I pasted a messy Facebook caption and a pile of photos. It mixed a tourism conference with a sales update about Chilean raisins. I didn’t tell Miro how to split it. It published [the conference recap](https://riofarm.vn/blog/rio-macca-hoi-nghi-du-lich-lam-dong-bangkok/) and [the raisin announcement](https://riofarm.vn/blog/nho-kho-chile-ba-mau/) separately. When I asked for a product listing, it added a [product page](https://riofarm.vn/product/nho-kho-chile/) and linked it back to the announcement.

The most useful surprise came after the redesign. I asked Miro to audit the site. It found a checkout that told customers their order had been received, cleared the cart, and sent nothing. It replaced that with a Zalo handoff that keeps the cart intact. It fixed the contact form code and cleaned up conflicting search URLs. On the security side, it removed a vulnerable build dependency: the npm audit went from 14 findings to four, with no high or critical findings left. Four moderate findings remained. That’s the kind of distinction I want an agent to make.

## Keep the judgment. Delegate the in-between.

I still picked the direction and approved what went live. I didn’t have to write every ticket between those decisions, change models inside OpenClaw, or rerun a browser test to see whether the work was real.

Next time I want to improve a site, I won’t ask one agent to make it better and hope we mean the same thing. I’ll get a critique, turn it into something I can recognize in a browser, and ask the agent to show me.

In February, I was impressed that an agent could ship from a chat. This time, I was impressed by how easy it was to tell what I should actually ship.
