gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText)

/* Scroll Smooth */

const smoothscroll = ScrollSmoother.create({
    smooth: 1.5,
    wrapper: ".wrap",
    content: ".content",
    ignoreMobileResize: false,
    smoothTouch: 0.5,
    smooth: 1,
})

/* Standard match media */

const phonewidth = window.matchMedia('(max-width: 600px)')
const tabletwidth = window.matchMedia('(min-width: 600px) and (max-width: 1100px)')
const phoneandtabletwidth = window.matchMedia('(max-width: 1100px)')
const laptopwidth = window.matchMedia('(min-width: 1100px)')

/* nav bar & drop down */

const body = document.querySelector('body')
const navbar = document.querySelector('.navbar')
const openmenu = document.querySelector('.navbar > :nth-child(6)')
const dropdownclipP = document.querySelector('#dropdownclipP > circle')
const dropdown = document.querySelector('.dropdown')
const closemenu = document.querySelector('.dropdown > :nth-child(1)')
const dropdownWidth = parseFloat(getComputedStyle(dropdown).width)
const dropdownHeight = parseFloat(getComputedStyle(dropdown).height)

dropdownclipP.setAttribute("cx" , `${dropdownWidth}px`)
dropdownclipP.setAttribute("cy" , 40)

let dropdownMaxSide = 0

if(dropdownHeight > dropdownWidth){
    dropdownMaxSide = dropdownHeight
}else{
    dropdownMaxSide = dropdownWidth
}

openmenu.onclick = function(){
    dropdown.style.top = `${window.pageYOffset}px`
    dropdown.style.display = "flex"
    smoothscroll.paused(true)
    body.style.overflowY = "hidden"

    gsap.fromTo(dropdownclipP, {

        duration: 1,
        attr: {r: 0}

    },
    {

        duration: 0.8,
        ease: "power2.in",
        attr: {r: dropdownMaxSide * 1.3}

    })
}

closemenu.onclick = function(){
    body.style.overflowY = "auto"
    smoothscroll.paused(false)

    gsap.fromTo(dropdownclipP, {

        duration: 1,
        attr: {r: dropdownMaxSide * 1.3}

    },
    {

        duration: 0.8,
        ease: "power2.in",
        attr: {r: 0}

    })

    setTimeout(function(){
        dropdown.style.display = "none"
    }, 1000)
}

gsap.to(navbar, {
    scrollTrigger: {
        normalizeScroll: true,
        anticipatePin: 1,
        trigger: navbar,
        pin: true,
        pinSpacing: false,
        toggleActions: "play none none none",
        start: "top top",
        end: "+=5000"
    }
})

// Defining for Slide

const slide = document.querySelector('.slide')
const title = document.querySelector('.title')
const mission = document.querySelector('.mission')
const missionheight = parseFloat(getComputedStyle(mission).height)
const missionh2 = document.querySelector('.mission > h2')
const missionp = document.querySelector('.mission > p')

// Building Slides Animation

gsap.to(title, {

    scrollTrigger: {
        trigger: title,
        start: "bottom-=20 bottom",
        end: `bottom+=${missionheight} bottom`,
        pin: true,
        scrub: true,
    }

})

// Split All Slides' Texts

let missionh2split = new SplitText(missionh2, {type: "chars"})
let missionpsplit = new SplitText(missionp, {type: "chars"})

// Creating Chars Color and Opacity Animation

gsap.from(missionh2split.chars, {

    opacity: 0.2,

    scrollTrigger: {

        trigger: mission,
        start: "top bottom-=420",
        end: "center center",
        scrub: true,

    },

    stagger: {
        each: 0.1,
        from: 0,
    }

})

gsap.from(missionpsplit.chars, {

    opacity: 0.2,

    scrollTrigger: {

        trigger: mission,
        start: "top bottom-=420",
        end: "center center",
        scrub: true,

    },

    stagger: {
        each: 0.1,
        from: 0,
    }

})

// Generate SVG Based On Screen

if (laptopwidth.matches){

    

}
