// Background clock for the site monitor's pages: posts 'tick' every `ms` milliseconds. Browsers throttle timers in
// pages that are hidden or minimised (to about once a minute after a few minutes), much less in workers, so polling
// driven from here keeps the data current while nobody is looking. Start with postMessage({ms}).
let timer = null;
onmessage = e => {
  clearInterval(timer);
  timer = setInterval(() => postMessage('tick'), Math.max(1000, +e.data.ms || 5000));
};
