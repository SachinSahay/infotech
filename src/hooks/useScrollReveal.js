import { useEffect, useRef } from 'react';

/**
 * useScrollReveal - attaches an IntersectionObserver to a container ref.
 * When the element enters the viewport it gets the class `is-visible`.
 * @param {object} options
 * @param {number} options.threshold - 0-1, fraction visible before trigger (default 0.12)
 * @param {string} options.childSelector - if set, observe children matching this selector instead
 * @param {number} options.staggerMs - ms between each child animation (default 80)
 */
export function useScrollReveal({
  threshold = 0.12,
  childSelector = null,
  staggerMs = 80,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (childSelector) {
      // Stagger children
      const children = el.querySelectorAll(childSelector);
      children.forEach((child, i) => {
        child.style.transitionDelay = `${i * staggerMs}ms`;
      });

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            children.forEach((child) => child.classList.add('is-visible'));
            observer.disconnect();
          }
        },
        { threshold }
      );
      observer.observe(el);
      return () => observer.disconnect();
    } else {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            observer.disconnect();
          }
        },
        { threshold }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, [threshold, childSelector, staggerMs]);

  return ref;
}
