---
template: blog-post
title: "Your AI Coding Agent Is Only as Good as Yesterday's Spec"
slug: ai-coding-agent-yesterdays-spec
date: 2027-01-01
pubDate: 2027-01-01
draft: false
heroImage: ../../assets/ai-coding-agent-yesterdays-spec/hero.webp
heroImageAlt: "In a software factory, robotic arms assemble glowing code modules on a conveyor beneath a blueprint whose yellowed, torn section shows an outdated design. Scanner gates test the modules with a green check and a red warning flag, while a human inspector compares the old blueprint with a finished module."
description: "A new study of 257 OpenSpec repositories shows how fast specs drift from code and stay stale. Here is why I treat specifications as a selective risk-management investment, not a universal methodology."
tags: ["AI", "Product Management", "Software Engineering", "Spec-Driven Development"]
---

Spec-driven development sounds like a clean fix for messy AI coding. Write the intended behavior in a repository file, hand it to a coding agent, and build from a shared source of truth.

As a product manager working on complex enterprise software, I liked that idea until I read a December 2026 study on what happens to those files after the first merge. It pushed me to a different view: specifications should be treated as a risk-management investment, not a universal development methodology.

## 1. The research that changed my thinking

In [Spec Decay in OpenSpec: An Empirical Study of Spec-Code Contradictions](https://arxiv.org/abs/2612.40537), Samra Mehboob and Yannic Noller (Ruhr University Bochum) measure how often later changes contradict an existing specification. They studied 257 open-source OpenSpec repositories from the SpecMine dataset: 79 in Python, 26 in Java, and 152 in TypeScript, cloned on November 3, 2026.

A jury of three open-weight LLMs (DeepSeek V4.1 Flash, GLM-5.3-Flash, and GPT-OSS-120B) linked specification scenarios to tests written in the same OpenSpec change, then judged by majority vote whether later test edits or failing original tests on newer code contradicted those scenarios.

One example from the paper shows how ordinary this drift is. In a TypeScript CLI called `auq`, a scenario required `auq history --json` to print a JSON array. A later commit added pagination, wrapped the output in an `{ items, pagination }` object, and updated the test. The specification never changed.

In Python and TypeScript, the jury flagged scenario-test contradictions in 10.1% of 2,258 pairs with a later test edit, across 37 of 74 affected repositories (Java had zero in 66 pairs). For scenario-code contradictions, it flagged 7.7% of 981 checked scenarios at the cutoff, and 4.3% of 1,092 followed commit by commit. In 45 of those 47 commit-by-commit cases, the same commit updated both code and test while leaving the spec alone.

Raw AI flags are noisy, so the authors manually validated 143 reported contradictions (with a second rater checking 41 cases). They confirmed 61% of scenario-test flags (60 of 98) and 53% of scenario-code flags at the cutoff (25 of 45, weighted by language, margin of error up to 10 points). Roughly 39% to 47% of the AI flags were false positives.

Even with that filter, the persistence findings stand out. Of 212 followed scenario-test contradictions, 69.8% (148 pairs) still had an unchanged scenario at the cutoff. Four months after a contradicting test edit, 75% in Python and 68% in TypeScript remained untouched. When teams did update a contradicted scenario (64 pairs), 56.3% deleted it; only 31.3% (20 pairs, or 9.4% of the 212) rewrote it to match the test.

The study has real limits. It covers open-source OpenSpec repositories only, so results may differ in enterprise codebases or tools like Spec Kit and Kiro. It only tracks tests whose assertions were later edited, and it only catches code contradictions that break a linked test. Still, the pattern is clear: teams keep code and tests aligned while specs quietly rot.

## 2. The uncomfortable realization

Documentation has gone stale for decades. When a wiki page lagged the code, a human engineer checked git blame, asked a teammate, and moved on.

What changed is that specifications now serve as direct instructions for autonomous coding agents.

Mehboob and Noller do not test whether stale specs cause agents to ship bugs; they leave downstream defect impact as future work. Still, the failure mode is easy to see in enterprise software. Imagine a team intentionally changes an audit-log retention rule or a permissions boundary, updates the code and tests, and forgets the spec. Months later, a coding agent picks up a nearby ticket, reads the stale spec as truth, and faithfully restores the old behavior.

The agent did not hallucinate. It followed yesterday's spec to the letter and reversed an intentional product change.

## 3. Why I don't believe in specifying everything

Seeing that risk, teams often reach for 100% spec coverage. I think that makes the problem worse.

Every persistent specification carries a maintenance tax. More spec files mean more places for silent contradictions to accumulate. Even in repositories built around OpenSpec, most contradicted scenarios sat untouched for months, and over half of the updates simply deleted them.

For prototypes, disposable experiments, and low-risk UI tweaks, maintaining permanent contracts costs more than the risk it mitigates. Maximizing specification coverage is the wrong objective. High coverage paired with weak hygiene just gives coding agents more stale instructions to trust.

## 4. Living contracts, selectively applied

I prefer matching specification weight to the cost of getting a behavior wrong:

- **Persistent behavioral contracts** for high-impact or externally depended-upon behavior: public API schemas, billing calculations, role-based permissions, compliance and audit rules, and downstream data exports.
- **Lightweight acceptance criteria and automated tests** for ordinary functionality, where tests and code review carry intent cleanly.
- **Exploratory validation** for prototypes and disposable experiments, where fast learning beats permanent documentation.

Behaviors should move across tiers as obligations shift. When an internal endpoint becomes a customer integration, promote it into a persistent contract. When a legacy export is retired, delete its contract so it cannot mislead a future agent.

Tier choice depends on downstream dependencies and failure consequences, not how prominent a feature looks in a demo. A quiet permissions check or JSON schema contract matters far more than a flashy settings page.

## 5. The unsolved question: Who decides what's true?

In their ethics note, Mehboob and Noller observe that a contradiction never proves who erred, because their study does not decide whether the spec or the code is right.

When the spec, tests, and production behavior disagree, none of them should win automatically. An AI agent should not silently rewrite the spec to match code, which can bless a regression. Nor should it rewrite code to match an obsolete spec, which can undo a deliberate product shift.

Someone has to adjudicate intended behavior using domain knowledge, customer expectations, and evidence. In an earlier post, [Who Investigates the Future? Humans Verifying AI Findings](/blog/future-of-police-investigation/), I wrote about a similar dynamic: AI narrows the search by flagging candidates, while humans verify what is true. Here, an automated check can flag drift even with 40% noise, but a human must still make the call.

That adjudication is an increasingly valuable responsibility for product managers. As agents write code and tests faster, deciding what the product should do when artifacts disagree becomes core PM work.

## 6. From opinion to experiment

This selective-contract model is a hypothesis, not something validated by the paper or an experiment I have already run. To test it on an enterprise team, I would run a six-week experiment on five to ten critical behaviors with real downstream stakes.

Following the paper's recommendation, I would link each persistent contract to its automated tests in CI and require human review whenever a linked test assertion changes without a matching spec edit. Over six weeks, I would measure five things:

- **Confirmed contradictions:** how many flagged drifts reflect real disagreements.
- **Escaped regressions:** whether stale specs or missed drifts reach production.
- **False positives:** how much alert noise the team clears, keeping the paper's 39% to 47% unconfirmed rate in mind.
- **Specification maintenance time:** hours spent updating, promoting, and retiring contracts.
- **Time spent resolving ambiguity:** how long PMs and engineers take to settle disagreements.

If maintenance time and false-positive noise outweigh the regressions prevented, the scope is too wide. If it catches real intent drift cheaply, it earns its keep.

The future of software engineering isn't about writing specifications for everything. It's about knowing which product truths are worth preserving, keeping them accurate, and knowing who gets to decide when reality changes.
