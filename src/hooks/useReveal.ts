import { useEffect, useRef, type RefObject } from 'react';

interface OpcoesReveal {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Observa os elementos com [data-reveal] dentro do container e adiciona
 * a classe "visivel" quando entram na tela. Cada item pode ter --i
 * (índice) para criar um pequeno atraso em sequência.
 * Com prefers-reduced-motion, tudo aparece de uma vez, sem animação.
 */
export function useReveal<T extends HTMLElement = HTMLElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
}: OpcoesReveal = {}): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return undefined;

    const filhos = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
    const alvos: HTMLElement[] = container.matches('[data-reveal]') ? [container, ...filhos] : filhos;

    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (semMovimento || !('IntersectionObserver' in window)) {
      alvos.forEach((el) => el.classList.add('visivel'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold, rootMargin },
    );

    alvos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}
