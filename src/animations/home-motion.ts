import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Each instance owns its matchMedia contexts, listeners and pin. No global
// scroller defaults, wheel handlers or killAll calls affect the shared UI.
export function mountHomeMotion(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia(root);
  let disposed = false;
  let refreshFrame = 0;
  let restoreProjectScene = () => {};
  const refresh = () => {
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(() => {
      if (!disposed) ScrollTrigger.refresh();
    });
  };
  try {
    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop:
          '(min-width: 1200px) and (min-height: 760px) and (hover: hover) and (pointer: fine)',
      },
      ({ conditions }) => {
        if (!conditions?.motion) return;
        let removeHeroFocus = () => {};
        const hero = root.querySelector<HTMLElement>('.home-hero');
        const heroTransition = root.querySelector<HTMLElement>(
          '[data-hero-transition]',
        );
        const focusReveals = new Map<HTMLElement, gsap.core.Timeline>();
        const fromSection = (section: HTMLElement | null) => {
          if (
            !section ||
            section.getBoundingClientRect().top < window.innerHeight * 0.88
          )
            return null;
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
              fastScrollEnd: true,
            },
          });
          focusReveals.set(section, timeline);
          return timeline;
        };
        const revealLine = (
          timeline: gsap.core.Timeline,
          target: HTMLElement | null,
          at: number,
          reversible = false,
        ) => {
          if (!target) return;
          timeline.fromTo(
            target,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.85,
              ease: 'power3.out',
              clearProps: reversible ? undefined : 'transform',
            },
            at,
          );
        };
        const revealText = (
          timeline: gsap.core.Timeline,
          targets: Element[] | NodeListOf<Element>,
          at: number,
          x = 0,
          y = 14,
          reversible = false,
        ) => {
          if (!targets.length) return;
          timeline.fromTo(
            targets,
            { x, y, opacity: 0.72 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.58,
              stagger: 0.09,
              ease: 'power2.out',
              clearProps: reversible ? undefined : 'opacity,transform',
            },
            at,
          );
        };

        // Leave server-rendered copy visible until the short entrance begins.
        const paint = performance.getEntriesByName('first-contentful-paint')[0];
        const isEarlyPaint =
          !paint || performance.now() - paint.startTime < 350;
        if (hero && window.scrollY < 8 && !location.hash && isEarlyPaint) {
          const entrance = gsap.timeline();
          entrance.fromTo(
            hero.querySelectorAll('[data-hero-line]'),
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 1,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.08,
          );
          revealText(
            entrance,
            hero.querySelectorAll('[data-hero-detail]'),
            0.42,
            0,
            16,
          );
        }
        const heroPin =
          !!hero &&
          !!heroTransition &&
          !location.hash &&
          !hero.querySelector(':focus-visible') &&
          heroTransition.getBoundingClientRect().bottom > 0;
        if (heroPin && hero && heroTransition) {
          // Natural scrolling exposes all copy before a tall hero is pinned.
          // Pin the wrapper so the hero's scale never transforms the pin itself.
          const handoff = gsap.timeline({
            scrollTrigger: {
              trigger: heroTransition,
              start: () =>
                hero.offsetHeight > window.innerHeight
                  ? 'bottom bottom'
                  : 'top top',
              end: () => `+=${Math.min(hero.offsetHeight, window.innerHeight)}`,
              pin: true,
              pinSpacing: false,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          handoff
            .fromTo(
              hero,
              { scale: 1, opacity: 1, transformOrigin: 'center bottom' },
              { scale: 0.7, opacity: 0.5, duration: 0.9, ease: 'none' },
            )
            .to(hero, { opacity: 0, duration: 0.1, ease: 'none' });
          // Keyboard focus must never land on a faded or covered hero control.
          const exposeHero = (event: FocusEvent) => {
            if (
              !(event.target instanceof Element) ||
              !event.target.matches(':focus-visible')
            )
              return;
            handoff.scrollTrigger?.kill();
            handoff.revert();
          };
          hero.addEventListener('focusin', exposeHero);
          removeHeroFocus = () =>
            hero.removeEventListener('focusin', exposeHero);
        }

        const introduction =
          root.querySelector<HTMLElement>('.home-introduction');
        // Preserve the introduction's existing desktop behavior independently
        // of the hero pin, which also runs on touch and small viewports.
        const scrubIntroduction = heroPin && !!conditions.desktop;
        const introductionTimeline =
          scrubIntroduction && introduction
            ? gsap.timeline({
                scrollTrigger: {
                  trigger: introduction,
                  start: 'top bottom',
                  end: 'top 62%',
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              })
            : fromSection(introduction);
        if (introduction && introductionTimeline) {
          revealText(
            introductionTimeline,
            introduction.querySelectorAll('.home-intro-copy .eyebrow'),
            0,
            -20,
            0,
            scrubIntroduction,
          );
          revealLine(
            introductionTimeline,
            introduction.querySelector('[data-mask-line]'),
            0.12,
            scrubIntroduction,
          );
          revealText(
            introductionTimeline,
            introduction.querySelectorAll(
              '.home-intro-copy .lead, .home-intro-copy .text-link',
            ),
            0.38,
            -18,
            0,
            scrubIntroduction,
          );
          const frame = introduction.querySelector<HTMLElement>(
            '[data-editorial-reveal]',
          );
          if (frame)
            introductionTimeline.fromTo(
              frame,
              { clipPath: 'inset(22% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1.05,
                ease: 'power3.out',
                clearProps: scrubIntroduction ? undefined : 'clipPath',
              },
              0.12,
            );
          revealText(
            introductionTimeline,
            introduction.querySelectorAll('figcaption'),
            0.78,
            0,
            9,
            scrubIntroduction,
          );
          const line =
            introduction.querySelector<HTMLElement>('.home-intro-rule');
          if (line)
            introductionTimeline.fromTo(
              line,
              { '--intro-rule-progress': 0 },
              {
                '--intro-rule-progress': 1,
                duration: 0.8,
                ease: 'power2.out',
              },
              0.48,
            );
        }
        if (conditions.desktop && introduction) {
          const image = introduction.querySelector<HTMLElement>(
            '.home-editorial-figure img',
          );
          if (image)
            gsap.fromTo(
              image,
              { scale: 1.04, yPercent: 1.5 },
              {
                scale: 1.04,
                yPercent: -1.5,
                ease: 'none',
                scrollTrigger: {
                  trigger: introduction,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              },
            );
        }

        const highlights = root.querySelector<HTMLElement>('.home-highlights');
        const highlightTimeline = fromSection(highlights);
        if (highlights && highlightTimeline) {
          revealText(
            highlightTimeline,
            highlights.querySelectorAll('.section-heading-group > *'),
            0,
            -20,
            0,
          );
          const rows = highlights.querySelectorAll<HTMLElement>(
            '.home-highlight-grid > div',
          );
          highlightTimeline.fromTo(
            rows,
            { '--highlight-rule-progress': 0 },
            {
              '--highlight-rule-progress': 1,
              duration: 0.65,
              stagger: 0.11,
              ease: 'power2.out',
            },
            0.23,
          );
          revealText(
            highlightTimeline,
            highlights.querySelectorAll(
              '.home-highlight-grid dt, .home-highlight-grid dd',
            ),
            0.3,
            0,
            12,
          );
        }

        const expertise = root.querySelector<HTMLElement>('.home-expertise');
        const expertiseHeading = fromSection(expertise);
        if (expertise && expertiseHeading)
          revealText(
            expertiseHeading,
            expertise.querySelectorAll(
              ':scope > .container > [data-home-reveal] .section-heading-group > *',
            ),
            0,
            22,
            0,
          );
        root
          .querySelectorAll<HTMLElement>('[data-expertise-scene]')
          .forEach((scene, index) => {
            const sceneTimeline = fromSection(scene);
            if (!sceneTimeline) return;
            const frame = scene.querySelector<HTMLElement>(
              '[data-expertise-media]',
            );
            if (frame)
              sceneTimeline.fromTo(
                frame,
                {
                  clipPath:
                    index % 2 ? 'inset(0% 0% 0% 44%)' : 'inset(0% 44% 0% 0%)',
                },
                {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  duration: 1,
                  ease: 'power3.out',
                  clearProps: 'clipPath',
                },
                0,
              );
            revealText(
              sceneTimeline,
              scene.querySelectorAll('.home-expertise-copy .eyebrow'),
              0.12,
              index % 2 ? 18 : -18,
              0,
            );
            revealLine(
              sceneTimeline,
              scene.querySelector('[data-expertise-title]'),
              0.2,
            );
            revealText(
              sceneTimeline,
              scene.querySelectorAll(
                '.home-expertise-copy > p:not(.eyebrow), .home-expertise-copy .draft, figcaption',
              ),
              0.4,
              index % 2 ? 18 : -18,
              0,
            );
          });

        const projects = root.querySelector<HTMLElement>('.home-projects');
        const projectHeading = fromSection(projects);
        if (projects && projectHeading)
          revealText(
            projectHeading,
            projects.querySelectorAll(
              '.home-projects-heading .section-heading-group > *, .home-projects-heading > .text-link',
            ),
            0,
            -18,
            0,
          );

        const approach = root.querySelector<HTMLElement>('.home-approach');
        const approachHeading = fromSection(approach);
        if (approach && approachHeading)
          revealText(
            approachHeading,
            approach.querySelectorAll(
              '.home-approach-heading .section-heading-group > *, .home-approach-heading .draft',
            ),
            0,
            18,
            0,
          );
        if (approach) {
          const steps = approach.querySelector<HTMLElement>(
            '.home-approach-steps',
          );
          if (steps) {
            gsap.fromTo(
              steps,
              { '--approach-progress': 0 },
              {
                '--approach-progress': 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: steps,
                  start: 'top 80%',
                  end: 'bottom 40%',
                  scrub: 0.4,
                },
              },
            );
            steps.querySelectorAll<HTMLElement>('li').forEach((row) => {
              const rowTimeline = fromSection(row);
              if (rowTimeline)
                revealText(
                  rowTimeline,
                  row.querySelectorAll('.home-step-number, h3, p'),
                  0,
                  0,
                  10,
                );
            });
          }
        }

        const credentials =
          root.querySelector<HTMLElement>('.home-credentials');
        const credentialsTimeline = fromSection(credentials);
        if (credentials && credentialsTimeline)
          revealText(
            credentialsTimeline,
            credentials.querySelectorAll('.section-heading-group > *'),
            0,
            -14,
            0,
          );
        const contact = root.querySelector<HTMLElement>('.home-contact');
        const contactTimeline = fromSection(contact);
        if (contact && contactTimeline)
          revealText(
            contactTimeline,
            contact.querySelectorAll('.section-heading-group > *, .button'),
            0,
            0,
            12,
          );

        const stage = root.querySelector<HTMLElement>('[data-project-stage]');
        const scenes = stage
          ? gsap.utils.toArray<HTMLElement>('[data-project-scene]', stage)
          : [];
        // Preserve direct anchor visits and restored scroll positions as natural
        // document flow rather than inserting a pin around an already-read section.
        if (
          conditions.desktop &&
          stage &&
          scenes.length > 1 &&
          stage.getBoundingClientRect().top >= 112 &&
          !location.hash.startsWith('#home-project-')
        ) {
          const steps = gsap.utils.toArray<HTMLAnchorElement>(
            '[data-project-jump]',
            stage,
          );
          const fill = stage.querySelector<HTMLElement>('[data-project-fill]');
          const jumps: {
            element: HTMLAnchorElement;
            listener: (event: MouseEvent) => void;
          }[] = [];
          restoreProjectScene = () => {
            delete stage.dataset.enhanced;
            scenes.forEach((scene) => {
              scene.inert = false;
              scene.removeAttribute('aria-hidden');
            });
            steps.forEach((step) => step.removeAttribute('aria-current'));
            fill?.style.removeProperty('transform');
            jumps.forEach(({ element, listener }) =>
              element.removeEventListener('click', listener),
            );
          };
          stage.dataset.enhanced = 'true';
          const visuals = gsap.utils.toArray<HTMLElement>(
            '.home-project-figure',
            stage,
          );
          const copies = gsap.utils.toArray<HTMLElement>(
            '[data-project-copy]',
            stage,
          );
          // The static page remains the fallback if the scene markup is incomplete.
          if (
            visuals.length !== scenes.length ||
            copies.length !== scenes.length ||
            copies.some(
              (copy, index) =>
                copy.scrollHeight > scenes[index].clientHeight + 2,
            )
          ) {
            restoreProjectScene();
          } else {
            // Reference 18–26s: the next project rises over the current one as a
            // single panel. Media, title and metadata share exactly the same travel.
            gsap.set(scenes, { yPercent: 100 });
            gsap.set(scenes[0], { yPercent: 0 });
            const timeline = gsap.timeline({ paused: true });
            const thresholds = [0];
            const centers = [0.375];
            const transitionStarts: number[] = [];
            timeline.to({}, { duration: 0.75 });
            const firstImage = visuals[0].querySelector('img');
            if (firstImage)
              timeline.fromTo(
                firstImage,
                { scale: 1.025 },
                {
                  scale: 1,
                  duration: 0.75,
                  ease: 'none',
                  immediateRender: false,
                },
                0,
              );
            for (let index = 1; index < scenes.length; index++) {
              const at = timeline.duration();
              timeline.fromTo(
                scenes[index],
                { yPercent: 100 },
                {
                  yPercent: 0,
                  duration: 1,
                  ease: 'none',
                  immediateRender: false,
                },
                at,
              );
              const copy = copies[index];
              timeline.fromTo(
                copy,
                { y: 32 },
                { y: 0, duration: 1, ease: 'none', immediateRender: false },
                at,
              );
              const title = copy.querySelector<HTMLElement>(
                '[data-project-title]',
              );
              if (title)
                timeline.fromTo(
                  title,
                  { yPercent: 105 },
                  {
                    yPercent: 0,
                    duration: 0.76,
                    ease: 'none',
                    immediateRender: false,
                  },
                  at + 0.15,
                );
              const image = visuals[index].querySelector('img');
              if (image)
                timeline.fromTo(
                  image,
                  { scale: 1.035 },
                  {
                    scale: 1,
                    duration: 1,
                    ease: 'none',
                    immediateRender: false,
                  },
                  at,
                );
              timeline.to({}, { duration: 0.7 });
              transitionStarts.push(at);
              thresholds.push(at + 0.5);
              centers.push(at + 1.35);
            }
            let current = -1;
            let interactive = -2;
            const sync = () => {
              const time = timeline.time();
              const index = thresholds.reduce(
                (active, threshold, position) =>
                  time >= threshold ? position : active,
                0,
              );
              // Sliding links can be outside the clipped viewport. Keep keyboard
              // access on the persistent progress controls until a panel settles.
              const moving = transitionStarts.some(
                (at) => time > at && time < at + 1,
              );
              const interactiveIndex = moving ? -1 : index;
              if (fill) fill.style.transform = `scaleX(${timeline.progress()})`;
              if (index === current && interactiveIndex === interactive) return;
              const focusedScene = scenes.findIndex((scene) =>
                scene.contains(document.activeElement),
              );
              current = index;
              interactive = interactiveIndex;
              scenes.forEach((scene, position) => {
                scene.inert = position !== interactiveIndex;
                scene.setAttribute('aria-hidden', String(position !== index));
              });
              steps.forEach((step, position) => {
                if (position === index)
                  step.setAttribute('aria-current', 'step');
                else step.removeAttribute('aria-current');
              });
              if (focusedScene >= 0 && focusedScene !== interactiveIndex)
                steps[index]?.focus({ preventScroll: true });
            };
            timeline.eventCallback('onUpdate', sync);
            const pin = ScrollTrigger.create({
              trigger: stage,
              animation: timeline,
              pin: true,
              start: 'top top+=112',
              end: () => `+=${window.innerHeight * (scenes.length - 1) * 0.85}`,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            });
            steps.forEach((element, index) => {
              const listener = (event: MouseEvent) => {
                if (
                  event.button !== 0 ||
                  event.ctrlKey ||
                  event.metaKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                window.scrollTo({
                  top:
                    pin.start +
                    (centers[index] / timeline.duration()) *
                      (pin.end - pin.start),
                  behavior: 'auto',
                });
              };
              element.addEventListener('click', listener);
              jumps.push({ element, listener });
            });
            sync();
          }
        }
        const exposeFocused = (event: FocusEvent) => {
          if (!(event.target instanceof Node)) return;
          for (const [section, timeline] of focusReveals) {
            if (!section.contains(event.target)) continue;
            timeline.progress(1);
            timeline.scrollTrigger?.kill(false);
            focusReveals.delete(section);
          }
        };
        root.addEventListener('focusin', exposeFocused);
        refresh();
        return () => {
          removeHeroFocus();
          root.removeEventListener('focusin', exposeFocused);
          restoreProjectScene();
          restoreProjectScene = () => {};
        };
      },
    );
  } catch (error) {
    media.revert();
    restoreProjectScene();
    console.error(
      'Homepage motion was disabled; static content remains available.',
      error,
    );
  }
  root.addEventListener('load', refresh, true);
  root.addEventListener('error', refresh, true);
  root.addEventListener('loadedmetadata', refresh, true);
  document.fonts?.addEventListener('loadingdone', refresh);
  let width = root.offsetWidth;
  let height = root.offsetHeight;
  const observer =
    typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(() => {
          if (root.offsetWidth !== width || root.offsetHeight !== height) {
            width = root.offsetWidth;
            height = root.offsetHeight;
            refresh();
          }
        });
  observer?.observe(root);
  return () => {
    disposed = true;
    observer?.disconnect();
    root.removeEventListener('load', refresh, true);
    root.removeEventListener('error', refresh, true);
    root.removeEventListener('loadedmetadata', refresh, true);
    document.fonts?.removeEventListener('loadingdone', refresh);
    media.revert();
    restoreProjectScene();
    cancelAnimationFrame(refreshFrame);
  };
}
