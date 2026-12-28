// Shared lightweight Lenis-exact smooth scroll pub/sub store (120fps rAF, zero React re-renders)
const listeners = new Set();

const scrollState = {
  scroll: 0,
  target: 0,
  velocity: 0,
  direction: 1,
  limit: 0,
};

export function getScrollState() {
  return scrollState;
}

export function subscribeScroll(fn) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function emitScroll(scroll, target, velocity, direction, limit) {
  scrollState.scroll = scroll;
  scrollState.target = target;
  scrollState.velocity = velocity;
  scrollState.direction = direction;
  scrollState.limit = limit;
  listeners.forEach((fn) => fn(scrollState));
}

let scrollToHandler = null;
export function registerScrollTo(fn) {
  scrollToHandler = fn;
}

export function smoothScrollTo(y) {
  if (scrollToHandler) {
    scrollToHandler(y);
  } else if (typeof window !== "undefined") {
    window.scrollTo(0, y);
  }
}
