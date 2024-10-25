gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

/* Scroll Smooth */

const smoothscroll = ScrollSmoother.create({
    smooth: 1.5,
    wrapper: ".wrap",
    content: ".content",
    ignoreMobileResize: false,
    smoothTouch: 0.5,
    smooth: 1,
})

/* navbar */

const navbar = document.querySelector(".navbar")

gsap.to(navbar, {
    scrollTrigger: {
        normalizeScroll: true,
        anticipatePin: 1,
        trigger: navbar,
        pin: true,
        pinSpacing: false,
        toggleActions: "play none none none",
        start: "top top",
        end: "+=4500"
    }
})

/* drop down */

const body = document.querySelector('body')
const dropdown = document.querySelector('.dropdown')
const opendropdown = document.querySelector('.navbar > :nth-child(6)')
const closedropdown = document.querySelector('.dropdown > :nth-child(1)')

opendropdown.onclick = function(){
    dropdown.style.top = `${window.pageYOffset}px`
    dropdown.style.display = "flex"
    smoothscroll.paused(true)
    body.style.overflowY = "hidden"
}

closedropdown.onclick = function(){
    dropdown.style.display = "none"
    body.style.overflowY = "auto"
    smoothscroll.paused(false)
}

//mission


