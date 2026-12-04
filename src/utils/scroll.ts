/**
 * Smoothly scrolls the window to a target element with a custom duration and easing.
 * @param element The target HTMLElement to scroll to
 * @param duration The duration of the scroll animation in milliseconds
 * @param offset The vertical offset (e.g., height of the fixed navigation bar)
 */
export function smoothScrollTo(element: HTMLElement, duration: number = 800, offset: number = 96) {
  const targetPosition = element.getBoundingClientRect().top + window.scrollY;
  const startPosition = window.scrollY;
  const distance = targetPosition - startPosition - offset;
  let startTime: number | null = null;

  // Cubic Ease-In-Out formula
  function easeInOutCubic(t: number, b: number, c: number, d: number) {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t * t + b;
    t -= 2;
    return (c / 2) * (t * t * t + 2) + b;
  }

  function animation(currentTime: number) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    
    // Calculate the next scroll position
    const run = easeInOutCubic(
      Math.min(timeElapsed, duration), 
      startPosition, 
      distance, 
      duration
    );
    
    window.scrollTo(0, run);
    
    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    } else {
      // Ensure we end exactly on the target position
      window.scrollTo(0, targetPosition - offset);
    }
  }

  requestAnimationFrame(animation);
}
