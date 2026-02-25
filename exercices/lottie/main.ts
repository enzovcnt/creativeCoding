import "@/style.css";
import "./style.css";

import { DotLottie } from '@lottiefiles/dotlottie-web';

const canvas = document.getElementById("canvas");

const dotLottie = new DotLottie({
    canvas: canvas!,
    src: './Frame 1.json',
    autoplay: false,
    loop: false,
});
canvas?.addEventListener("mouseover", () => {
    dotLottie.play();
})


console.log("exemple");
