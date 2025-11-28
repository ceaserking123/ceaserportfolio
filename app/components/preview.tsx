"use client"
import { useRef, useState, useEffect } from "react"
//import { PreviewData } from "next"
import { previewElement } from "../PortfolioDto/linkDto"
import gsap from "gsap"

export default function PreviewSection(){
    const item1 = useRef(null)
    const [visible, setVisble] = useState<boolean>(false)
    const circleRef = useRef<HTMLDivElement>(null);


    function checkElement(){

    }
    function handleHover(){

        setVisble(true)
        //check the component being overed


    }
    const mouseLeave = () => { setVisble(false)}

    //proximity effect
    
  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    const rect = circle.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const maxDistance = 200; // pixels before no effect

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const proximity = Math.max(0, 1 - distance / maxDistance); // 1 near, 0 far

      // Animate based on proximity
      gsap.to(circle, {
        scale: 1 + proximity * 0.5,
        backgroundColor: `rgb(${255 - proximity * 100}, 100, 200)`,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

    return(
        <div>
            <h1 onMouseEnter={handleHover} onMouseLeave={mouseLeave} ref={item1} >
            //user component preview
            
            </h1>
            <div className="flex flex-row h-svh w-full">
                <div className=" w-[50%] h-full ">
                    <h1 className="text-">the content</h1>
                </div>
                <div>
                    {visible ? <img src="logo.svg" alt="" width={100} height={100}/> : ""}
                    
                </div>
            </div>
            <div className="flex items-center justify-center h-screen bg-red-600">
      <div
        ref={circleRef}
        className="w-32 h-32 rounded-full bg-pink-500"
      ></div>
    </div>
        </div>
    ) 
