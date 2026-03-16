import "@/style.css";
import "./style.css";

import gsap from "gsap";

const menu = document.querySelector(".menu");
const items = document.querySelectorAll(".item");

const timeline = gsap.timeline({
    paused: true,
    onComplete: () => console.log("cliqué")
});

timeline.to(items, {
    height: 20,
    autoAlpha: 1,
    display: "block",
    duration: 0.3,
    stagger: 0.1,
    ease: "power1.out"
});

let status = false

menu!.addEventListener("click", () => {
    timeline.play()
    status = true
});




