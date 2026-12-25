// 瀏覽器端：把封面換成 YouTube 播放器（按下才載入，播放器本身約 1MB）
export function mountPlayer(box: Element, id: string, title: string) {
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  iframe.title = title;
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  box.replaceChildren(iframe);
  iframe.focus();
}
