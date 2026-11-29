// Highlights the stage rail link for the section the reader is currently viewing.
// Written with Claude Code (Anthropic).
// Reference: MDN, "Intersection Observer API"
// https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API

const railLinks = document.querySelectorAll(".rail-sections a");

function setActive(id) {
  railLinks.forEach(function (link) {
    const isActive = link.getAttribute("href") === "#" + id;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// A section counts as current while it crosses a band near the top of the window.
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      setActive(entry.target.id);
    }
  });
}, { rootMargin: "-15% 0px -75% 0px" });

railLinks.forEach(function (link) {
  const section = document.querySelector(link.getAttribute("href"));
  if (section) {
    observer.observe(section);
  }
});
