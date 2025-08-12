import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function PracticeApp() {
  useGSAP(() => {
    const tla = gsap.timeline();
    const tlb = gsap.timeline();

    tla
      .to(".a", { xPercent: -100, duration: 1.5, ease: "power1.inOut" })
      .to(".b", { xPercent: -100, duration: 1.5, ease: "power1.inOut" })
      .to(".c", { xPercent: -100, duration: 1.5, ease: "power1.inOut" })
      .to(".d", { xPercent: -100, duration: 1.5, ease: "power1.inOut" });

    ScrollTrigger.create({
      animation: tla,
      trigger: ".container",
      start: "top top",
      end: 1080 * 2,
      scrub: 2,
      pin: true,
      pinSpacing: false,
      snap: 1 / 4,
    });
    // #region first animation
    // tla
    //   .to(".a", {
    //     duration: 1.5,
    //     x: 500,
    //     ease: "power1.inOut",
    //   })
    //   .to(".b", {
    //     duration: 1.5,
    //     x: 500,
    //     rotate: 720,
    //     ease: "power1.inOut",
    //   })
    //   .to(".c", {
    //     duration: 1.5,
    //     x: 500,
    //     keyframes: [
    //       { y: 20 },
    //       { y: -20 },
    //       { y: 20 },
    //       { y: -20 },
    //       { y: 20 },
    //       { y: -20 },
    //       { y: 20 },
    //       { y: -20 },
    //       { y: 20 },
    //       { y: -20 },
    //       { y: 0 },
    //     ],
    //   })
    //   .to(".d", {
    //     duration: 2,
    //     x: 500,
    //     keyframes: [{ x: 500 }, { x: 500, y: -325 }],
    //   })
    //   .to(".d, .a, .b, .c", {
    //     duration: 2,
    //     x: 0,
    //     ease: "none",
    //   })
    //   .to(".container div", {
    //     y: 2000,
    //     ease: "expo.in",
    //     duration: 1.2,
    //   });

    // tlb.to(".d, .a, .b, .c", {
    //   delay: 5.5,
    //   duration: 2,
    //   borderRadius: "50%",
    // });
    // #endregion first animation

    // #region second animation
    // gsap.to(".container div", {
    //   keyframes: [
    //     { y: 30 },
    //     { y: 0 },
    //     { y: 30 },
    //     { y: 0 },
    //     { y: 30 },
    //     { y: 0 },
    //     { y: 30 },
    //     { y: 0 },
    //   ],
    //   borderRadius: "50%",
    //   stagger: 0.1,
    //   duration: 10,
    //   ease: "power2.inOut",
    // });
    // #endregion second animation

    // #region third animation

    // tla.to(".container div", {
    //   x: 500,
    //   duration: 2,
    //   rotate: -360,
    //   ease: "power1.inOut",
    //   stagger: 0.1,
    //   width: "100px",
    // });
    // #endregion third animation
  });

  return (
    <>
      <section className="h-screen w-screen bg-amber-800"></section>
      <div className="container  min-w-screen h-screen overflow-x-hidden relative">
        <div className="a bg-blue-400 w-screen h-screen text-white flex items-center justify-center absolute z-50">
          blue
        </div>
        <div className="b bg-green-400 w-screen h-screen text-white flex items-center justify-center absolute z-40">
          green
        </div>
        <div className="c bg-amber-600 w-screen h-screen text-white flex items-center justify-center absolute z-30">
          amber
        </div>
        <div className="d bg-fuchsia-600 w-screen h-screen text-white flex items-center justify-center absolute z-20">
          fuschia
        </div>
      </div>
      <section className="h-screen w-screen bg-amber-800"></section>
      <section className="h-screen w-screen bg-amber-900"></section>
    </>
  );
}

export default PracticeApp;
