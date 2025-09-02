gsap.registerPlugin(ScrollTrigger);

// gsap.from('#about-us-image', {
//     scrollTrigger: {
//         trigger: "#about-us-image-container",
//         start: "top top",
//         end: "bottom top",
//         scrub: 0.2,
//         markers: true,
//     },
//     yPercent: -30,
//     ease: "none",
//     duration: 1,
// });

let tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#about-us-image-container",
        scrub: 0.2,
    },
});

tl.from('#about-us-image', {
    yPercent: -30,
    ease: "none",
}).to('#about-us-image', {
    yPercent: 30,
    ease: "none",
});

gsap.from('#about-us-image-container', {
    scrollTrigger:{
        trigger: ".about-us",
        start: "top bottom",
        end: "bottom bottom"
    },
    ease: "power3.out",
    xPercent: -100,
    opacity: 0,
    duration: 1,
});

gsap.from('#about-us-text-container', {
    scrollTrigger:{
        trigger: ".about-us",
        start: "top bottom",
        end: "bottom bottom"
    },
    ease: "power3.out",
    xPercent: 100,
    opacity: 0,
    duration: 1,
});

gsap.from('.partner-body', {
    scrollTrigger:{
        trigger: ".partners-container",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "power3.out",
    opacity: 0,
    stagger: 0.1,
    duration: 1,
});

let tlSpeakers = gsap.timeline({
    scrollTrigger: {
        trigger: ".speaker-container",
        scrub: true,
    },
});

tlSpeakers.from('#speakers-bg', {
    yPercent: -50,
    ease: "none",
}).to('#speakers-bg', {
    yPercent: 50,
    ease: "none",
});

gsap.from('.speakers-img', {
    scrollTrigger:{
        trigger: ".speakers-body",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "power3.out",
    yPercent: 120,
    stagger: 0.1,
});

gsap.from('.attend-1-body', {
    scrollTrigger:{
        trigger: ".attend-container-1",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "power3.out",
    yPercent: 120,
    opacity: 0,
    stagger: 0.1,
});

gsap.from('.attend-2-body', {
    scrollTrigger:{
        trigger: ".attend-container-2",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "power3.out",
    yPercent: 120,
    opacity: 0,
    stagger: 0.1,
});

gsap.from('.awards-1-body', {
    scrollTrigger:{
        trigger: ".awards-content-1",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "power3.out",
    yPercent: 120,
    opacity: 0,
    stagger: 0.1,
});

gsap.from('.awards-2-body', {
    scrollTrigger:{
        trigger: ".awards-content-2",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "power3.out",
    yPercent: 120,
    opacity: 0,
    stagger: 0.1,
});

let tlAttend = gsap.timeline({
    scrollTrigger: {
        trigger: "#attend-container",
        scrub: true,
    },
});

tlAttend.from('#attend-bg', {
    yPercent: -50,
    ease: "none",
}).to('#attend-bg', {
    yPercent: 50,
    ease: "none",
});

gsap.from('#awards-text', {
    scrollTrigger:{
        trigger: ".awards-body",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "power3.out",
    xPercent: -100,
    stagger: 0.1,
});

gsap.from('.pricing-body', {
    scrollTrigger:{
        trigger: "#pricing-content",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "power3.out",
    yPercent: 100,
    stagger: 0.1,
});

gsap.from('#venue-text', {
    scrollTrigger:{
        trigger: ".venue-container",
        start: "top center",
        end: "bottom bottom"
    },
    ease: "none",
    opacity: 0,
});


// gsap.from('#about-us-image', {
//     scrollTrigger: {
//         trigger: "#about-us",
//         start: "top top",
//         end: "bottom top",
//         scrub: 0.2,
//         pin: true,
//         // markers: true,
//     },
//     ease: "none",
//     width: "30%",
//     duration: 3,
// });