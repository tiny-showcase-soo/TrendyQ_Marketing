gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

/* Scroll Smooth */
const laptopwidth = gsap.matchMedia()

laptopwidth.add('(min-width: 1100px)', function(){
    const smoothscroll = ScrollSmoother.create({
        smooth: 1.5,
        wrapper: ".wrap",
        content: ".content",
        ignoreMobileResize: false,
        smoothTouch: 0.5,
        smooth: 1,
    })
})

/* navbar */

const navbar = document.querySelector(".navbar")

laptopwidth.add('(min-width: 1100px)', function(){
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
})

/* drop down */

const body = document.querySelector('body')
const dropdown = document.querySelector('.dropdown')
const opendropdown = document.querySelector('.navbar > :nth-child(1) > :nth-child(6)')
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

/* products view */

const searchbar = document.querySelector('.navbar > :nth-child(2) > div > input')

const product = [{
    image: "../../Images/product12.jpg",
    name: 'B Queen',
    link: '../ProductDetails/B\ Queen/BQueen.html',
},
{
    image: "../../Images/product11.jpg",
    name: 'Red Plus',
    link: '../ProductDetails/RedPlus/RedPlus.html',
}]

const productfilter1 = [...new Set(product.map(item => item))]


searchbar.addEventListener('keyup', function(input){

    const inputdata = input.target.value.toLowerCase()
    const matchedproduct = [...new Set(productfilter1.filter(item => item.name.toLowerCase().includes(inputdata)))]

    showproducts(matchedproduct)

})

const showproducts = function(item){

    const productsection = document.querySelector('.product > div').innerHTML = item.map(productresult => {

        return `
            <div>
                <img src = "${productresult.image}"/>
                <p>${productresult.name}</p>
                <a href = "${productresult.link}">DETAILS</a>
            </div>
        `

    })

}

showproducts(product)
