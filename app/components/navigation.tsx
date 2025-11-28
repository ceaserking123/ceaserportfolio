"use client";

import React, { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import NavButton from "./navbutton";

gsap.registerPlugin(SplitText, TextPlugin, useGSAP);

export default function Navigation() {
  const container = useRef<HTMLDivElement>(null);
  const logoBox = useRef<HTMLDivElement>(null);
  const logoName = useRef<HTMLHeadingElement>(null);
  const mouseMovement = useRef({ x: 0, y: 0 });
  const mouseEnter = useRef<HTMLHeadingElement>(null);
  const setElement = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const keyRef = useRef<string>("")
  const [event, setEvent] = React.useState<boolean>(false);



  useGSAP(() => {
    const splitElement = new SplitText(setElement.current,{ type: 'chars, words' })
    splitElement.chars.forEach((char) => char.classList.add('gradient2'))

    gsap.from(splitElement.chars, {
      yPercent: -500,
      duration: 7,
      ease: 'expo.in',
      stagger: 0.05,
      opacity: 100,
      text: 'the world is ending'
    });
    gsap.to(splitElement.chars, {
      yPercent: 0,
      opacity: 1,
      ease: 'expo.inOut',
      duration: 8,
     // color: 'green',
      text: "does the to() runs"
    })
   
    // gsap.fromTo(splitElement.chars, {
    //   // text: "set something inital.fromTo() element from part of it",
    //   duration: 2,
    //   color: 'purple',
    //   stagger: 0.05,
    //   yPercent: 80,
    //   opacity: 1,
    //   ease: "power1.inOut",
    //   backgroundColor: "red",
    // }, {
    //   // text: "something else to 'to' part of it ",
    //   duration: 2,
    //   stagger: 0.05,
    //   yPercent: 0,
    //   ease: "power1.inOut",
    //   color: 'green',
    //   delay: 1,
    //   opacity: 1,
    //   backgroundColor: "blue",
    // })
  }, [])

  // 👇 GSAP animation logic runs BEFORE page fully loads (via useLayoutEffect)
  useLayoutEffect(() => {

    
    if (!logoBox.current || !logoName.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { duration: 1, ease: "elastic.out(1, 0.3)" },
      });

      // ✅ Animate logo box immediately on mount
      tl.fromTo(
        logoBox.current,
        {
          y: -50,
          x: 100,
          autoAlpha: 0,
        },
        {
          y: 0,
          x: 0,
          autoAlpha: 1,
          duration: 2,
        }
      );

      // ✅ Split text into characters
      const split = new SplitText(logoName.current, { type: "chars" });

      // ✅ Animate each character after logoBox finishes
      tl.from(split.chars, {
        duration: 1,
        y: -50,
        x: 100,
        autoAlpha: 0,
        stagger: 0.05,
      })
        .to(split.chars, {
          duration: 1,
          y: 0,
          x: 0,
          stagger: 0.05,
          ease: "elastic.out(1, 0.3)",
        })
        .add(() => {
          // optional: remove text completely after animation
          logoName.current?.remove();
          split.revert(); // clean SplitText wrapper
        });
    }, container);

    return () => ctx.revert();
  }, []);

  // 👇 GSAP hook for safe event-driven animations (clicks, hovers)
  const { contextSafe } = useGSAP({ scope: container });

  // rotate logo image on click
  const turn = contextSafe(() => {
    gsap.to(".logo-img", { rotation: 180, duration: 0.6, yoyo: true });
  });

  // track mouse movement
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = mouseMovement.current.x = e.clientX;
    const b = mouseMovement.current.y = e.clientY;
    
    
    gsap.to('.box-cusor', {
      x: a,
      y: b,
      duration: 0.5,
      ease: "power1.inOut",
    });
  };
  

  const handleKeyDown = (e: React.KeyboardEvent<HTMLHeadingElement>) => {
    e.preventDefault();
    keyRef.current = e.key;

    let ctx = gsap.context(() => {
      if (keyRef.current === "k") {
        gsap.set(textRef.current, {
          backgroundColor: "red",
        });
        gsap.set(textRef.current, {
          textContent: "There is a K included",
        });
      }
    })
    
    if(keyRef.current !== "k") {
      gsap.set(textRef.current, {clearProps: "all"})
      return ctx.revert();
    }

    console.log("key press", e.key);
  };

  // hover animation
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(mouseEnter.current, {
      scale: 1.2,
      duration: 0.3,
      ease: "power1.inOut",
      x: 5,
      y: mouseMovement.current.y * 0.02,
      repeat: 1,
      yoyo: true,
    });
  };

  return (
    <div
      ref={container}
      className="flex justify-between items-center border-b h-[56px] w-full"
      onMouseMove={handleMouseMove}
    >
      <div className="w-10 h-10 bg-amber-600 box-cusor"></div>
      <div className="lefthand-side flex w-64 bg-amber-950">
      <div className="logo flex max-w-fit h-full bg-amber-500 items-center rounded-br-[30px] relative ">
        <div ref={logoBox} className="flex flex-row pr-5 items-center">
          <h1
            ref={logoName}
            onClick={() => console.log('you click me why')}
            onMouseEnter={() => {
              setEvent(true) 
              ;
              clearTimeout( setTimeout(() => setEvent(false), 2000))
              
              console.log('mouseenter')
            }  }
            
           
            className="logo-name text-2xl bg-blue-900 text-white px-2 py-1"
          >
            CEASER
          </h1>
          {event ? <span className="absolute top-10 left-0 bg-red-500 text-white px-2 py-1 rounded animate-pulse">this is the onmouse enter event</span> : null}
          <Image
            src="/logo.svg"
            className="logo-img ml-2 cursor-pointer"
            alt="logo"
            onClick={turn}
            width={25}
            height={25}
          />
        </div>
      </div>
      </div>
      {/* LOGO BOX */}
      

      {/* Mouse Enter example */}
      <h1
      ref={textRef}
      
      tabIndex={0} // makes h1 focusable for key events
      onMouseEnter={handleMouseEnter}
      onKeyDown={handleKeyDown}
      className="p-4 border"
    >
      mouse enter learning
    </h1>

      <h1 ref= {setElement} className="opacity-100 overflow-visible">set something react element</h1>

      {/* Nav elements */}
      <nav className="flex items-center gap-2">
        <span>navigation bar</span>
        <Button>
          <Link href="/about">About Me</Link>
        </Button>
        <NavButton value="special nav button" />
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Button</Button>
      </nav>

      {/* Fancy button */}
      <div className="relative inline-block group m-[5px] h-12">
        {/* Corner grid lines */}
        <span className="absolute top-0 left-0 w-5 h-[2px] bg-red-500 group-hover:bg-red-600 transition-all duration-300 -translate-x-2"></span>
        <span className="absolute top-0 left-0 w-[2px] h-5 bg-red-500 group-hover:bg-red-600 transition-all duration-300 -translate-y-2"></span>

        <span className="absolute top-0 right-0 w-5 h-[2px] bg-red-500 group-hover:bg-red-600 transition-all duration-300 translate-x-2"></span>
        <span className="absolute top-0 right-0 w-[2px] h-5 bg-red-500 group-hover:bg-red-600 transition-all duration-300 -translate-y-2"></span>

        <span className="absolute bottom-0 left-0 w-5 h-[2px] bg-red-500 group-hover:bg-red-600 transition-all duration-300 -translate-x-2"></span>
        <span className="absolute bottom-0 left-0 w-[2px] h-5 bg-red-500 group-hover:bg-red-600 transition-all duration-300 translate-y-2"></span>

        <span className="absolute bottom-0 right-0 w-5 h-[2px] bg-red-500 group-hover:bg-red-600 transition-all duration-300 translate-x-2"></span>
        <span className="absolute bottom-0 right-0 w-[2px] h-5 bg-red-500 group-hover:bg-red-600 transition-all duration-300 translate-y-2"></span>

        <button className="relative px-6 py-3 bg-transparent border text-red-500 font-semibold uppercase tracking-wide group-hover:border-red-600 group-hover:text-red-600 transition-all duration-300">
          Hover Me
        </button>

        {/* Corner dots */}
        <span className="absolute top-0 left-0 w-2 h-2 bg-red-500 rounded-sm -translate-x-2 -translate-y-2 group-hover:bg-red-600"></span>
        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-sm translate-x-2 -translate-y-2 group-hover:bg-red-600"></span>
        <span className="absolute bottom-0 left-0 w-2 h-2 bg-red-500 rounded-sm -translate-x-2 translate-y-2 group-hover:bg-red-600"></span>
        <span className="absolute bottom-0 right-0 w-2 h-2 bg-red-500 rounded-sm translate-x-2 translate-y-2 group-hover:bg-red-600"></span>
      </div>
    </div>
  );
}
