"use client";

import { useEffect, useRef, useState } from "react";
import { SplitText, TextPlugin } from "gsap/all";
import { useGSAP } from "@gsap/react";
import gsap, { random } from "gsap";
import Image from "next/image";





export default function NavBar() {
  const navContainer = useRef<HTMLDivElement>(null);
  const logoText = useRef<HTMLHeadingElement>(null);
  const logoText2 = useRef<HTMLHeadingElement>(null)
  const logoBox = useRef<HTMLDivElement>(null);
  const logoImage = useRef(null)
  const [navWidth, setNavWidth] =  useState<'desktop'| 'tablet' | 'mobile'>('desktop')

  const [inputValue, setInputValue] = useState("CEASER");
  

 
  // ✅ All GSAP logic inside useGSAP (runs only on client)
  useGSAP(
    () => {
      requestAnimationFrame(animation)
      gsap.registerPlugin(SplitText, TextPlugin);
      
      // ✅ Create SplitText instance *after* DOM is available
      // const logoNameChars = new SplitText(logoText.current, {
      //   type: "chars, words",
      
      // });
      // const logoNamechars2 = new SplitText(logoText2.current, {
      //   type: "chars, words"
      // })

      const tl = gsap.timeline({
        defaults: { duration: 4, ease: "none", repeat: -1, yoyo: true },
      });
      function animation (){
        let yPercent = 0;
        let direction = 1
        gsap.set(logoText2.current, {yPercent: yPercent})
        gsap.set(logoText.current, {yPercent: yPercent })
        yPercent += 0.1 * direction
        requestAnimationFrame(animation)
      }
      // logoNameChars.chars.forEach((char) => {
      //   char.classList.add("[gradient2, flex]")
      // })
      // const randomY = gsap.utils.mapRange(-10, 10, 100, 100);
      // const randomDuration = gsap.utils.random(0.5, 1.5)

      // tl.fromTo([logoNameChars.words], {
      //   yPercent: -100,
      // },{
      //   yPercent: 100,
 
      // })
      
      // ✅ Cleanup when unmounted
      // return () => logoNameChars.revert();
    }, [navContainer]
   
  );

  const textchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("input changed:", e.target.value);
    const name = e.target.value;
    setInputValue(name);
  }
  
  return (
    <div
      ref={navContainer}
      className="w-full h-[100px] flex flex-row relative "
    >
    
        <div
          className="flex  items-center flex-col mx-auto w-[150px] border-2"
          ref={logoBox}
        >
          <Image src="/logo.svg" width={100} height={100} alt="logo-image" className="w-[50px] h-[50px] border-2" ref= {logoImage} />
        <div className="h-[35.5px]  border-2 inline-block overflow-hidde absolute top-[50%]">
        <h1 ref={logoText} className="logoName text-2xl font-bold text-blue-700">
            CEASER
          </h1>  
          <h1 ref={logoText2} className="logoName text-2xl font-bold text-blue-500">CEASER</h1>
        </div>
                
          
        </div>
        
       
       
            
    </div>
  );
}
