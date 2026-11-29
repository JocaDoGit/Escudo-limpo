// YouTube: esconde anúncios da página. (Os comerciais em vídeo são tratados em youtube-main.js.)
(() => {
  'use strict';

  const css = `
    #masthead-ad, #player-ads, ytd-ad-slot-renderer, ytd-in-feed-ad-layout-renderer,
    ytd-banner-promo-renderer, ytd-statement-banner-renderer, ytd-promoted-sparkles-web-renderer,
    ytd-promoted-video-renderer, ytd-display-ad-renderer, ytd-compact-promoted-video-renderer,
    ytd-action-companion-ad-renderer, ytd-player-legacy-desktop-watch-ads-renderer,
    ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],
    ytd-rich-item-renderer:has(ytd-ad-slot-renderer), ytd-rich-section-renderer:has(ytd-statement-banner-renderer),
    .ytp-ad-overlay-container, .ytp-ad-image-overlay, .ytp-featured-product, .ytd-merch-shelf-renderer,
    ytm-promoted-sparkles-web-renderer, ad-slot-renderer
    { display: none !important; }
  `;
  chrome.storage.local.get(['adsOff', 'globalOff'], (d) => {
    // avisa o youtube-main.js (que roda antes e não acessa o armazenamento da extensão)
    try { localStorage.setItem('escudoLimpoAdsOff', d.adsOff || d.globalOff ? '1' : '0'); } catch (e) {}
    if (d.adsOff || d.globalOff) return;
    const style = document.createElement('style');
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  });
})();
