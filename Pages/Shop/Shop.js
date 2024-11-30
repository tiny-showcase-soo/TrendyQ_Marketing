gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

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

/* 3D product view */
let productContainerScrollPos
let productContainerHeight = product_container.getBoundingClientRect().height

searchbar.addEventListener('keyup', function(){

    product_container_card = document.querySelectorAll('.product_container > div')
    product_container_more = document.querySelectorAll('.product_container > div > :nth-child(4)')
    product_container_close = document.querySelectorAll('.product_container > div > :nth-child(6)')

    for(let i = 0; i < product_container_card.length; i++){

        product_container_more[i].addEventListener('click', function(){
    
            productContainerScrollPos = productContainerHeight/(2-i)
            product_container.style.perspectiveOrigin = `center ${productContainerScrollPos - 300}px`
    
        })
    
    }
    
    for(let i = 0; i < product_container_card.length; i++){
    
        product_container_close[i].addEventListener('click', function(){
    
            productContainerScrollPos = productContainerHeight/(2-i)
            product_container.style.perspectiveOrigin = `center ${productContainerScrollPos - 300}px`
    
        })
    
    }

    console.log(product_container_card.length)

})

for(let i = 0; i < product_container_card.length; i++){

    product_container_more[i].addEventListener('click', function(){

        productContainerScrollPos = productContainerHeight/(2-i)
        product_container.style.perspectiveOrigin = `center ${productContainerScrollPos - 300}px`

    })

}

for(let i = 0; i < product_container_card.length; i++){

    product_container_close[i].addEventListener('click', function(){

        productContainerScrollPos = productContainerHeight/(2-i)
        product_container.style.perspectiveOrigin = `center ${productContainerScrollPos - 300}px`

    })

}
