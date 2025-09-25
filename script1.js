gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});

// Sync ScrollTrigger with Locomotive Scroll
locoScroll.on("scroll", ScrollTrigger.update);

// Set up ScrollTrigger scrollerProxy with Locomotive Scroll
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});

// Refresh ScrollTrigger and update Locomotive Scroll on window updates
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
ScrollTrigger.refresh();

var h1 = document.querySelectorAll("#first");

h1.forEach(function(elem) {
  var clutter = "";
  var h1Text = elem.textContent;
  var splitted = h1Text.split("");

  splitted.forEach(function(e) {
    clutter += `<span>${e}</span>`;
  });

  elem.innerHTML = clutter;
});

let logo = document.querySelector(".logo");
let Location;
logo.addEventListener("click", () => {
  Location = prompt("Enter Your Location :");
})

gsap.to("#page2 h1 span", {
  color: '#fff',
  stagger: 0.1,
  scrollTrigger: {
    trigger: "#page2",
    scroller: "#main",
    start: "0% 60%",
    end: "0% 0%",
    scrub: 1,
    // pin: true,
    pinSpacing: false
  }
});

var tll = gsap.timeline();

tll.from("#page3 .top-content h1, #p, #LEARN", {
  opacity: 0,
  y: 50,
  stagger: 0.5,
  duration: 0.4,
  delay: 0.1,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "#main",
    // markers: true,
    start: "10% 60%",
    end: "0% 0%",
    scrub: 1,
    // pin: true,
    pinSpacing: false
  }
});

tll.from(".bottom-box, .box", {
  x: 50,
  duration: 1,
  opacity: 0,
  stagger: 1,
  scrollTrigger: {
    trigger: "#page3",
    scroller: "#main",
    // markers: true,
    start: "40% 60%",
    end: "0% -30%",
    scrub: 5,
    // pin: true,
    pinSpacing: false
  }
});

function mousemover2(frame, element) {
  frame.addEventListener('mousemove', (dets) => {
    element.style.transform = `translate(${dets.screenX - 260}px, ${dets.screenY - 260}px)`;
  });
}





let theplug = document.querySelector(".theplug");
let theplugh = document.querySelector(".theplugh");
let theplugimg = document.querySelector("#plugimg");

let theixp = document.querySelector(".exp");
let theixph = document.querySelector(".exph");
let theexpimg = document.querySelector("#expimg");

let thehudu = document.querySelector(".hudu");
let thehuduh = document.querySelector(".huduh");
let thehuduimg = document.querySelector("#huduimg");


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

// var tlll = gsap.timeline();
// tlll.to("#main,.loader",{
//     height : 0, 
//     duration : 2
// },"aa")
// tll.from("#mental,span", {
//     y: 300,
//     stagger: 0.1,  // Reduced stagger for a smoother transition between letters
//     delay: 0.3,
//     duration: 1,
//     ease: "power3.out" // Added easing for a more natural animation
// }, "aa");

var h11 = document.querySelectorAll(".h11");

h11.forEach(function(elem) {
  var clutter = "";
  var h1Text = elem.textContent;
  var splitted = h1Text.split("");

  splitted.forEach(function(e) {
    clutter += `<span>${e}</span>`;
  });

  elem.innerHTML = clutter;
});

gsap.to(".page4 h1 span", {
  color: '#000',
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".page4",
    scroller: "#main",
    start: "10% 60%",
    // markers:true,
    end: "0% 20%",
    scrub: 1,
    // pin: true,
    pinSpacing: false
  }
});

let about = document.querySelector(".about");

about.addEventListener("click", (event) => {
  event.preventDefault();
  
})