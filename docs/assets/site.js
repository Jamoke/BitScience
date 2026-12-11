// A video's picture links to it on YouTube. Pressed, it plays here instead: YouTube's player,
// in its privacy-enhanced mode, takes the place of the picture's screen, and the one playing
// before goes back to its picture. Nothing loads from YouTube before a video is pressed.
let stop = null;
for (const link of document.querySelectorAll("a.video[data-youtube]")) {
  link.addEventListener("click", event => {
    event.preventDefault();
    stop?.();
    const video = document.createElement("div");
    video.className = `${link.className} playing`;
    video.style.cssText = link.style.cssText;
    video.append(...link.childNodes);
    const player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1&playsinline=1&rel=0`;
    player.title = video.querySelector(".caption")?.textContent || "Video";
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    video.querySelector(".poster").append(player);
    link.replaceWith(video);
    stop = () => { player.remove(); link.append(...video.childNodes); video.replaceWith(link); };
  });
}
