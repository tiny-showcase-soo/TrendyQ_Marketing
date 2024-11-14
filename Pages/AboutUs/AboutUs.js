gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, MorphSVGPlugin)

/* Scroll Smooth */

let smoothscroll = ScrollSmoother.create({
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
const navbarheight = parseFloat(getComputedStyle(navbar).height)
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

let navbarscroll = ScrollTrigger.create({
        normalizeScroll: true,
        anticipatePin: 1,
        trigger: navbar,
        pin: true,
        pinSpacing: false,
        toggleActions: "play none none none",
        start: "top top",
        end: "+=5000"
})

// Defining for Slide

const slide = document.querySelector('.slide')
const title = document.querySelector('.title')
const titleheight = parseFloat(getComputedStyle(title).height)
const mission = document.querySelector('.mission')
const missionheight = parseFloat(getComputedStyle(mission).height)
const missionh2 = document.querySelector('.mission > h2')
const missionp = document.querySelector('.mission > p')
const vision = document.querySelector('.vision')
const visionheight = parseFloat(getComputedStyle(vision).height)
const visionh2 = document.querySelector('.vision > h2')
const visionp = document.querySelector('.vision > p')

// Building Slides Animation

gsap.to(title, {

    scrollTrigger: {
        trigger: title,
        start: "bottom bottom",
        end: `bottom+=${missionheight} bottom`,
        pin: true,
        scrub: true,
    }

})

gsap.to(mission, {

    scrollTrigger: {
        trigger: mission,
        start: "bottom bottom",
        end: `bottom+=${visionheight} bottom`,
        pin: true,
        scrub: true,
    }

})

// Split All Slides' Texts

let missionh2split = new SplitText(missionh2, {type: "words"})
let missionpsplit = new SplitText(missionp, {type: "words"})
let visionh2split = new SplitText(visionh2, {type: "words"})
let visionpsplit = new SplitText(visionp, {type: "words"})

// Creating Chars Color and Opacity Animation

gsap.from(missionh2split.words, {

    opacity: 0.2,

    scrollTrigger: {

        trigger: mission,
        start: "top bottom-=420",
        end: "center center",
        scrub: true,

    },

    stagger: {
        from: 0,
        each: 0.3
    }

})

gsap.from(missionpsplit.words, {

    opacity: 0.2,

    scrollTrigger: {

        trigger: mission,
        start: "top bottom-=420",
        end: "center center",
        scrub: true,

    },

    stagger: {
        from: 0,
        each: 0.3
    }

})

gsap.from(visionh2split.words, {

    opacity: 0.2,

    scrollTrigger: {

        trigger: vision,
        start: "top bottom-=420",
        end: "center center",
        scrub: true,

    },

    stagger: {
        from: 0,
        each: 0.3
    }

})

gsap.from(visionpsplit.words, {

    opacity: 0.2,

    scrollTrigger: {

        trigger: vision,
        start: "top bottom-=420",
        end: "center center",
        scrub: true,

    },

    stagger: {
        from: 0,
        each: 0.3
    }

})

// Generate SVG Based On Screen

if (laptopwidth.matches){

    mission.insertAdjacentHTML('beforeend', `
        <svg version="1.1" viewBox="0 0 264.58 171.98" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
            <defs>
                <radialGradient id="missionsquaresvgcolor" cx="132.29" cy="85.99" r="144.5" gradientTransform="matrix(1 0 0 .64913 0 30.171)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#dc0000" offset="0"/>
                    <stop stop-color="#b40000" offset="1"/>
                </radialGradient>
                <linearGradient id="missioncirclesvgcolor" x1="2.6685" x2="78.988" y1=".5337" y2="75.785" gradientTransform="translate(-25.4 -22.225)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#fd0900" stop-opacity="0" offset="0"/>
                    <stop stop-color="#060606" offset=".7"/>
                </linearGradient>
                <linearGradient id="missionpathsvgcolor" x1="209.32" x2="306.72" y1="109.3" y2="198.97" gradientUnits="userSpaceOnUse">
                    <stop offset="0"/>
                    <stop stop-color="#ff0100" stop-opacity="0" offset="1"/>
                </linearGradient>
            </defs>
            <rect x="-12.207" y="-7.8081" width="289" height="187.6" fill="url(#missionsquaresvgcolor)" stroke="#0ff" stroke-linecap="round" stroke-width=".005"/>
            <circle cx=".22011" cy=".43257" r="55.638" fill="url(#missioncirclesvgcolor)"/>
            <path d="m193.22 184.54c-4.9038-6.2901-43.639 10.003-43.14-3.7148s28.778-31.34 39.803-35.575 29.543-5.1841 36.886-8.9298c22.111-11.278-5.5386-23.914 15.052-50.815 20.59-26.901 36.809-23.717 46.472-25.156s-10.076 31.673-1.3918 43.309c8.6845 11.636 21.778 31.081 22.861 46.736s3.8275 27.318-5.5251 39.226-26.15 15.069-45.031 17.459-52.724-8.9103-62.705-16.005 1.6215-0.24459-3.2824-6.5347z" fill="url(#missionpathsvgcolor)" stroke-linecap="round" stroke-width=".26458"/>
        </svg>
    `)

    vision.insertAdjacentHTML("beforeend", `

        
        
    `)

}

if (tabletwidth){
    
}

if (phonewidth.matches){

    mission.insertAdjacentHTML("beforeend", `
    
        <svg version="1.1" viewBox="0 0 105.83 171.98" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="missionsquaresvgcolor" cx="132.29" cy="85.99" r="144.5" gradientTransform="matrix(.38943 0 0 .61888 1.3975 32.77)" gradientUnits="userSpaceOnUse">
                <stop stop-color="#dc0000" offset="0"/>
                <stop stop-color="#b40000" offset="1"/>
            </radialGradient>
            <linearGradient id="missioncirclesvgcolor" x1="2.6685" x2="78.988" y1=".5337" y2="75.785" gradientTransform="matrix(.6308 0 0 .6308 -16.265 -3.5146)" gradientUnits="userSpaceOnUse">
                <stop stop-color="#fd0900" stop-opacity="0" offset="0"/>
                <stop stop-color="#060606" offset=".7"/>
            </linearGradient>
            <linearGradient id="missionpathsvgcolor" x1="209.32" x2="306.72" y1="109.3" y2="198.97" gradientTransform="matrix(.54641 0 0 .54641 -38.804 80.948)" gradientUnits="userSpaceOnUse">
                <stop offset="0"/>
                <stop stop-color="#ff0100" stop-opacity="0" offset="1"/>
            </linearGradient>
        </defs>
            <rect x="-3.3563" y="-3.4395" width="112.54" height="178.86" fill="url(#missionsquaresvgcolor)" stroke="#0ff" stroke-linecap="round" stroke-width=".005"/>
            <circle cx="-.10423" cy="10.778" r="35.097" fill="url(#missioncirclesvgcolor)"/>
            <path d="m66.773 181.78c-2.6795-3.437-23.845 5.4658-23.572-2.0298 0.27266-7.4956 15.725-17.125 21.749-19.439 6.0242-2.314 16.143-2.8326 20.155-4.8794 12.082-6.1624-3.0264-13.067 8.2246-27.766 11.251-14.699 20.113-12.959 25.393-13.746 5.28-0.78629-5.5056 17.307-0.76049 23.665 4.7453 6.3581 11.9 16.983 12.492 25.537 0.59176 8.5541 2.0914 14.927-3.019 21.434-5.1104 6.5067-14.289 8.2339-24.605 9.5398s-28.809-4.8687-34.263-8.7453 0.88601-0.13364-1.7935-3.5706z" fill="url(#missionpathsvgcolor)" stroke-linecap="round" stroke-width=".26458"/>
        </svg>

    `
    )

    vision.insertAdjacentHTML("beforeend", `
    


    `)

    

}

//Slide SVG Animation

if(laptopwidth.matches){

    gsap.to(".mission > svg > path", {

        duration: 2,
        yoyo: true,
        ease: "back.inOut",
        repeat: -1,
        morphSVG: "m193.22 184.54c-2.4519-3.145-43.639 10.003-43.14-3.7148s20.743 4.5089 31.768 0.27393-5.6548-47.774 19.271-74.138 65.776-12.226 73.461-19.911c7.6845-7.6845 6.6636-33.751 13.713-26.701s-10.076 31.673-1.3918 43.309 21.778 31.081 22.861 46.736 3.8275 27.318-5.5251 39.226-26.15 15.069-45.031 17.459-52.724-8.9103-62.705-16.005-0.83045-3.3896-3.2824-6.5347 2.4532 3.1454 1e-3 3e-4z"
    })

}

gsap.to(".mission > svg > circle", {

    duration: 3,
    scale: 1.04,
    yoyo: true,
    ease: "linear",
    repeat: -1

})

gsap.to(".vision > svg > g > :nth-child(3)", {

    duration: 10,
    transformOrigin: "center",
    rotate: 360,
    ease: "none",
    repeat: -1,

})

