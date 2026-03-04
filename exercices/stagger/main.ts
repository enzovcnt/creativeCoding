import gsap from 'gsap';

import "@/style.css";
import "./style.css";

gsap.fromTo(".one", {y: 0}, {y: 100, duration: 2, overflow: 0} );

console.log("exemple");
