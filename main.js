const menuIcon = document.getElementById("menu");
const crossIcon = document.getElementById("cross");
const mobileNav = document.getElementById("mobNav");
const heroSection = document.getElementById("hero-section");

[menuIcon, crossIcon].forEach((icon) => {
  icon.addEventListener("click", () => {
    const isHidden = mobileNav.classList.contains("hidden");

    // Toggle visibility
    menuIcon.classList.toggle("hidden");
    crossIcon.classList.toggle("hidden");
    heroSection.classList.toggle("hidden");

    if (isHidden) {
      // Show with animation
      mobileNav.classList.remove("hidden", "animate-slide-out");
      mobileNav.classList.add("animate-slide-in");
    } else {
      // Hide with animation
      mobileNav.classList.remove("animate-slide-in");
      mobileNav.classList.add("animate-slide-out");

      // Wait for animation to finish before hiding element
      setTimeout(() => {
        mobileNav.classList.add("hidden");
      }, 500);
    }
  });
});
