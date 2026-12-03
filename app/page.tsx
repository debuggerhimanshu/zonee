'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type Lenis from 'lenis';
import { ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Box, Check, ChevronDown, CircleHelp, Clock3, MapPin, Menu, PackageCheck, ShieldCheck, Sparkles, X } from 'lucide-react';
import { SITE_NAME, courierBrands, features, steps } from '@/data/site';


function splitHeadingWords(heading: HTMLElement): HTMLElement[] {
  const existingProblemWords = Array.from(heading.querySelectorAll<HTMLElement>('.problem-word'));
  if (existingProblemWords.length) return existingProblemWords;

  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!node.textContent?.trim() || parent?.closest('svg, [aria-hidden="true"]')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

  textNodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    (node.textContent ?? '').split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
        return;
      }
      const mask = document.createElement('span');
      mask.className = 'heading-word-mask';
      const word = document.createElement('span');
      word.className = 'heading-word';
      word.textContent = part;
      mask.appendChild(word);
      fragment.appendChild(mask);
    });
    node.parentNode?.replaceChild(fragment, node);
  });

  return Array.from(heading.querySelectorAll<HTMLElement>('.heading-word'));
}

function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#top" aria-label={`${SITE_NAME} home`}><Image className="brand-full-logo" src="/logos/zonee-full.svg" alt="" width={720} height={174}/><Image className="brand-solo-logo" src="/logos/zonee-solo.svg" alt="" width={296} height={204}/></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let lenis: Lenis | undefined;
    let removeLenisTicker: (() => void) | undefined;
    let featureMedia: { revert: () => void } | undefined;
    let unlockPage: (() => void) | undefined;
    let startHeroIntro: (() => void) | undefined;
    let voiceNoteCleanup: (() => void) | undefined;
    let cancelled = false;
    let cursorCleanup: (() => void) | undefined;
    let onScroll: (() => void) | undefined;
    const init = async () => {
      const [{ gsap }, { ScrollTrigger }, LenisModule] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'), import('lenis'),
      ]);
      if (cancelled) return;
      const Lenis = LenisModule.default;
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      ctx = gsap.context(() => {
        if (!reduce) {
          const heroIntro = gsap.timeline({ paused: true });
          gsap.set('.site-header .brand', { xPercent: -160, autoAlpha: 0 });
          gsap.set('.desktop-nav a', { yPercent: -180, autoAlpha: 0 });
          gsap.set('.site-header .nav-cta', { xPercent: 140, autoAlpha: 0 });
          gsap.set('.hero-wave', { yPercent: 110 });
          gsap.set('.hero-student', { xPercent: -140, autoAlpha: 0 });
          gsap.set('.hero-helper', { xPercent: 140, autoAlpha: 0 });
          gsap.set('.hero-testimonial', { yPercent: 80, autoAlpha: 0 });
          gsap.set('.hero-testimonial-line > span', { yPercent: 115, autoAlpha: 0 });
          gsap.set('.hero-title-word, .hero-copy-line > span, .hero-action-mask > *', { yPercent: 115, autoAlpha: 0 });
          heroIntro
            .to('.hero-wave', { yPercent: 0, duration: 1.2, ease: 'power3.out' }, 0)
            .to('.site-header .brand', { xPercent: 0, autoAlpha: 1, duration: 0.85, ease: 'power3.out' }, 0)
            .to('.desktop-nav a', { yPercent: 0, autoAlpha: 1, duration: 0.65, stagger: 0.09, ease: 'power3.out' }, 0.12)
            .to('.site-header .nav-cta', { xPercent: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' }, 0.08)
            .to('.hero-student', { xPercent: 0, autoAlpha: 1, duration: 1.05, ease: 'power3.out' }, 0.18)
            .to('.hero-helper', { xPercent: 0, autoAlpha: 1, duration: 1.05, ease: 'power3.out' }, 0.25)
            .to('.hero-testimonial', { yPercent: 0, autoAlpha: 1, duration: 0.68, ease: 'power3.out' }, 0.16)
            .to('.hero-testimonial-line > span', { yPercent: 0, autoAlpha: 1, duration: 0.56, stagger: 0.1, ease: 'power3.out' }, 0.25)
            .to('.hero-title-word', { yPercent: 0, autoAlpha: 1, duration: 0.78, stagger: 0.12, ease: 'power3.out' }, 0.28)
            .to('.hero-copy-line > span', { yPercent: 0, autoAlpha: 1, duration: 0.72, stagger: 0.12, ease: 'power3.out' }, 1.02)
            .to('.hero-action-mask > *', { yPercent: 0, autoAlpha: 1, duration: 0.72, stagger: 0.13, ease: 'power3.out' }, 1.25);
          startHeroIntro = () => heroIntro.play(0);
        }
        const voiceListeners: Array<() => void> = [];
        const bindVoiceNote = (imageSelector: string, noteSelector: string) => {
          const image = document.querySelector<HTMLElement>(imageSelector);
          const words = gsap.utils.toArray<HTMLElement>(`${noteSelector} .hero-note-word`);
          if (!image || !words.length) return;
          gsap.set(words, { yPercent: 115, autoAlpha: 0 });
          if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
          const enter = () => {
            gsap.killTweensOf(words);
            if (reduce) gsap.set(words, { yPercent: 0, autoAlpha: 1 });
            else gsap.to(words, { yPercent: 0, autoAlpha: 1, duration: 0.58, stagger: 0.075, ease: 'power3.out', overwrite: true });
          };
          const leave = () => {
            gsap.killTweensOf(words);
            if (reduce) gsap.set(words, { yPercent: 115, autoAlpha: 0 });
            else gsap.to(words, { yPercent: 115, autoAlpha: 0, duration: 0.4, stagger: { each: 0.055, from: 'end' }, ease: 'power2.in', overwrite: true });
          };
          image.addEventListener('pointerenter', enter);
          image.addEventListener('pointerleave', leave);
          voiceListeners.push(() => {
            image.removeEventListener('pointerenter', enter);
            image.removeEventListener('pointerleave', leave);
          });
        };
        bindVoiceNote('.hero-helper img', '.hero-note-bringing');
        bindVoiceNote('.hero-student img', '.hero-note-thanks');
        voiceNoteCleanup = () => voiceListeners.forEach((cleanup) => cleanup());
        const introLoader = document.querySelector<HTMLElement>('.intro-loader');
        const introPanels = gsap.utils.toArray<HTMLElement>('.intro-panel', introLoader ?? undefined);
        const logoFill = introLoader?.querySelector<HTMLElement>('.intro-logo-fill');
        if (introLoader && logoFill && introPanels.length === 3) {
          const root = document.documentElement;
          const previousOverflow = root.style.overflow;
          let pageLocked = true;
          root.style.overflow = 'hidden';
          unlockPage = () => {
            if (!pageLocked) return;
            root.style.overflow = previousOverflow;
            pageLocked = false;
          };

          if (reduce) {
            gsap.set(introLoader, { autoAlpha: 0, pointerEvents: 'none' });
            unlockPage();
            unlockPage = undefined;
          } else {
            gsap.set(logoFill, { clipPath: 'inset(100% 0% 0% 0%)' });
            gsap.timeline({
              onComplete: () => {
                gsap.set(introLoader, { pointerEvents: 'none' });
                unlockPage?.();
                unlockPage = undefined;
              },
            })
              .to(logoFill, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.45, ease: 'power3.inOut' })
              .to(introPanels[2], { yPercent: -101, duration: 1, ease: 'power3.inOut', onComplete: () => { startHeroIntro?.(); startHeroIntro = undefined; } }, '+=0.12')
              .to(introPanels[1], { yPercent: -101, duration: 1, ease: 'power3.inOut' }, '<+0.14')
              .to(introPanels[0], { yPercent: -101, duration: 1, ease: 'power3.inOut' }, '<+0.14')
              .to(introLoader, { autoAlpha: 0, duration: 0.18, ease: 'power1.out' }, '-=0.08');
          }
        }
        if (!reduce) {
          lenis = new Lenis({
            autoRaf: false,
            smoothWheel: true,
            lerp: 0.1,
            syncTouch: true,
            syncTouchLerp: 0.075,
            touchMultiplier: 1,
            wheelMultiplier: 1,
            anchors: true,
            respectReducedMotion: true,
          });
          lenis.on('scroll', () => ScrollTrigger.update());
          const updateLenis = (time: number) => lenis?.raf(time * 1000);
          gsap.ticker.add(updateLenis);
          gsap.ticker.lagSmoothing(0);
          removeLenisTicker = () => gsap.ticker.remove(updateLenis);
        }
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.fromTo(el, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });
        featureMedia = gsap.matchMedia();
        featureMedia.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
          const grid = document.querySelector<HTMLElement>('.feature-grid');
          const section = grid?.closest<HTMLElement>('.features-section');
          if (!grid || !section) return;
          const cards = gsap.utils.toArray<HTMLElement>('.feature-card', grid);
          if (cards.length !== 3) return;
          const [leftCard, centerCard, rightCard] = cards;
          const stackCards = () => {
            gsap.set(cards, { clearProps: 'transform,zIndex' });
            const leftRect = leftCard.getBoundingClientRect();
            const centerRect = centerCard.getBoundingClientRect();
            const rightRect = rightCard.getBoundingClientRect();
            const centerX = centerRect.left + centerRect.width / 2;
            const fanOffset = Math.min(76, centerRect.width * 0.19);
            gsap.set(leftCard, {
              x: centerX - fanOffset - (leftRect.left + leftRect.width / 2),
              y: 12,
              rotation: -7,
              zIndex: 2,
              transformOrigin: 'center center',
            });
            gsap.set(centerCard, { x: 0, y: 0, rotation: 0, zIndex: 3, transformOrigin: 'center center' });
            gsap.set(rightCard, {
              x: centerX + fanOffset - (rightRect.left + rightRect.width / 2),
              y: 24,
              rotation: 7,
              zIndex: 1,
              transformOrigin: 'center center',
            });
          };

          grid.classList.add('feature-grid-scroll-active');
          stackCards();
          let spreadFinished = false;
          const spread = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: () => {
                const gridOffset = grid.getBoundingClientRect().top - section.getBoundingClientRect().top;
                const viewportBottom = window.innerHeight;
                const sectionTop = viewportBottom - gridOffset - grid.offsetHeight / 2;
                return `top ${Math.round(sectionTop)}px`;
              },
              end: () => `+=${Math.max(520, Math.round(window.innerHeight * 0.55))}`,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefreshInit: stackCards,
              onUpdate: (trigger) => {
                const finished = trigger.progress >= 1;
                grid.classList.toggle('feature-grid-scroll-active', !finished);
                if (finished && !spreadFinished) gsap.set(cards, { clearProps: 'transform,zIndex' });
                spreadFinished = finished;
              },
            },
          });
          spread.to(leftCard, { x: 0, y: 0, rotation: 0, duration: 1, ease: 'none' });
          spread.to(rightCard, { x: 0, y: 0, rotation: 0, duration: 1, ease: 'none' }, '<');

          return () => {
            grid.classList.remove('feature-grid-scroll-active');
            gsap.set(cards, { clearProps: 'transform,zIndex' });
          };
        });
        gsap.utils.toArray<HTMLElement>('main h1:not(.hero-title), main h2, main h3').forEach((heading) => {
          const words = splitHeadingWords(heading);
          if (reduce) {
            gsap.set(words, { yPercent: 0, opacity: 1 });
          } else {
            gsap.set(words, { yPercent: 112, opacity: 0 });
            gsap.to(words, {
              yPercent: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.075,
              ease: 'power3.out',
              scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
            });
          }
        });
        gsap.to('.how-progress-fill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.how-section', start: 'top 70%', end: 'bottom 60%', scrub: true } });
        if (!reduce && window.innerWidth > 900) {
          gsap.to('.problem-orb', { y: -40, rotate: 8, ease: 'none', scrollTrigger: { trigger: '.problem-section', start: 'top bottom', end: 'bottom top', scrub: true } });
        }
        const header = document.querySelector('.site-header');
        let lastY = 0;
        onScroll = () => {
          const y = window.scrollY;
          header?.classList.toggle('header-hidden', y > 160 && y > lastY);
          header?.classList.toggle('header-scrolled', y > 24);
          lastY = y;
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        if (window.matchMedia('(pointer: fine)').matches) {
          const cursor = document.querySelector<HTMLElement>('.custom-cursor');
          if (cursor) {
            let hoveredTarget: HTMLElement | null = null;
            let contentMirror: HTMLElement | null = null;
            const clearContentMirror = () => {
              contentMirror?.remove();
              contentMirror = null;
              hoveredTarget = null;
            };
            const syncContentMirror = () => {
              if (!hoveredTarget || !contentMirror) return;
              const rect = hoveredTarget.getBoundingClientRect();
              const cursorRect = cursor.getBoundingClientRect();
              const centerX = cursorRect.left + cursorRect.width / 2;
              const centerY = cursorRect.top + cursorRect.height / 2;
              contentMirror.style.left = `${rect.left}px`;
              contentMirror.style.top = `${rect.top}px`;
              contentMirror.style.width = `${rect.width}px`;
              contentMirror.style.height = `${rect.height}px`;
              contentMirror.style.setProperty('--mask-x', `${centerX - rect.left}px`);
              contentMirror.style.setProperty('--mask-y', `${centerY - rect.top}px`);
            };
            const showContentMirror = (target: HTMLElement, mode: 'cta' | 'safety' | 'title') => {
              if (hoveredTarget === target && contentMirror) return;
              clearContentMirror();
              hoveredTarget = target;
              const style = window.getComputedStyle(target);
              const mirror = target.cloneNode(true) as HTMLElement;
              mirror.className = mode === 'safety'
                ? `${target.className} safety-card-ink-mask`
                : mode === 'title'
                  ? `${target.className} hero-title-reveal-mask`
                  : 'cta-ink-mask';
              mirror.removeAttribute('data-cursor-cta');
              mirror.setAttribute('aria-hidden', 'true');
              mirror.tabIndex = -1;
              mirror.style.font = style.font;
              mirror.style.letterSpacing = style.letterSpacing;
              mirror.style.lineHeight = style.lineHeight;
              mirror.style.gap = style.gap;
              if (mode === 'title') {
                mirror.querySelectorAll<HTMLElement>('.hero-title-word').forEach((word) => {
                  word.style.removeProperty('transform');
                  word.style.setProperty('opacity', '1', 'important');
                  word.style.setProperty('visibility', 'visible', 'important');
                  word.style.setProperty('color', '#ff0042', 'important');
                });
              }
              mirror.style.setProperty('--mask-radius', mode === 'safety' ? '26px' : mode === 'title' ? '36px' : '19px');
              contentMirror = mirror;
              document.body.appendChild(mirror);
              syncContentMirror();
            };
            const move = (event: MouseEvent) => {
              gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: 0.7, ease: 'elastic.out(1, 0.38)' });
              syncContentMirror();
            };
            const activate = (event: PointerEvent) => {
              const target = (event.target as Element | null)?.closest<HTMLElement>('a, button, .feature-card, .safety-item, .hero-title');
              if (!target) return;
              cursor.classList.add('cursor-active');
              const isCta = target.hasAttribute('data-cursor-cta');
              const isSafetyCard = target.classList.contains('safety-item');
              const isHeroTitle = target.classList.contains('hero-title');
              cursor.classList.toggle('cursor-cta', isCta);
              cursor.classList.toggle('cursor-card', isSafetyCard);
              cursor.classList.toggle('cursor-title', isHeroTitle);
              if (isCta) showContentMirror(target, 'cta');
              else if (isSafetyCard) showContentMirror(target, 'safety');
              else if (isHeroTitle) showContentMirror(target, 'title');
              else if (hoveredTarget) clearContentMirror();
            };
            const deactivate = (event: PointerEvent) => {
              const target = (event.target as Element | null)?.closest<HTMLElement>('a, button, .feature-card, .safety-item, .hero-title');
              if (!target || (event.relatedTarget instanceof Node && target.contains(event.relatedTarget))) return;
              cursor.classList.remove('cursor-active', 'cursor-cta', 'cursor-card', 'cursor-title');
              clearContentMirror();
            };
            gsap.set(cursor, { xPercent: -50, yPercent: -50 });
            window.addEventListener('mousemove', move);
            window.addEventListener('scroll', syncContentMirror, { passive: true });
            window.addEventListener('resize', syncContentMirror);
            gsap.ticker.add(syncContentMirror);
            document.addEventListener('pointerover', activate);
            document.addEventListener('pointerout', deactivate);
            cursorCleanup = () => {
              clearContentMirror();
              window.removeEventListener('mousemove', move);
              window.removeEventListener('scroll', syncContentMirror);
              window.removeEventListener('resize', syncContentMirror);
              gsap.ticker.remove(syncContentMirror);
              document.removeEventListener('pointerover', activate);
              document.removeEventListener('pointerout', deactivate);
            };
          }
        }
      }, pageRef);
    };
    void init();
    return () => { cancelled = true; cursorCleanup?.(); voiceNoteCleanup?.(); unlockPage?.(); startHeroIntro = undefined; featureMedia?.revert(); removeLenisTicker?.(); lenis?.destroy(); onScroll && window.removeEventListener('scroll', onScroll); ctx?.revert(); };
  }, []);

  useEffect(() => {
    const section = document.querySelector('.how-section');
    if (!section) return;
    let current = -1;
    const updateStep = () => {
      const rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      const progress = Math.min(0.999, Math.max(0, (window.innerHeight * 0.78 - rect.top) / Math.max(1, rect.height - window.innerHeight * 0.2)));
      const next = Math.min(3, Math.floor(progress * 4));
      if (next !== current) { current = next; setActiveStep(next); }
    };
    window.addEventListener('scroll', updateStep, { passive: true });
    window.addEventListener('resize', updateStep);
    updateStep();
    return () => { window.removeEventListener('scroll', updateStep); window.removeEventListener('resize', updateStep); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const faqItems = [
    ['Do I need to be a VIT student?', 'Zonee is designed for verified students on the VIT Bhopal campus. College email verification keeps the community student-only.'],
    ['Will people see my phone number or location?', 'No. Your phone number and live GPS are never shown to other students. Helpers choose to mark themselves available at the Parcel Zone.'],
    ['How does the delivery OTP work?', 'Share the courier OTP only once your helper reaches the Parcel Zone. Zonee will also record each handoff in a timestamped activity log.'],
    ['How do rewards work?', 'The requester suggests a small reward, usually ₹10–20. Students settle directly through UPI after delivery; Zonee does not hold money.'],
    ['Can a helper refuse a parcel?', 'Always. Helpers can refuse suspicious, damaged, prohibited or unclear parcels. Cash-on-delivery parcels are not supported.'],
  ];

  return <main ref={pageRef} id="top">
    <div className="custom-cursor" aria-hidden="true" />
    <div className="intro-loader" role="status" aria-label="Loading Zonee">
      <div className="intro-panel" aria-hidden="true" />
      <div className="intro-panel intro-panel-middle" aria-hidden="true"><div className="intro-logo"><span className="intro-logo-base"/><span className="intro-logo-fill"/></div></div>
      <div className="intro-panel" aria-hidden="true" />
    </div>
    <header className="site-header">
      <div className="nav-shell"><Brand/><nav className="desktop-nav" aria-label="Main navigation"><a href="#how">How it works</a><a href="#safety">Safety</a><a href="#rewards">Rewards</a><a href="#faq">FAQ</a></nav><a className="button button-dark nav-cta" data-cursor-cta href="#join">Get started <ArrowUpRight size={16}/></a><button className="menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
      {menuOpen && <div className="mobile-menu"><nav><a onClick={closeMenu} href="#how">How it works</a><a onClick={closeMenu} href="#safety">Safety</a><a onClick={closeMenu} href="#rewards">Rewards</a><a onClick={closeMenu} href="#faq">FAQ</a></nav><a className="button button-lime" data-cursor-cta onClick={closeMenu} href="#join">Get started <ArrowUpRight size={17}/></a><span>Made for campus. Made for each other.</span></div>}
    </header>

    <section className="hero hero-redesign" aria-label="Zonee campus parcel handoff">
      <div className="hero-wave" aria-hidden="true"/>
      <div className="hero-character hero-student" aria-hidden="true"><Image src="/images/zonee-hero-student.png" alt="" width={736} height={1308} priority/></div>
      <div className="hero-character hero-helper" aria-hidden="true"><Image src="/images/zonee-hero-helper.png" alt="" width={1012} height={1554} priority/></div>
      <div className="hero-note hero-note-thanks" aria-label="Yeee. Thank you so much."><span className="hero-note-line"><span className="hero-note-mask"><span className="hero-note-word">Yeee.</span></span> <span className="hero-note-mask"><span className="hero-note-word">Thank</span></span> <span className="hero-note-mask"><span className="hero-note-word">you</span></span></span><span className="hero-note-line"><span className="hero-note-mask"><span className="hero-note-word">so</span></span> <span className="hero-note-mask"><span className="hero-note-word">much.</span></span></span></div>
      <div className="hero-note hero-note-bringing" aria-label="I’m bringing your parcel."><span className="hero-note-line"><span className="hero-note-mask"><span className="hero-note-word">I’m</span></span> <span className="hero-note-mask"><span className="hero-note-word">bringing</span></span> <span className="hero-note-mask"><span className="hero-note-word">your</span></span></span><span className="hero-note-line"><span className="hero-note-mask"><span className="hero-note-word">parcel.</span></span></span></div>
      <div className="hero-testimonial" aria-label="Good things happen when students help students">
        <span className="hero-testimonial-avatars" aria-hidden="true"><i/><i/><i/></span>
        <span className="hero-testimonial-copy"><span className="hero-testimonial-line"><span>Good things happens.</span></span><span className="hero-testimonial-line"><span><b>when student helps student.</b></span></span></span>
      </div>
      <div className="hero-center">
        <h1 className="hero-title" aria-label="YOUR PARCEL your people"><span className="hero-title-parcel" aria-hidden="true"><span className="hero-word-mask"><span className="hero-title-word">YOUR</span></span> <span className="hero-word-mask"><span className="hero-title-word">PARCEL</span></span></span><span className="hero-title-people" aria-hidden="true"><span className="hero-word-mask"><span className="hero-title-word">your</span></span> <span className="hero-word-mask"><span className="hero-title-word hero-title-accent">people</span></span></span></h1>
        <p className="hero-sub" aria-label="Skip the walk to the Parcel Zone. A verified campus buddy can bring your parcel right to your hostel."><span className="hero-description-desktop" aria-hidden="true"><span className="hero-copy-line"><span>Skip the walk to the Parcel Zone. A verified campus</span></span><span className="hero-copy-line"><span>buddy can bring your parcel right to your hostel.</span></span></span><span className="hero-description-mobile" aria-hidden="true"><span className="hero-copy-line"><span>Skip the walk to the Parcel Zone.</span></span><span className="hero-copy-line"><span>A verified campus buddy can bring your</span></span><span className="hero-copy-line"><span>parcel right to your hostel.</span></span></span></p>
        <div className="hero-actions"><span className="hero-action-mask"><a className="button button-lime magnetic" data-cursor-cta href="#join">Get Early Access</a></span><span className="hero-action-mask"><a className="text-link" href="#how">See How It Works <ArrowRight size={15}/></a></span></div>
      </div>
    </section>

    <section className="courier-strip" id="couriers"><div className="courier-label">PARCELS FROM</div><div className="marquee-window"><div className="marquee-track" role="list">{[...courierBrands, ...courierBrands].map((brand, i) => <span className="courier-logo-slot" role="listitem" aria-hidden={i >= courierBrands.length} key={`${brand.name}-${i}`}><Image src={brand.src} alt={i < courierBrands.length ? brand.name : ''} width={128} height={42} className="courier-logo"/></span>)}</div></div><span className="courier-caption">AND THE REST OF YOUR CART</span></section>

    <section className="problem-section section-wrap"><div className="problem-card"><div className="problem-topline"><span className="pill pill-lime"><MapPin size={13}/> THE CAMPUS LOOP</span><span className="problem-small-label">A familiar little detour</span></div><div className="problem-main"><div><h2 className="problem-title" aria-label="One parcel. One very long walk."><span className="problem-title-line" aria-hidden="true"><span className="problem-word-mask"><span className="problem-word">One</span></span><span className="problem-word-mask"><span className="problem-word">parcel.</span></span></span><span className="problem-title-line problem-title-accent" aria-hidden="true"><span className="problem-word-mask"><span className="problem-word">One</span></span><span className="problem-word-mask"><span className="problem-word">very</span></span><span className="problem-word-mask"><span className="problem-word">long</span></span><span className="problem-word-mask"><span className="problem-word">walk.</span></span></span></h2><p>Your delivery lands at one Parcel Zone. Your hostel? Somehow always a hike away. Let’s make the in-between a little easier.</p><a className="inline-light-link" href="#how">Meet your zone buddy <ArrowRight size={16}/></a></div><div className="problem-visual"><div className="problem-orb"><PackageCheck size={32}/><span>YOUR<br/>PARCEL</span></div><div className="route-dots"><span/><span/><span/><span/><span/></div><div className="route-label route-a"><MapPin size={14}/> Parcel Zone</div><div className="route-label route-b"><MapPin size={14}/> Hostel</div><div className="route-helper"><span>A</span> Already heading that way</div></div></div><div className="problem-bottom"><div><Clock3 size={17}/><span><b>Short delivery windows</b><small>The courier won’t wait around.</small></span></div><div><MapPin size={17}/><span><b>Hostels are a trek</b><small>A quick pickup takes a while.</small></span></div><div><Sparkles size={17}/><span><b>Someone’s already going</b><small>That someone could be your buddy.</small></span></div></div></div></section>

    <section className="features-section section-wrap"><div className="section-heading"><div><span className="section-kicker">THE ZONEE WAY <span><Sparkles size={13}/></span></span><h2>A small favour.<br/><span className="heading-muted-line">A big shortcut.</span></h2></div><p>Good campus energy, with a parcel safely in the picture. Here’s how we keep it simple.</p></div><div className="feature-grid">{features.map((feature) => <article className={`feature-card feature-${feature.tone}`} key={feature.number}><div className="feature-card-top"><span className="feature-index">{feature.number} / 03</span><span className="feature-icon">{feature.icon === 'box' ? <Box/> : feature.icon === 'route' ? <ArrowUpRight/> : <Check/>}</span></div><div className="feature-copy"><h3>{feature.title}</h3><p>{feature.description}</p></div><div className={`feature-illustration illustration-${feature.number}`}><span className="illustration-label">{feature.number === '01' ? 'REQUEST SENT' : feature.number === '02' ? 'HELPER FOUND' : 'ALL SET'}</span>{feature.number === '01' ? <div className="mock-request"><span className="mock-box"><Box size={19}/></span><span><b>Everyday parcel</b><small>Parcel Zone <ArrowRight size={10}/> Hostel C</small></span><span className="mock-arrow"><ArrowRight size={15}/></span></div> : feature.number === '02' ? <div className="helper-illustration"><span className="helper-avatar">A</span><span className="helper-route-line">·········<ArrowRight size={16}/></span><span className="helper-home"><MapPin size={19}/></span></div> : <div className="delivered-illustration"><span className="delivered-check"><Check size={24}/></span><b>Made it home.</b><small>Handoff confirmed · 10:42 AM</small></div>}</div></article>)}</div></section>

    <section className="how-section section-wrap" id="how" data-reveal><div className="how-head"><div><span className="section-kicker">NO BIG PROCESS <span><ArrowDownRight size={13}/></span></span><h2>Four little steps.<br/><span className="heading-muted-line">Parcel: sorted.</span></h2></div><p>Clear handoffs for both sides. No tracking people around campus, ever.</p></div><div className="how-layout"><div className="steps-list">{steps.map((step, i) => <button className={`step-item ${activeStep === i ? 'step-active' : ''}`} key={step.n} onClick={() => setActiveStep(i)}><span className="step-n">{step.n}</span><span className="step-copy"><b>{step.title}</b><small>{step.copy}</small></span><span className="step-arrow"><ArrowUpRight size={16}/></span></button>)}</div><div className="how-demo"><div className="demo-top"><span><i/> ZONEE UPDATE</span><span>JUST NOW</span></div><div className="demo-screen"><div className="demo-phone-notch"/><div className="demo-hello"><span className="demo-avatar">A</span><span><small>HEY, AMAN</small><b>Your zone, your people.</b></span><span className="demo-bell"><CircleHelp size={16}/></span></div><div className="demo-card"><span className="demo-label">{['NEW PICKUP REQUEST','HELPER ON THE WAY','PICKUP OTP READY','HANDOFF COMPLETE'][activeStep]}</span><div className="demo-parcel-row"><div className="demo-box"><Box size={20}/></div><span><b>Something good</b><small>Amazon · Parcel Zone</small></span><span className="demo-price">₹15</span></div><div className="demo-route"><div><i/><span>Parcel Zone</span></div><div><i/><span>Hostel C</span></div></div><button className="demo-action">{['View request','Arjun accepted','Share OTP at zone','Confirm delivery'][activeStep]} <ArrowRight size={14}/></button></div><div className="demo-log"><span><Check size={13}/> STUDENT VERIFIED</span><span><Clock3 size={13}/> ACTIVITY LOG ON</span></div></div><div className="how-progress"><span className="how-progress-fill"/></div><span className="demo-caption">A helpful little nudge, all the way.</span></div></div></section>

    <section className="safety-section section-wrap" id="safety" data-reveal><div className="safety-intro"><span className="section-kicker">GOOD PEOPLE. CLEAR HANDOFFS.</span><h2>Trust is part of<br/><span className="heading-muted-line">the delivery.</span></h2><p>Campus help works best when everyone knows what to expect. The useful bits stay visible; the personal bits stay private.</p><a className="text-link" href="#faq">See our safety notes <ArrowRight size={15}/></a><div className="safety-stamp"><ShieldCheck size={21}/><span>STUDENT<br/>FIRST, ALWAYS</span></div></div><div className="safety-grid"><article className="safety-item safety-wide"><div className="safety-icon lime-icon"><ShieldCheck/></div><span className="safety-number">01 / VERIFIED</span><h3>Campus-only trust.</h3><p>College email verification keeps Zonee for real students in the community.</p><div className="verification-chip"><span className="mini-avatar">A</span><span><b>Student verified</b><small>VIT Bhopal email</small></span><Check size={16}/></div></article><article className="safety-item"><div className="safety-icon violet-icon"><MapPin/></div><span className="safety-number">02 / PRIVATE</span><h3>We don’t track you.</h3><p>No phone numbers or live GPS. Helpers choose when to mark themselves at the zone.</p><div className="privacy-dots"><span/><span/><span/><i>OFF</i></div></article><article className="safety-item"><div className="safety-icon dark-icon"><Check/></div><span className="safety-number">03 / ACCOUNTABLE</span><h3>Every handoff, logged.</h3><p>Courier OTP at pickup. Your confirmation at delivery. A timestamp for every step.</p><div className="log-mini"><Check size={13}/> Pickup confirmed <span>10:42 AM</span></div></article></div><div className="safety-footnote"><span className="safety-footnote-mark"><ArrowUpRight size={15}/></span> Helpers can refuse suspicious or prohibited parcels. COD parcels aren’t supported. Zonee connects students; it isn’t a courier service.</div></section>

    <section className="rewards-band section-wrap" id="rewards" data-reveal><div className="reward-circle"><span className="reward-symbol">₹</span><span className="reward-spark"><Sparkles size={20}/></span></div><div className="reward-content"><span className="section-kicker">A THANK-YOU, NOT A FARE</span><h2>Little effort.<br/><span className="heading-muted-line">Little reward.</span></h2><p>Most pickups are worth around ₹10–20. Agree together, pay directly by UPI when your parcel arrives.</p><span className="reward-note"><Check size={15}/> Zonee doesn’t hold or move your money.</span></div><div className="reward-side"><span className="reward-label">A GOOD PLACE TO START</span><div className="reward-values"><span>₹10</span><i>—</i><b>₹20</b></div><span className="reward-side-copy">Set a fair thank-you<br/>for the trip.</span><a className="button button-dark" href="#join">Join the early list <ArrowUpRight size={16}/></a></div></section>

    <section className="faq-section section-wrap" id="faq" data-reveal><div className="faq-heading"><span className="section-kicker">GOOD QUESTION <span><Sparkles size={13}/></span></span><h2>Quick things<br/><span className="heading-muted-line">to know.</span></h2><p>Still curious? We’re making this together.</p></div><div className="faq-list">{faqItems.map(([q, a], i) => <article className={`faq-item ${faqOpen === i ? 'faq-open' : ''}`} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i}><span className="faq-num">0{i + 1}</span><b>{q}</b><ChevronDown size={18}/></button><div className="faq-answer"><p>{a}</p></div></article>)}</div></section>

    <section className="join-section section-wrap" id="join" data-reveal><div className="join-card"><span className="join-orbit orbit-a"><Sparkles size={23}/></span><span className="join-orbit orbit-b"><Sparkles size={16}/></span><div className="join-left"><span className="pill pill-lime"><span className="eyebrow-ping"/> EARLY ACCESS · COMING SOON</span><h2><span className="join-title-white">Next time,</span><br/><span className="join-title-accent">skip the walk.</span></h2><p>Zonee is getting ready for campus. Get on the early list and be part of making parcel days a little easier.</p><form className="join-form" onSubmit={(e) => {e.preventDefault(); const input = e.currentTarget.querySelector('input'); if (input?.value) { input.value = ''; e.currentTarget.classList.add('joined'); }}}><label className="sr-only" htmlFor="email">Your college email</label><input id="email" type="email" placeholder="Your college email" required/><button aria-label="Join the early access list"><ArrowRight size={20}/></button><span className="join-success">You’re on the list. Talk soon! <Sparkles size={13}/></span></form><small className="join-privacy"><ShieldCheck size={13}/> Only for campus updates. We keep it respectful.</small></div><div className="join-art"><div className="join-route"><span className="join-route-start"><Box size={20}/></span><div/><span className="join-route-end"><MapPin size={20}/></span></div><div className="join-parcel"><div className="join-parcel-tape"/><span>TO: YOU</span><small>FROM: YOUR ZONE BUDDY</small><Sparkles size={18}/></div><div className="join-stamp">GOOD<br/>THINGS<br/><b>ARE<br/>CLOSE.</b></div></div><div className="join-bottom"><Brand light/><span>Student-to-student help. That’s the whole idea.</span><a href="#top" aria-label="Back to top"><ArrowUpRight size={17}/></a></div></div></section>

    <footer className="site-footer"><div className="footer-top"><Brand/><div className="footer-links"><a href="#how">How it works</a><a href="#safety">Safety</a><a href="#rewards">Rewards</a><a href="#faq">FAQ</a></div><a href="mailto:hello@zonee.campus" className="footer-contact">Say hi <ArrowUpRight size={15}/></a></div><div className="footer-bottom"><span>© 2026 Zonee · Made for campus life</span><span>Zonee connects students. We’re not a courier service.</span><a href="#top">BACK TO TOP <ArrowUp size={10}/></a></div></footer>
    <div className="mobile-sticky-cta"><a className="button button-lime" data-cursor-cta href="#join">Get early access <ArrowUpRight size={16}/></a></div>
  </main>;
}
