"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Register once, for every client component that imports GSAP from here.
gsap.registerPlugin(useGSAP, CustomEase, ScrollTrigger, SplitText);

// The site's one curve (motionTokens.ease), so GSAP and Motion move alike.
CustomEase.create("smooth", "0.2,0.7,0.2,1");

export { gsap, ScrollTrigger, SplitText, useGSAP };
