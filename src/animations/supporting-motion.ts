import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type MotionProfile =
  'about' | 'expertise' | 'capability' | 'projects' | 'project' | 'contact';

const openMask = 'inset(0% 0% 0% 0%)';

function all(root: Element, selector: string) {
  return Array.from(root.querySelectorAll<HTMLElement>(selector));
}

function first(root: Element, selector: string) {
  return root.querySelector<HTMLElement>(selector);
}

function mountPage(
  root: HTMLElement,
  profile: MotionProfile,
  desktop: boolean,
  intro: boolean,
  compact: boolean,
) {
  const focusReveals = new Map<HTMLElement, gsap.core.Timeline>();

  function sequence(trigger: HTMLElement | null, opening = false) {
    if (!trigger) return;
    const top = trigger.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.94) {
      if (opening && intro) return gsap.timeline();
      return;
    }
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger,
        start: 'top 94%',
        once: true,
        fastScrollEnd: true,
      },
    });
    focusReveals.set(trigger, timeline);
    return timeline;
  }

  function text(
    timeline: gsap.core.Timeline,
    targets: HTMLElement[],
    position: number,
    { x = 0, y = 9, duration = 0.6, stagger = 0.075 } = {},
  ) {
    if (!targets.length) return;
    timeline.fromTo(
      targets,
      { x, y, opacity: 0.65 },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: compact ? duration * 0.77 : duration,
        stagger,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      },
      position,
    );
  }

  function heading(selector: string, { duration = 0.72, x = 0, y = 12 } = {}) {
    const title = first(root, selector);
    const timeline = sequence(title, true);
    if (!title || !timeline) return;
    timeline.fromTo(
      title,
      { clipPath: 'inset(0% 0% 28% 0%)', x, y },
      {
        clipPath: openMask,
        x: 0,
        y: 0,
        duration: compact ? duration * 0.72 : duration,
        ease: 'power3.out',
        clearProps: 'clipPath,transform',
      },
      0,
    );
    return timeline;
  }

  function mask(
    timeline: gsap.core.Timeline,
    target: HTMLElement,
    direction: 'left' | 'right' | 'bottom',
    { position = 0, zoom = 1, opening = false, duration = 1.05 } = {},
  ) {
    const cut = opening ? '29%' : '76%';
    const start =
      direction === 'left'
        ? `inset(0% ${cut} 0% 0%)`
        : direction === 'right'
          ? `inset(0% 0% 0% ${cut})`
          : `inset(0% 0% ${cut} 0%)`;
    const length = compact ? duration * 0.68 : duration;
    timeline.fromTo(
      target,
      { clipPath: start },
      {
        clipPath: openMask,
        duration: length,
        ease: 'power3.out',
        clearProps: 'clipPath',
      },
      position,
    );
    const image = target.matches('img') ? target : first(target, 'img');
    if (zoom !== 1 && image) {
      timeline.fromTo(
        image,
        { '--image-zoom': zoom },
        {
          '--image-zoom': 1,
          duration: length,
          ease: 'power2.out',
        },
        position,
      );
    }
  }

  function media(
    figure: HTMLElement,
    direction: 'left' | 'right' | 'bottom',
    { opening = false, zoom = 1, duration = 1.05, delay = 0 } = {},
  ) {
    const frame = first(figure, '.editorial-frame, .support-image-frame');
    const timeline = sequence(figure, opening);
    if (!frame || !timeline) return;
    mask(timeline, frame, direction, {
      opening,
      zoom,
      duration,
      position: delay,
    });
    text(
      timeline,
      all(figure, 'figcaption'),
      delay + duration * (compact ? 0.3 : 0.54),
      {
        y: 5,
        duration: 0.42,
      },
    );
  }

  function pan(selector: string) {
    if (!desktop) return;
    for (const frame of all(root, selector)) {
      const image = first(frame, 'img');
      if (!image) continue;
      gsap.fromTo(
        image,
        { '--image-pan': '-1.15%' },
        {
          '--image-pan': '1.15%',
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.55,
          },
        },
      );
    }
  }

  function rule(
    timeline: gsap.core.Timeline,
    targets: HTMLElement[],
    stagger = 0.09,
  ) {
    if (!targets.length) return;
    timeline.fromTo(
      targets,
      { '--rule-progress': 0 },
      {
        '--rule-progress': 1,
        duration: compact ? 0.4 : 0.63,
        stagger,
        ease: 'power2.out',
      },
      0,
    );
  }

  if (profile === 'about') {
    const opening = first(root, '.about-opening');
    if (opening && intro) {
      const timeline = gsap.timeline();
      const title = first(opening, 'h1 .about-text-mask > span');
      const frame = first(opening, '.editorial-frame');
      text(
        timeline,
        all(opening, '.breadcrumb, .about-hero-meta, .eyebrow'),
        0,
        {
          y: 12,
          duration: 0.55,
          stagger: 0.08,
        },
      );
      if (title)
        timeline.fromTo(
          title,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.12,
        );
      text(timeline, all(opening, '.editorial-lead, .editorial-jump'), 0.42, {
        y: 20,
        duration: 0.65,
      });
      const line = first(opening, '.about-hero-rule');
      if (line)
        timeline.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power2.inOut',
            clearProps: 'transform',
          },
          0.52,
        );
      if (frame)
        timeline.fromTo(
          frame,
          { clipPath: 'inset(0 65% 0 0)' },
          {
            clipPath: openMask,
            duration: 1.2,
            ease: 'power3.out',
            clearProps: 'clipPath',
          },
          0.35,
        );
      text(
        timeline,
        all(opening, 'figcaption, .about-hero-image-index'),
        0.92,
        {
          y: 10,
          duration: 0.5,
        },
      );
    }
    if (desktop) {
      const heroImage = first(root, '.about-hero-media img');
      if (heroImage)
        gsap.fromTo(
          heroImage,
          { '--image-pan': '-1.5%' },
          {
            '--image-pan': '1.5%',
            ease: 'none',
            scrollTrigger: {
              trigger: opening,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.25,
            },
          },
        );
    }

    const story = first(root, '.about-story');
    const storyTimeline = sequence(story);
    if (story && storyTimeline) {
      text(
        storyTimeline,
        all(story, '.about-section-index, .about-section-intro .eyebrow'),
        0,
        { x: -22, y: 0 },
      );
      const title = first(story, 'h2 .about-text-mask > span');
      if (title)
        storyTimeline.fromTo(
          title,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.12,
        );
      const figures = all(story, '.editorial-media');
      figures.forEach((figure, index) => {
        const frame = first(figure, '.editorial-frame');
        if (frame)
          mask(storyTimeline, frame, index ? 'right' : 'bottom', {
            position: index ? 0.35 : 0.08,
            duration: index ? 0.9 : 1.15,
          });
        text(storyTimeline, all(figure, 'figcaption'), index ? 0.95 : 0.75, {
          y: 7,
          duration: 0.4,
        });
      });
      text(
        storyTimeline,
        all(story, '.about-story-copy > p, .about-story-copy dl div'),
        0.3,
        {
          x: desktop ? 24 : 0,
          y: desktop ? 0 : 12,
          stagger: 0.1,
        },
      );
    }
    pan('.about-story-media .editorial-frame');

    const journey = first(root, '.about-journey');
    const rail = first(root, '.about-journey-rail > span');
    if (journey && rail)
      gsap.fromTo(
        rail,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: journey,
            start: 'top 62%',
            end: 'bottom 62%',
            scrub: 0.2,
          },
        },
      );
    const journeyHeading = sequence(first(root, '.about-journey-heading'));
    if (journeyHeading) {
      text(
        journeyHeading,
        all(
          root,
          '.about-journey-heading .about-section-index, .about-journey-heading .eyebrow',
        ),
        0,
        { x: -16, y: 0 },
      );
      const title = first(
        root,
        '.about-journey-heading h2 .about-text-mask > span',
      );
      if (title)
        journeyHeading.fromTo(
          title,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.1,
        );
    }

    all(root, '.about-chapter').forEach((chapter, index) => {
      const timeline = sequence(chapter);
      if (!timeline) return;
      text(
        timeline,
        all(
          chapter,
          '.about-chapter-meta > *, .about-chapter-year, .about-chapter-copy .eyebrow',
        ),
        0,
        {
          x: index ? 22 : -22,
          y: 0,
          duration: 0.65,
        },
      );
      const heading = first(chapter, 'h3 .about-text-mask > span');
      if (heading)
        timeline.fromTo(
          heading,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.2,
        );
      const frame = first(chapter, '.editorial-frame');
      if (frame)
        mask(timeline, frame, index ? 'right' : 'bottom', {
          position: 0.1,
          duration: 1.15,
        });
      text(
        timeline,
        all(chapter, '.about-chapter-copy > p:not(.eyebrow), figcaption'),
        0.58,
        { y: 14, duration: 0.55 },
      );
      const line = first(chapter, '.about-chapter-rule');
      if (line)
        timeline.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.68,
        );
      if (desktop) {
        const image = first(chapter, '.editorial-frame img');
        if (image)
          gsap.fromTo(
            image,
            { '--image-pan': '-1%' },
            {
              '--image-pan': '1%',
              ease: 'none',
              scrollTrigger: {
                trigger: chapter,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.25,
              },
            },
          );
      }
    });

    for (const section of all(
      root,
      '.about-record, .about-field, .about-closing',
    )) {
      const timeline = sequence(section);
      if (!timeline) continue;
      const heading = first(section, 'h2 .about-text-mask > span');
      if (heading)
        timeline.fromTo(
          heading,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.86,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.08,
        );
      text(
        timeline,
        all(
          section,
          '.about-section-index, .eyebrow, p:not(.eyebrow), .button, .text-link',
        ),
        0.24,
        {
          x: section.matches('.about-closing') ? -18 : 18,
          y: 0,
          duration: 0.55,
        },
      );
      const line = first(section, '.about-closing-rule');
      if (line)
        timeline.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.78,
            ease: 'power2.out',
            clearProps: 'transform',
          },
          0.33,
        );
      const frame = first(section, '.editorial-frame');
      if (frame)
        mask(
          timeline,
          frame,
          section.matches('.about-closing') ? 'right' : 'left',
          {
            position: 0.16,
            duration: 1.05,
          },
        );
      text(timeline, all(section, 'figcaption'), 0.85, { y: 7, duration: 0.4 });
    }
  }

  if (profile === 'expertise') {
    const opening = first(root, '.expertise-opening');
    if (opening && intro) {
      const timeline = gsap.timeline();
      const frame = first(
        opening,
        '.expertise-hero-composition .editorial-frame',
      );
      if (frame)
        timeline.fromTo(
          frame,
          { clipPath: 'inset(0 0 0 62%)' },
          {
            clipPath: openMask,
            duration: 1.25,
            ease: 'power3.out',
            clearProps: 'clipPath',
          },
          0,
        );
      text(
        timeline,
        all(
          opening,
          '.breadcrumb, .expertise-hero-meta, .expertise-hero-title .eyebrow',
        ),
        0.14,
        {
          x: -18,
          y: 0,
          duration: 0.55,
        },
      );
      const title = first(opening, 'h1 .expertise-text-mask > span');
      if (title)
        timeline.fromTo(
          title,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 1.02,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.36,
        );
      text(
        timeline,
        all(
          opening,
          '.expertise-hero-index, .expertise-hero-foot .editorial-lead, .editorial-jump',
        ),
        0.67,
        {
          y: 18,
          duration: 0.6,
          stagger: 0.09,
        },
      );
      const line = first(opening, '.expertise-rule');
      if (line)
        timeline.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power2.inOut',
            clearProps: 'transform',
          },
          0.8,
        );
      text(timeline, all(opening, 'figcaption'), 0.95, { y: 8, duration: 0.4 });
    }
    if (desktop) {
      const image = first(
        root,
        '.expertise-hero-composition .editorial-frame img',
      );
      if (image)
        gsap.fromTo(
          image,
          { '--image-pan': '-1.25%' },
          {
            '--image-pan': '1.25%',
            ease: 'none',
            scrollTrigger: {
              trigger: opening,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.25,
            },
          },
        );
    }

    const introduction = first(root, '.expertise-introduction');
    const introTimeline = sequence(introduction);
    if (introduction && introTimeline) {
      text(
        introTimeline,
        all(introduction, '.expertise-intro-meta .eyebrow, .expertise-count'),
        0,
        {
          x: 0,
          y: 22,
          duration: 0.7,
        },
      );
      const heading = first(introduction, 'h2 .expertise-text-mask > span');
      if (heading)
        introTimeline.fromTo(
          heading,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.14,
        );
      text(introTimeline, all(introduction, '.editorial-lead'), 0.35, {
        x: desktop ? 28 : 0,
        y: desktop ? 0 : 14,
        duration: 0.65,
      });
      const line = first(introduction, '.expertise-rule');
      if (line)
        introTimeline.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power2.inOut',
            clearProps: 'transform',
          },
          0.44,
        );
    }

    const catalogue = sequence(first(root, '.expertise-catalogue-intro'));
    if (catalogue)
      text(catalogue, all(root, '.expertise-catalogue-intro > span'), 0, {
        x: 16,
        y: 0,
        duration: 0.5,
      });

    if (!desktop) {
      all(root, '.showcase-step').forEach((step, index) => {
        const timeline = sequence(step);
        if (!timeline) return;
        const frame = first(step, '.editorial-frame');
        if (frame)
          mask(timeline, frame, index % 2 ? 'right' : 'left', {
            position: 0,
            duration: 0.82,
          });
        const title = first(step, 'h3');
        if (title)
          timeline.fromTo(
            title,
            { y: 18, clipPath: 'inset(0 0 25% 0)' },
            {
              y: 0,
              clipPath: openMask,
              duration: 0.68,
              ease: 'power3.out',
              clearProps: 'transform,clipPath',
            },
            0.12,
          );
        text(
          timeline,
          all(
            step,
            '.showcase-step-number, .showcase-step-copy p, .showcase-step-copy a, figcaption',
          ),
          0.2,
          {
            x: 14,
            y: 0,
            duration: 0.5,
          },
        );
      });
    }
    const scope = first(root, '.expertise-scope');
    const scopeHeading = sequence(
      first(scope ?? root, '.expertise-scope-heading'),
    );
    if (scopeHeading) {
      text(scopeHeading, all(root, '.expertise-scope-heading .eyebrow'), 0, {
        x: -16,
        y: 0,
      });
      const title = first(
        root,
        '.expertise-scope-heading h2 .expertise-text-mask > span',
      );
      if (title)
        scopeHeading.fromTo(
          title,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.14,
        );
    }
    for (const row of all(root, '.expertise-scope > .container > ol > li')) {
      const timeline = sequence(row);
      if (!timeline) continue;
      timeline.fromTo(
        row,
        { '--scope-rule': 0 },
        {
          '--scope-rule': 1,
          duration: 0.75,
          ease: 'power2.out',
        },
        0,
      );
      text(timeline, all(row, '.expertise-scope-index'), 0.06, {
        y: 22,
        duration: 0.58,
      });
      const title = first(row, 'h3 .expertise-text-mask > span');
      if (title)
        timeline.fromTo(
          title,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.13,
        );
      text(timeline, all(row, 'ul li, .text-link'), 0.28, {
        x: 18,
        y: 0,
        stagger: 0.08,
        duration: 0.52,
      });
    }

    const portfolio = sequence(first(root, '.expertise-portfolio'));
    if (portfolio)
      text(portfolio, all(root, '.expertise-portfolio a'), 0, {
        x: -22,
        y: 0,
        duration: 0.6,
      });
    const closing = sequence(first(root, '.support-contact-cta'));
    if (closing) {
      const title = first(root, '.support-contact-cta h2');
      if (title)
        closing.fromTo(
          title,
          { y: 34, clipPath: 'inset(0 0 34% 0)' },
          {
            y: 0,
            clipPath: openMask,
            duration: 0.88,
            ease: 'power3.out',
            clearProps: 'transform,clipPath',
          },
          0,
        );
      text(
        closing,
        all(root, '.support-contact-cta .lead, .support-contact-cta .button'),
        0.25,
        {
          x: 18,
          y: 0,
          duration: 0.56,
        },
      );
      closing.fromTo(
        first(root, '.support-contact-cta > .container'),
        { '--closing-rule': 0 },
        {
          '--closing-rule': 1,
          duration: 0.8,
          ease: 'power2.inOut',
        },
        0.16,
      );
    }
  }

  if (profile === 'projects') {
    const opening = first(root, '.portfolio-opening');
    if (opening && intro) {
      const timeline = gsap.timeline();
      const title = first(opening, '[data-portfolio-title]');
      const frame = first(opening, '.portfolio-hero-frame');
      text(timeline, all(opening, '.breadcrumb, .support-hero-meta'), 0, {
        y: 8,
        duration: 0.48,
      });
      if (title)
        timeline.fromTo(
          title,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.92,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.1,
        );
      if (frame)
        mask(timeline, frame, 'left', {
          opening: true,
          position: 0.12,
          duration: 1.15,
          zoom: 1.04,
        });
      rule(timeline, all(opening, '.portfolio-hero-media'));
      text(
        timeline,
        all(opening, '.portfolio-opening-index, .portfolio-hero-caption'),
        0.48,
        { y: 12, duration: 0.5 },
      );
      text(timeline, all(opening, '.portfolio-opening-foot > *'), 0.64, {
        y: 18,
        duration: 0.55,
        stagger: 0.1,
      });
    }
    pan('.portfolio-hero-frame');
    all(root, '.portfolio-item').forEach((item, index) => {
      const frame = first(item, '.portfolio-preview');
      const timeline = sequence(item, index === 0);
      if (!timeline) return;
      if (frame)
        mask(timeline, frame, index % 2 ? 'right' : 'bottom', {
          opening: index === 0,
          duration: 1.05,
        });
      const title = first(
        item,
        '.portfolio-item-copy h2 .support-heading-mask > span',
      );
      if (title)
        timeline.fromTo(
          title,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.16,
        );
      text(
        timeline,
        all(
          item,
          '.portfolio-item-index, .portfolio-meta, .portfolio-item-copy .text-link, figcaption',
        ),
        0.28,
        { y: 9, stagger: 0.08 },
      );
      rule(timeline, all(item, '.portfolio-item-copy'));
    });
  }
  if (profile === 'capability' || profile === 'project') {
    const capability = profile === 'capability';
    const detailTitle = capability
      ? sequence(first(root, '.detail-opening h1'), true)
      : sequence(first(root, '.detail-opening h1'), true);
    if (detailTitle) {
      if (capability || profile === 'project') {
        const title = first(
          root,
          capability
            ? '.detail-opening h1 .expertise-text-mask > span'
            : '.detail-opening h1 .support-heading-mask > span',
        );
        if (title)
          detailTitle.fromTo(
            title,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.78,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.08,
          );
      }
      text(
        detailTitle,
        all(
          root,
          capability
            ? '.detail-opening .breadcrumb, .capability-detail-meta, .detail-opening .caption'
            : '.detail-opening .breadcrumb, .detail-opening .support-hero-meta, .detail-opening .caption',
        ),
        0.05,
        { y: 5, duration: 0.42 },
      );
    }
    for (const figure of all(root, '.detail-opening .editorial-media'))
      media(figure, capability ? 'left' : 'bottom', {
        opening: true,
        zoom: capability ? 1 : 1.045,
      });
    for (const section of all(root, '.detail-content, .detail-related')) {
      const timeline = sequence(section);
      if (timeline) {
        const rows = all(section, '.numbered-scope > li, .detail-facts > div');
        const copy = all(section, 'h2, .detail-columns > p, .editorial-lead');
        rule(timeline, rows);
        text(timeline, copy, 0, { y: capability ? 5 : 10, duration: 0.5 });
        if (capability && section.matches('.detail-related'))
          text(timeline, all(section, '.detail-links li'), 0.15, {
            x: 14,
            y: 0,
            duration: 0.48,
          });
        text(timeline, rows, 0.1, {
          x: capability ? 8 : 0,
          y: capability ? 0 : 6,
          duration: 0.49,
        });
      }
      all(section, '.editorial-media').forEach((figure, index) =>
        media(figure, index % 2 ? 'right' : 'left'),
      );
      all(section, '.gallery-thumbnail').forEach((button, index) => {
        const photo = first(button, ':scope > :is(img, .image-fallback)');
        const gallery = sequence(button);
        if (photo && gallery)
          mask(gallery, photo, index % 2 ? 'right' : 'left', { duration: 0.9 });
      });
    }
  }

  if (profile === 'contact') {
    const title = heading('[data-page-title]', { duration: 0.46, y: 6 });
    if (title)
      text(title, all(root, '.support-hero-copy .lead'), 0.08, {
        y: 4,
        duration: 0.42,
      });
    for (const figure of all(root, '.support-hero-figure'))
      media(figure, 'bottom', { opening: true, duration: 0.68 });
    for (const section of all(root, '.support-section')) {
      const timeline = sequence(section);
      if (timeline)
        text(
          timeline,
          all(
            section,
            'h2, .support-contact-methods h3, .support-contact-methods .caption, .support-pending',
          ),
          0,
          { y: 5, duration: 0.44, stagger: 0.065 },
        );
    }
  }

  const cta =
    profile === 'expertise'
      ? undefined
      : sequence(first(root, '.support-contact-cta'));
  if (cta)
    text(cta, all(root, '.support-contact-cta :is(h2, .lead)'), 0, {
      y: 7,
      duration: 0.49,
    });

  // A keyboard jump into a pending reveal must expose the focused control immediately.
  function revealOnFocus(event: FocusEvent) {
    if (!(event.target instanceof Element)) return;
    for (const [trigger, timeline] of focusReveals) {
      if (trigger.contains(event.target)) {
        timeline.progress(1);
        timeline.scrollTrigger?.kill(false);
        focusReveals.delete(trigger);
      }
    }
  }

  root.addEventListener('focusin', revealOnFocus);
  return () => {
    root.removeEventListener('focusin', revealOnFocus);
  };
}

export function mountSupportingMotion(
  root: HTMLElement,
  profile: MotionProfile,
) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia(root);
  let firstPass = true;
  let refreshFrame = 0;

  media.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 1100px) and (pointer: fine)',
      tablet: '(min-width: 768px)',
    },
    ({ conditions }) => {
      const intro = firstPass && window.scrollY < 8 && !window.location.hash;
      firstPass = false;
      if (!conditions?.motion) return;
      root.toggleAttribute('data-motion-desktop', !!conditions.desktop);
      const dispose = mountPage(
        root,
        profile,
        !!conditions.desktop,
        intro,
        !conditions.tablet,
      );
      const refresh = () => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      };
      const observer =
        typeof ResizeObserver === 'undefined'
          ? null
          : new ResizeObserver(refresh);
      observer?.observe(root);

      return () => {
        observer?.disconnect();
        cancelAnimationFrame(refreshFrame);
        delete root.dataset.motionDesktop;
        dispose();
      };
    },
  );

  return () => media.revert();
}
