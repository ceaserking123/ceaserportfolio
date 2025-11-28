'use client'

import { useState, useRef, useEffect } from "react";
import { linkDto } from "../PortfolioDto/linkDto";
import Link from "next/link";
import NavButton from "./navbutton";

export default function NavLinks(){
     const [navWidth, setNavWidth] =  useState<'desktop'| 'tablet' | 'mobile'>('desktop')
     const viewPort = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

     useEffect(() => {
         const handleSize = () => {
           if (typeof window !== 'undefined') {
             viewPort.current.width = window.innerWidth;
             viewPort.current.height = window.innerHeight;
     
             if (viewPort.current.width < 600) {
               console.log('The viewport width is less than 600 pixels.');
               setNavWidth('mobile');
             } else if (viewPort.current.width >= 600 && viewPort.current.width < 900) {
               setNavWidth('tablet');
             } else {
               setNavWidth('desktop');
             }
           }
         };
     
         // ✅ Run once on mount
         handleSize();
     
         // ✅ Add listener
         window.addEventListener('resize', handleSize);
     
         // ✅ Cleanup on unmount
         return () => window.removeEventListener('resize', handleSize);
       }, []);
    return(
        <div className="navlinks fixed bottom-10 left-0 right-0 mx-auto w-fit flex gap-4 z-50 ">
            
         {navWidth === 'desktop' &&
         <>
            {linkDto.map((link, index) => (
                <Link href={link.value.toLowerCase() === 'home' ? `/` : ` ${link.value.toLowerCase()}`} key={index + 1}>
                  <NavButton value={link.value} />
                </Link>
              ))}
         
         </>}
         {navWidth === 'tablet' && <> this is tablet</>}
         {navWidth === 'mobile' &&
        <>
        <p>the width is smaller than 600</p>
        </>}
        
        
      </div>
    )
}