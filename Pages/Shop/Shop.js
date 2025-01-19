gsap.registerPlugin(ScrollTrigger, ScrollSmoother, MotionPathPlugin)

/* Scroll Smooth */

let smoothscroll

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

// loading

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

/* nav bar & drop down */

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

