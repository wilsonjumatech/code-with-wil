//stop one audio when another is playing
document.addEventListener(
  "play",
  function (evt) {
    if (this.$AudioPlaying && this.$AudioPlaying !== evt.target) {
      this.$AudioPlaying.pause();
    }
    this.$AudioPlaying = evt.target;
  },
  true
);

//sticky navbar
let navbar = document.getElementById("navbar");

let navPos = navbar.getBoundingClientRect().top;

window.addEventListener("scroll", (e) => {
  let scrollPos = window.scrollY;
  if (scrollPos > navPos) {
    navbar.classList.add("sticky");
    header.classList.add("navbarOffsetMargin");
  } else {
    navbar.classList.remove("sticky");
    header.classList.remove("navbarOffsetMargin");
  }
});

// Create a media condition that targets viewports at least 768px wide
const mediaQuery = window.matchMedia("(max-width: 768px)");
window.addEventListener("scroll", (e) => {
  let scrollPos = window.scrollY;
  if (scrollPos > mediaQuery) {
    navbar.style.position = "fixed";
    navbar.style.bottom = 0;
  }
});
