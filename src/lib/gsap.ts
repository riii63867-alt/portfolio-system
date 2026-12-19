// Єдина точка входу для GSAP: тут реєструємо плагіни один раз.
// Імпортуємо gsap, ScrollTrigger і useGSAP лише звідси, не з пакетів напряму.
// Файл підключають тільки клієнтські компоненти ('use client').
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
