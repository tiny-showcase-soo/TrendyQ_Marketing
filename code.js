gsap.registerPlugin(ScrollTrigger , ScrollSmoother)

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

// Mission Spacing

/*
const missionspacing = document.querySelector(".missionspacing")
const navbarheight = parseFloat(getComputedStyle(navbar).height)

missionspacing.style.height = `${navbarheight}px`
*/

// drop down

const body = document.querySelector('body')
const dropdownclipP = document.querySelector('#dropdownclipP > circle')
const dropdown = document.querySelector('.dropdown')
const dropdownWidth = parseFloat(getComputedStyle(dropdown).width)
const dropdownHeight = parseFloat(getComputedStyle(dropdown).height)
const opendropdown = document.querySelector('.navbar > :nth-child(2) > :nth-child(6)')
const closedropdown = document.querySelector('.dropdown > :nth-child(1)')

dropdownclipP.setAttribute("cx" , `${dropdownWidth}px`)
dropdownclipP.setAttribute("cy" , 80)

let dropdownMaxSide = 0

if(dropdownHeight > dropdownWidth){
    dropdownMaxSide = dropdownHeight
}else{
    dropdownMaxSide = dropdownWidth
}

opendropdown.onclick = function(){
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

closedropdown.onclick = function(){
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

/* Nav Bar */

const topbar = document.querySelector('.navbar > :nth-child(1)')
const topbarheight = parseFloat(getComputedStyle(topbar).height)
const navbarnotop = document.querySelector('.navbar > :nth-child(2)')
const navbar = document.querySelector(".navbar")

window.addEventListener('scroll', function(){

    if(this.window.scrollY >= 1500){

        dropdownclipP.setAttribute("cy" , 40)

        if(laptopwidth.matches){

            gsap.to(navbarnotop, {

                duration: 0.5,
                y: -40,
                height: 73
    
            })

        }

        if(phonewidth.matches){

            gsap.to(navbarnotop, {

                duration: 0.5,
                y: -45,
                height: 73
    
            })

        } 

        gsap.to(".navbar > :nth-child(2) > :nth-child(1)" , {

            scale: 0.8,
            duration: 0.5

        })

        gsap.to(".navbar > :nth-child(2) > :nth-child(2)" , {

            scale: 0.8,
            duration: 0.5

        })

    }

    if(this.window.scrollY <= 1500){

        dropdownclipP.setAttribute("cy" , 80)

        if(laptopwidth.matches){

            gsap.to(navbarnotop, {

                duration: 0.5,
                y: 0,
                height: 90
    
            })

        }

        if(phonewidth.matches){

            gsap.to(navbarnotop, {

                duration: 0.5,
                y: 0,
                height: 90
    
            })

        } 

        gsap.to(".navbar > :nth-child(2) > :nth-child(1)" , {

            scale: 1,
            duration: 0.5

        })

        gsap.to(".navbar > :nth-child(2) > :nth-child(2)" , {

            scale: 1,
            duration: 0.5

        })

    }

})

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

window.addEventListener('resize', function(){

    ScrollTrigger.refresh()

})

/*
gsap.to(dropdown, {
    scrollTrigger: {
        trigger: dropdown,
        pin: true,
        pinSpacing: false,
        toggleActions: "play none none none",
        start: "top top",
        end: "+=4000"
    }
})
*/

// Slide Show

const arrowleft = document.querySelector('.slideshow > div > :nth-child(1) > :nth-child(1)')
const arrowright = document.querySelector('.slideshow > div > :nth-child(1) > :nth-child(2)')
const slideshow = document.querySelector('.slideshow > div > :nth-child(2)')

let slideindex = 1

setInterval(function(){

    slideindex++

    if(slideindex == 3){ // max index 3 for 2 products

        slideindex = 1

        slideshow.style.left = `${(parseFloat(slideshow.style.left) || 0) + 200}%` // +200% for 2 products

    }

    slideshow.style.left = `${(parseFloat(slideshow.style.left) || 0) - 100}%`

}, 10000)

arrowright.onclick = function(){

    slideindex++

    if(slideindex == 3){

        slideindex = 1

        slideshow.style.left = `${(parseFloat(slideshow.style.left) || 0) + 200}%`

    }

    slideshow.style.left = `${(parseFloat(slideshow.style.left) || 0) - 100}%`

}

arrowleft.onclick = function(){

    slideindex--

    if(slideindex == 0){

        slideindex = 2

        slideshow.style.left = `${(parseFloat(slideshow.style.left) || 0) - 200}%`

    }

    slideshow.style.left = `${(parseFloat(slideshow.style.left) || 0) + 100}%`
}

// Discover

const discoverbtn = document.querySelectorAll(':is(.discover > div) > div > div:nth-child(2) > a')

for(let i = 0; i < discoverbtn.length; i++){

    gsap.to(discoverbtn[i],{
        background: "linear-gradient(90deg, rgb(180, 0, 0), rgb(220, 0, 0) 80%)",
        color: "white",
        borderColor: "white",
        duration: 1,
        scrollTrigger: {
            trigger: discoverbtn[i],
            scrub: false,
            start: "top bottom",
            end: "bottom top",
            toggleActions: "play reverse play reverse"
    
        }
    })    

}

gsap.to(discoverbtn, {
    y: -2.5,
    duration: 0.7,
    yoyo: true,
    repeat: -1,
})



// Top pick phone

const toppickphonespan = document.querySelector('.toppickphone > :nth-child(3)')

        /* New Images, create index for word and image swap */

if(phonewidth.matches){

    const toppickimg1 = document.querySelector('.toppickphone > img:nth-child(1)')
    const toppickimg2 = document.querySelector('.toppickphone > img:nth-child(2)')

    function toppickimg1function(){
        gsap.to(toppickimg1, {
            duration: 1,
            x: 450,
            rotation: 720,
            yoyo: false,
            onStart: function(){
                toppickimg2.removeEventListener("click", toppickimg2function)

                setTimeout(function(){
                    toppickimg2.addEventListener("click", toppickimg2function)
                }, 1100)
            },
            onComplete: function(){
                toppickimg2.style.zIndex = "1"
                toppickimg1.style.zIndex = "0"

                gsap.to(toppickimg1, {
                    duration: 0,
                    x: 0,
                    rotation: 0,
                    yoyo: false,
                })
            }
        })
    }

    function toppickimg2function(){
        gsap.to(toppickimg2, {
            duration: 1,
            x: 450,
            rotation: 720,
            yoyo: false,
            onStart: function(){
                toppickimg1.removeEventListener("click", toppickimg1function)

                setTimeout(function(){
                    toppickimg1.addEventListener("click", toppickimg1function)
                }, 1100)
            },
            onComplete: function(){
                toppickimg1.style.zIndex = "1"
                toppickimg2.style.zIndex = "0"

                gsap.to(toppickimg2, {
                    duration: 0,
                    x: 0,
                    rotation: 0,
                    yoyo: false,
                })
            }
        })
    }

    toppickimg1.addEventListener("click", toppickimg1function)
    toppickimg2.addEventListener("click", toppickimg2function)

}

let TPPS = 0;

setInterval(function(){

    if(TPPS == 0){
        TPPS++
        toppickphonespan.style.boxShadow = "0 0 20px 5px rgb(180, 0, 0)"
    }else if(TPPS == 1){
        TPPS--
        toppickphonespan.style.boxShadow = "0 0 10px 10px rgb(220, 0, 0)"
    }

}, 1500)

/*

Their Awards section goes here

*/

/*

    Payment options section here

*/


