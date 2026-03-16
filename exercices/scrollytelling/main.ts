import "@/style.css";
import "./style.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const logo = document.querySelector(".logo");
const path = document.querySelector(".chemin");

gsap.from(logo, {
    rotation: 180,
    scrollTrigger: {
        trigger: logo,
        markers: true,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
    }
})

gsap.to(path, {
    width: "100%",
    scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
})