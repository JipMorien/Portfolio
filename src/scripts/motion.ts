// All page motion in one place: Lenis smooth scrolling, driven by GSAP's ticker so
// ScrollTrigger stays in sync, plus the entry and scroll animations.
//
// Markup hooks:
//   data-anim="up"          fade + rise in when scrolled into view
//   data-anim-group         its [data-anim] children animate in one staggered batch
//   data-split="chars"      title whose letters rise out of a mask (data-split-delay="0.2")
//   data-scrub-words        paragraph whose words light up as you scroll through it
//   data-parallax="-60"     element that drifts this many px while it crosses the screen

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export let lenis: Lenis | null = null;

export function initMotion() {
	const root = document.documentElement;
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (!reduceMotion) {
		lenis = new Lenis({
			lerp: 0.1, // lower = floatier
			wheelMultiplier: 1,
			anchors: { offset: -64 }, // in-page links (#about) glide instead of jumping
			autoRaf: false,
		});
		lenis.on('scroll', ScrollTrigger.update);
		gsap.ticker.add((time) => lenis?.raf(time * 1000));
		gsap.ticker.lagSmoothing(0);
	}

	// Coming back from a project page or reduced motion: show everything as-is
	if (!root.classList.contains('motion')) {
		root.classList.add('motion-ready');
		return;
	}

	document.fonts.ready.then(() => {
		splitTitles();
		revealOnScroll();
		scrubWords();
		parallax();
		root.classList.add('motion-ready');
		ScrollTrigger.refresh();
	});
}

function splitTitles() {
	gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
		const split = SplitText.create(el, { type: 'lines,chars', mask: 'lines', linesClass: 'split-mask' });
		const delay = Number(el.dataset.splitDelay ?? 0);
		const inHero = el.closest('.hero');
		gsap.set(el, { opacity: 1 });
		gsap.from(split.chars, {
			yPercent: 110,
			rotate: 4,
			duration: 1.1,
			ease: 'expo.out',
			stagger: 0.025,
			delay,
			scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 85%', once: true },
		});
	});
}

function revealOnScroll() {
	const groups = gsap.utils.toArray<HTMLElement>('[data-anim-group]');
	const grouped = new Set<HTMLElement>();

	groups.forEach((group) => {
		const items = gsap.utils.toArray<HTMLElement>(group.querySelectorAll('[data-anim]'));
		items.forEach((i) => grouped.add(i));
		gsap.fromTo(
			items,
			{ opacity: 0, y: 40 },
			{
				opacity: 1,
				y: 0,
				duration: 1,
				ease: 'expo.out',
				stagger: 0.08,
				delay: Number(group.dataset.animDelay ?? 0),
				scrollTrigger: group.closest('.hero') ? undefined : { trigger: group, start: 'top 85%', once: true },
			},
		);
	});

	gsap.utils
		.toArray<HTMLElement>('[data-anim]')
		.filter((el) => !grouped.has(el))
		.forEach((el) => {
			gsap.fromTo(
				el,
				{ opacity: 0, y: 40 },
				{
					opacity: 1,
					y: 0,
					duration: 1,
					ease: 'expo.out',
					scrollTrigger: { trigger: el, start: 'top 88%', once: true },
				},
			);
		});
}

function scrubWords() {
	gsap.utils.toArray<HTMLElement>('[data-scrub-words]').forEach((el) => {
		const split = SplitText.create(el, { type: 'words' });
		gsap.fromTo(
			split.words,
			{ opacity: 0.15 },
			{
				opacity: 1,
				ease: 'none',
				stagger: 0.1,
				scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
			},
		);
	});
}

function parallax() {
	gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
		gsap.to(el, {
			y: Number(el.dataset.parallax),
			ease: 'none',
			scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
		});
	});
}
