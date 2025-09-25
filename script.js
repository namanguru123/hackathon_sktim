gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});



// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();


var h1 = document.querySelectorAll("#first")


let theplug = document.querySelector(".theplug");
let theplugh = document.querySelector(".theplugh");
let theplugimg = document.querySelector("#plugimg");

let theixp = document.querySelector(".exp");
let theixph = document.querySelector(".exph");
let theexpimg = document.querySelector("#expimg");

let thehudu = document.querySelector(".hudu");
let thehuduh = document.querySelector(".huduh");
let thehuduimg = document.querySelector("#huduimg");

h1.forEach(function(elem){
   var clutter = ""
  var h1Text = elem.textContent;
  splitted = h1Text.split("");
 
  splitted.forEach(function(e){
      clutter += <span>${e}</span>
  })
  
 elem.innerHTML = clutter
})

gsap.to("#page2 h1 span",{
  color:'#fff',
  stagger:0.1,
  
  scrollTrigger:{
      trigger:"#page2",
      scroller:"#main",
      // markers:true,
      start:"0% 60%",
      end:"0% 0%",
      scrub:1,
    //   pin:true,
       pinSpacing: false
  }
})

var tll = gsap.timeline();

// tll.to(",{

// })
tll.from("#page3 .top-content h1,#p,#LEARN",{
  opacity:0,
  y:50,
 stagger:0.5,
  duration:0.4,
  delay:.1,
  scrollTrigger:{
    trigger:"#page3",
    scroller:"#main",
    markers:true,
    start:"10% 60%",
    end:"0% 0%",
    scrub:1,
  //   pin:true,
     pinSpacing: false
}
})

tll.from(".bottom-box,.box",{
 
    x:50,
  
    duration:1,
    opacity:0,
    stagger:1,
    scrollTrigger:{
      trigger:"#page3",
      scroller:"#main",
      markers:true,
      start:"40% 60%",
      end:"0% -30%",
      scrub:5,
      // pin:true,
       pinSpacing: false
  }
  })



function mousemover2(frame, element){
    frame.addEventListener('mousemove', (dets) => {
        element.style.transform = `translate(${dets.screenX - 260}px, ${dets.screenY - 260}px)`;
    })
}


let elems = document.querySelectorAll(".elem1");

elems.forEach(element => {

    let rotate = 0;
    let diffrot = 0;

    element.addEventListener("mousemove", (dets)=>{

        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;

        let difft = dets.clientY - element.getBoundingClientRect().top -80;
        let diffl = dets.clientX - element.getBoundingClientRect().left - 120;
        
        gsap.to(element.querySelector("img"), {
            opacity: 1,
            top : difft,
            ease: Power1,
            left: diffl,
            rotate : gsap.utils.clamp(-20, 20, diffrot * 0.5)
        })

        element.querySelector("img").style.display = "flex";


    })

    element.addEventListener("mouseleave", (dets)=>{
        
        gsap.to(element.querySelector("img"), {
            opacity: 0,
        })

        element.querySelector("img").style.display = "none";
    })
});


gsap.to(".loader",{

});




