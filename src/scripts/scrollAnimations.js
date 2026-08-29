import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initFadeInOnScroll(selector) {
  const elements = document.querySelectorAll(selector);

  elements.forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',  // 元素頂端進到視窗 80% 高度時觸發
        toggleActions: 'play none none none',
      },
    });
  });
}