import Swiper from "swiper";
import { Navigation } from "swiper/modules";


import "@/style.css";
import "./style.css";
import 'swiper/css';
import 'swiper/css/navigation';

const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    slidesPerView: 3,
    loop: true,
    grabCursor: true,
    centeredSlides: true,
    modules: [Navigation],
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    }
});