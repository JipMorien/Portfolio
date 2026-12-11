---
title: TellTale
summary: An interactive reading story for the reading platform of educational publisher Zwijsen. Children who read carefully make better choices and get a better story.
tags: [React, TypeScript, Vite, Vitest, Prototyping]
year: 2026
featured: true
order: 2
repos:
  - label: GitHub
    url: https://github.com/JipMorien/zwijsen-prototypes
---

In the industry project of my fourth semester at Fontys, our team built prototypes for Zwijsen, a Dutch educational publisher working on a new reading platform for primary schools. TellTale is my prototype, made for children in Dutch years 5 and 6 (around 8 to 10 years old).

## See it in action

Short clips of the prototype. The app itself is in Dutch, so each clip has English captions.

<figure>
  <video src="/videos/telltale/telltale-read-choose-prove.webm" poster="/videos/telltale/telltale-read-choose-prove.jpg" controls muted playsinline preload="none"></video>
  <figcaption>Reading, choosing and proving the choice with a sentence from the story.</figcaption>
</figure>

<figure>
  <video src="/videos/telltale/telltale-puzzle.webm" poster="/videos/telltale/telltale-puzzle.jpg" controls muted playsinline preload="none"></video>
  <figcaption>A drag-and-drop puzzle about cause and effect.</figcaption>
</figure>

<figure>
  <video src="/videos/telltale/telltale-ending-teacher.webm" poster="/videos/telltale/telltale-ending-teacher.jpg" controls muted playsinline preload="none"></video>
  <figcaption>The ending for the child, and the separate overview for the teacher.</figcaption>
</figure>

<figure>
  <video src="/videos/telltale/telltale-pagi.webm" poster="/videos/telltale/telltale-pagi.jpg" controls muted playsinline preload="none"></video>
  <figcaption>Pagi reads along and has its own panel.</figcaption>
</figure>

## How it works

A child reads a story and makes choices along the way. The text tells you which choice makes sense, so a child who reads carefully picks the right one and ends up with a better story, or even the secret ending. A child who doesn't takes a detour, but never loses anything.

Guessing shouldn't pay off, and a timer would punish exactly the slow readers the tool is meant to help. So TellTale does a few other things instead:

- After a good choice, the child taps the sentence from the story that proves it. Two of the three sentences look similar but don't prove it, and there's one attempt.
- Clicking through a page much faster than anyone can read shows a friendly "that went really fast" check once. Nothing gets blocked.
- Detours are longer, so guessing costs more reading than reading carefully the first time.
- A separate overview for the teacher shows where a child might be guessing, instead of punishing the child for it.

## Built from feedback

We showed TellTale to Zwijsen on 30 November. I went through the transcript of that meeting and worked their points into the prototype: a calmer reading screen that shows one thing at a time, help when a child gets stuck, a drag-and-drop puzzle, pictures next to the text and with difficult words, and an end screen split into a friendly part for the child and an overview for the teacher.

## TellTale with Pagi

Zwijsen saw the interactive story as the base, with Pagi on top: a Tamagotchi-style character made by a teammate, which grows as a child reads. I merged the two into one prototype. Pagi reads along, reacts to moments in the story, and only rewards real understanding, like proving a choice or finding the secret ending.

For presenting, I added a demo mode: a small presenter menu to start over as a new child, jump to any chapter, skip ahead a school day and highlight the right answer. I also recorded a demo video based on our demo script.

## Under the hood

- React 19 and TypeScript, built with Vite.
- The game rules live in a separate engine of pure functions without React, so they're easy to test and could later move to a server.
- A story is data: a graph of decisions, passages, puzzles and endings. New stories can be added without programming.
- Unit tests with Vitest. A story test fails if a distractor sentence doesn't actually appear in the text.
- Progress is saved on the device with localStorage, so no personal data leaves it.
