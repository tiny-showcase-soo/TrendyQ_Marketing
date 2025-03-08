/* Scroll Smooth */

if(laptopwidth.matches){

    smoothscroll = ScrollSmoother.create({
        smooth: 1,
        wrapper: ".wrap",
        content: ".content",
    })

}else if(phoneandtabletwidth.matches){

    smoothscroll = ScrollSmoother.create({
        smooth: 0.01,
        wrapper: ".wrap",
        content: ".content",
        smoothTouch: 0.01,
        normalizeScroll: true,
    })

}

// Loading

let loaderSpan = gsap.to(loadingSpan, {
    duration: 5,
    repeat: -1,
    ease: "none",
    motionPath: {
        path: loadingPath,
        align: loadingPath,
        alignOrigin: [1, 1]
    },
})

loading.style.top = `${window.pageYOffset}px`

window.addEventListener("load", function(){

    loading.style.opacity = "0"

    setTimeout(function(){

        loading.style.display = "none"
        loaderSpan.kill()
        body.style.overflowY = "auto"

    }, 1000)

})

// translate btn

gsap.to(translation, {

    scrollTrigger: {

        trigger: translation,
        start: `-${translationBtnTop} top`,
        end: "4000 bottom",
        pin: true,
        pinSpacing: false,
        toggleActions: "play none none none"
        
    }

})

// Mission Spacing

/*
const missionspacing = document.querySelector(".missionspacing")
const navbarheight = parseFloat(getComputedStyle(navbar).height)

missionspacing.style.height = `${navbarheight}px`
*/

// drop down

dropdownclipP.setAttribute("cx" , `${dropdownWidth}px`)
dropdownclipP.setAttribute("cy" , 80)

let dropdownMaxSide = 0

if(dropdownHeight > dropdownWidth){
    dropdownMaxSide = dropdownHeight
}else{
    dropdownMaxSide = dropdownWidth
}

opendropdown.onclick = function(){
    dropdown.style.top = `${window.scrollY}px`
    dropdown.style.display = "flex"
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

window.addEventListener('scroll', function(){

    if(this.window.scrollY >= 1500){

        dropdownclipP.setAttribute("cy" , 40)

        gsap.to(navbarnotop, {

            y: -40, 
            duration: 0.5, 

        })

        navbarnotop.style.height = "73px" 

        gsap.to(".navbar > :nth-child(2) > :nth-child(1)" , {

            scale: 0.8,
            duration: 0.5

        })

        gsap.to(".navbar > :nth-child(2) > :nth-child(2)" , {

            scale: 0.85,
            duration: 0.5

        })

        if(laptopwidth.matches){

            gsap.to(".navbar > :nth-child(2) > :nth-child(2)" , {

                x: -20,
    
            })

        }

        gsap.to(NavBarTEXT, {

            scale: 0.85,
            margin: `0 1.6rem 0 1.6rem`,
            duration: 0.5

        })

    }

    if(this.window.scrollY <= 1500){

        dropdownclipP.setAttribute("cy" , 80)

        gsap.to(navbarnotop, {

            y: 0,
            duration: 0.5

        })

        navbarnotop.style.height = "90px"

        gsap.to(".navbar > :nth-child(2) > :nth-child(1)" , {

            scale: 1,
            duration: 0.5

        })

        gsap.to(".navbar > :nth-child(2) > :nth-child(2)" , {

            scale: 1,
            duration: 0.5

        })

        if(laptopwidth.matches){

            gsap.to(".navbar > :nth-child(2) > :nth-child(2)" , {

                x: 0,
    
            })

        }

        gsap.to(NavBarTEXT, {

            scale: 1,
            margin: `0 2rem 0 2rem`,
            duration: 0.5

        })

    }

})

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

// gsap.to(dropdown, {
//     scrollTrigger: {
//         trigger: dropdown,
//         pin: true,
//         pinSpacing: false,
//         toggleActions: "play none none none",
//         start: "top top",
//         end: "+=4000"
//     }
// })

// Slide Show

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

for(let i = 0; i < discoverbtn.length; i++){

    gsap.to(discoverbtn[i],{
        background: "linear-gradient(90deg, rgb(180, 0, 0), rgb(220, 0, 0) 80%)",
        boxShadow: "3px 3px 4px rgba(25, 25, 25, 0.25)",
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

/*

Their Awards section goes here

*/

/*

    Payment options section here

*/

// Social Media Footer Links

function windowToFacebook(){

    window.location.href = "https://www.facebook.com/profile.php?id=61568532200587&mibextid=ZbWKwL"

}
