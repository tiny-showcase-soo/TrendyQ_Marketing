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
        <svg version="1.1" viewBox="0 0 291.04 171.98" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
            <defs>
                <radialGradient id="visionGradient1" cx="145.52" cy="85.46" r="81.225" gradientTransform="matrix(1 0 0 .25571 3.3333e-6 64.137)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ad00a4" offset="0"/>
                    <stop stop-color="#7100c7" offset="1"/>
                </radialGradient>
                <radialGradient id="visionGradient2" cx="145.52" cy="85.99" r="167.01" gradientTransform="matrix(.47523 0 0 .42 76.365 49.874)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#dc0000" offset="0"/>
                    <stop stop-color="#b40000" offset="1"/>
                </radialGradient>
                    <linearGradient id="visionGradient3" x1="142.61" x2="226.38" y1="86.005" y2="86.005" gradientUnits="userSpaceOnUse">
                    <stop stop-opacity="0" offset=".17297"/>
                    <stop stop-color="#50008e" offset=".5"/>
                    <stop stop-color="#1a1a1a" offset="1"/>
                </linearGradient>
                <linearGradient id="visionGradient4" x1="142.61" x2="226.38" y1="86.005" y2="86.005" gradientTransform="matrix(-1 0 0 1 291 0)" gradientUnits="userSpaceOnUse">
                    <stop stop-opacity="0" offset=".18919"/>
                    <stop stop-color="#50008e" offset=".5"/>
                    <stop stop-color="#1a1a1a" offset="1"/>
                </linearGradient>
            </defs>
            <rect x="-5.1173" y="-5.3528" width="299.41" height="183.06" rx="0" ry="0"/>
            <g stroke="#fff" stroke-linecap="round">
                <path d="m250.15 86.674s-69.754-27.391-104.63-27.391c-34.877 0-104.63 27.391-104.63 27.391s69.754 26.021 104.63 26.021c34.877 0 104.63-26.021 104.63-26.021z" fill="none" stroke-width="1.3229"/>
                <path d="m237.89 86.594s-61.577-24.18-92.366-24.18c-30.789 0-92.366 24.18-92.366 24.18s61.577 22.971 92.366 22.971c30.789 0 92.366-22.971 92.366-22.971z" fill="none" stroke-width="1.3229"/>
                <path d="m137.39-81.021s14.441 30.441 12.386 47.234c-2.055 16.793-28.731 39.277-30.073 56.264-0.61748 7.8137 0.97537 17.902 2.8675 26.557-6.5898-4.2406-12.719-9.0405-16.054-13.864-9.6931-14.018-0.14426-45.493-10.378-58.977-10.233-13.484-41.165-30.774-41.165-30.774s27.727 19.142 34.344 34.713c6.6169 15.571-5.2432 48.38 2.0877 63.763 3.3374 7.0028 9.7786 14.932 15.824 21.568-7.8487-0.37465-15.583-1.4665-20.897-3.9827-15.404-7.2938-22.871-39.325-38.475-45.886-15.604-6.5606-51.038-6.0689-51.038-6.0689s33.584 2.7139 47.099 12.89c13.516 10.176 19.65 44.52 33.689 54.176 1.5672 1.0778 3.3485 2.1067 5.2379 3.0965 5.7961 3.0363 12.804 5.6341 19.238 7.6879-5.3457 2.7528-10.846 5.0992-15.759 6.2601-1.4989 0.35414-2.9492 0.61033-4.3176 0.72192-16.987 1.3853-39.47-22.622-56.264-20.501-16.794 2.1205-47.234 20.263-47.234 20.263s30.441-14.441 47.234-12.386c16.793 2.055 39.277 28.731 56.264 30.073 7.8294 0.61872 17.916-0.96537 26.544-2.8515-4.2344 6.5851-9.029 12.704-13.851 16.038-14.018 9.6931-45.493 0.14428-58.977 10.378-13.484 10.233-30.774 41.165-30.774 41.165s19.142-27.727 34.713-34.344c15.571-6.6169 48.38 5.2431 63.763-2.0877 6.9858-3.3293 14.946-9.7583 21.572-15.791-0.3694 7.8234-1.4629 15.534-3.9868 20.864-7.2938 15.404-39.325 22.871-45.886 38.475-6.5606 15.604-6.0689 51.038-6.0689 51.038s2.7139-33.584 12.89-47.099c10.176-13.516 44.52-19.65 54.176-33.689 4.3856-6.3767 8.0651-15.926 10.787-24.464 3.5936 6.9763 6.5021 14.212 6.9794 20.065 1.3853 16.987-22.622 39.47-20.501 56.264 2.1205 16.794 20.263 47.234 20.263 47.234s-14.441-30.441-12.386-47.234 28.731-39.277 30.073-56.264c0.61546-7.7881-0.98633-17.876-2.8872-26.57 6.5974 4.2437 12.735 9.049 16.073 13.877 9.6931 14.018 0.14429 45.493 10.378 58.977 10.233 13.484 41.165 30.774 41.165 30.774s-27.727-19.142-34.344-34.713c-6.6169-15.571 5.2431-48.38-2.0877-63.763-3.342-7.0124-9.7703-14.951-15.806-21.567 7.8427 0.37546 15.57 1.4678 20.88 3.9822 15.404 7.2938 22.871 39.325 38.475 45.886 15.604 6.5606 51.038 6.0689 51.038 6.0689s-33.584-2.7139-47.099-12.89c-13.516-10.176-19.65-44.52-33.689-54.176-1.4862-1.0221-3.1728-1.9978-4.9516-2.9409-5.8531-3.1032-12.989-5.7539-19.532-7.8429 5.2388-2.6985 10.627-5.0058 15.465-6.1908 1.6074-0.39369 3.159-0.67259 4.6194-0.79168 16.987-1.3853 39.47 22.622 56.264 20.501 16.794-2.1205 47.234-20.263 47.234-20.263s-30.441 14.441-47.234 12.386c-16.793-2.055-39.277-28.731-56.264-30.073-1.0617-0.083899-2.1694-0.12612-3.3125-0.13178-7.3184-0.036191-15.827 1.3677-23.235 2.9869 4.235-6.587 9.0319-12.706 13.855-16.041 14.018-9.6931 45.493-0.14428 58.977-10.378 13.484-10.233 30.774-41.165 30.774-41.165s-19.142 27.727-34.713 34.344c-15.571 6.6169-48.38-5.2432-63.763 2.0877-6.9845 3.3287-14.943 9.7561-21.568 15.788 0.36996-7.8236 1.4604-15.533 3.9832-20.861 7.2938-15.404 39.325-22.871 45.886-38.475 6.5606-15.604 6.0689-51.038 6.0689-51.038s-2.7139 33.584-12.89 47.099c-10.176 13.516-44.52 19.65-54.176 33.689-4.3866 6.3781-8.0664 15.93-10.788 24.469-3.59-6.9686-6.4995-14.204-6.9779-20.071-1.3852-16.987 22.622-39.47 20.501-56.264-2.1205-16.794-20.263-47.234-20.263-47.234z" fill="url(#visionGradient2)" stroke-width=".39688"/>
            </g>
            <path d="m226.38 86.519s-53.904-21.167-80.855-21.167-80.855 21.167-80.855 21.167 53.904 20.108 80.855 20.108 80.855-20.108 80.855-20.108z" fill="url(#visionGradient1)"/>
            <path d="m145.52 65.352c-0.75263 0-1.5336 0.02217-2.3265 0.054261-0.34633 0.014334-0.70214 0.036026-1.0558 0.056327-0.43123 0.024251-0.86595 0.052018-1.3074 0.084749-0.48532 0.036663-0.97468 0.076351-1.4718 0.12299-0.24185 0.022319-0.48775 0.04775-0.73225 0.072347-1.7222 0.17599-3.5104 0.41046-5.347 0.6904-1.3594 0.20545-2.7456 0.4374-4.1543 0.69298-0.75637 0.13766-1.517 0.27967-2.2846 0.42995a26.685 26.685 0 0 0-8.0057 18.963 26.685 26.685 0 0 0 6.8254 17.782c0.00365 7e-4 0.00721 0.00136 0.01086 0.00206 1.4876 0.2862 2.9518 0.5458 4.3982 0.78807 0.91001 0.15128 1.8143 0.29741 2.7032 0.4284 1.9815 0.29552 3.9124 0.54497 5.764 0.7276 0.10919 0.01054 0.21793 0.02038 0.3266 0.03049 0.65091 0.06193 1.2911 0.11525 1.9224 0.16123 0.37544 0.02666 0.74295 0.04684 1.111 0.0677 0.41883 0.02439 0.84028 0.0512 1.249 0.06769 0.8101 0.03174 1.6064 0.05271 2.3745 0.05271 0.76819 0 1.5644-0.02097 2.3745-0.05271 0.40873-0.01649 0.83018-0.0433 1.249-0.06769 0.3681-0.02086 0.73561-0.04104 1.111-0.0677 0.63125-0.04598 1.2714-0.0993 1.9224-0.16123 0.10867-0.01011 0.21741-0.01995 0.3266-0.03049 1.8422-0.18171 3.763-0.42943 5.734-0.72295 0.90973-0.13386 1.8354-0.28309 2.7673-0.43822 1.4336-0.24043 2.8844-0.49832 4.3584-0.78186 0.00548-0.00106 0.01105-0.00205 0.01653-0.0031a26.685 26.685 0 0 0 6.8254-17.782 26.685 26.685 0 0 0-7.8889-18.938c-0.81769-0.16064-1.6285-0.31302-2.4334-0.4594-1.3706-0.24839-2.7187-0.47344-4.0426-0.67438-1.8682-0.28611-3.6872-0.52604-5.4374-0.70487-0.22412-0.02252-0.44939-0.046057-0.67128-0.066663-0.51689-0.048854-1.0259-0.090076-1.5301-0.12816-0.42587-0.031528-0.84507-0.05801-1.2614-0.081648-0.36622-0.021252-0.73453-0.044054-1.093-0.058911-0.79309-0.032105-1.5742-0.054261-2.327-0.054261z" stroke="#000" stroke-linecap="round" stroke-width=".26458"/>
            <path d="m142.62 106.68c11.209 0.70319 25.17-2.533 37.388-5.6571 15.694-4.0283 31.145-8.9756 46.371-14.507-19.886-7.5595-40.125-14.431-60.964-18.856-7.497-1.4846-15.13-2.7562-22.799-2.359 15.304 1.04 30.155 5.2877 44.78 9.6772 11.181 3.4676 22.245 7.3118 33.162 11.538-20.142 7.2239-40.611 13.783-61.633 17.926-5.3903 1.0107-10.822 1.967-16.305 2.2379z" fill="url(#visionGradient3)"/>
            <path d="m148.38 106.68c-11.209 0.70319-25.17-2.533-37.388-5.6571-15.694-4.0283-31.145-8.9756-46.371-14.507 19.886-7.5595 40.125-14.431 60.964-18.856 7.497-1.4846 15.13-2.7562 22.799-2.359-15.304 1.04-30.155 5.2877-44.78 9.6772-11.181 3.4676-22.245 7.3118-33.162 11.538 20.142 7.2239 40.611 13.783 61.633 17.926 5.3903 1.0107 10.822 1.967 16.305 2.2379z" fill="url(#visionGradient4)"/>
            <rect x="-2.1167" y="-3.175" width="295.27" height="178.33" fill="#fff" fill-opacity=".2"/>
        </svg>    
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
    
        <svg width="500" height="850" version="1.1" viewBox="0 0 132.29 224.9" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="visionGradientphone1" cx="145.52" cy="85.46" r="81.225" gradientTransform="matrix(.46605 0 0 .11917 -1.6741 102.3)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ad00a4" offset="0"/>
                    <stop stop-color="#7100c7" offset="1"/>
                </radialGradient>
                <radialGradient id="visionGradientphone2" cx="145.52" cy="85.99" r="167.01" gradientTransform="matrix(.47523 0 0 .42 76.365 49.874)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#dc0000" offset="0"/>
                    <stop stop-color="#b40000" offset="1"/>
                </radialGradient>
                <linearGradient id="visionGradientphone3" x1="142.61" x2="226.38" y1="86.005" y2="86.005" gradientTransform="matrix(.46605 0 0 .46605 -1.6741 72.407)" gradientUnits="userSpaceOnUse">
                    <stop stop-opacity="0" offset=".17297"/>
                    <stop stop-color="#50008e" offset=".5"/>
                    <stop stop-color="#1a1a1a" offset="1"/>
                </linearGradient>
                <linearGradient id="visionGradientphone4" x1="142.61" x2="226.38" y1="86.005" y2="86.005" gradientTransform="matrix(-.46605 0 0 .46605 133.95 72.407)" gradientUnits="userSpaceOnUse">
                    <stop stop-opacity="0" offset=".18919"/>
                    <stop stop-color="#50008e" offset=".5"/>
                    <stop stop-color="#1a1a1a" offset="1"/>
                </linearGradient>
            </defs>
            <rect x="-8.7713" y="-3.8049" width="149.83" height="232.51" rx="0" ry="0"/>
            <g transform="matrix(.46605 0 0 .46605 -1.6741 72.407)" stroke="#fff" stroke-linecap="round">
                <path d="m250.15 86.674s-69.754-27.391-104.63-27.391c-34.877 0-104.63 27.391-104.63 27.391s69.754 26.021 104.63 26.021c34.877 0 104.63-26.021 104.63-26.021z" fill="none" stroke-width="2.8385"/>
                <path d="m237.89 86.594s-61.577-24.18-92.366-24.18-92.366 24.18-92.366 24.18 61.577 22.971 92.366 22.971 92.366-22.971 92.366-22.971z" fill="none" stroke-width="2.8385"/>
                <path d="m137.39-81.021s14.441 30.441 12.386 47.234-28.731 39.277-30.073 56.264c-0.61748 7.8137 0.97537 17.902 2.8675 26.557-6.5898-4.2406-12.719-9.0405-16.054-13.864-9.6931-14.018-0.14426-45.493-10.378-58.977-10.233-13.484-41.165-30.774-41.165-30.774s27.727 19.142 34.344 34.713c6.6169 15.571-5.2432 48.38 2.0877 63.763 3.3374 7.0028 9.7786 14.932 15.824 21.568-7.8487-0.37465-15.583-1.4665-20.897-3.9827-15.404-7.2938-22.871-39.325-38.475-45.886-15.604-6.5606-51.038-6.0689-51.038-6.0689s33.584 2.7139 47.099 12.89c13.516 10.176 19.65 44.52 33.689 54.176 1.5672 1.0778 3.3485 2.1067 5.2379 3.0965 5.7961 3.0363 12.804 5.6341 19.238 7.6879-5.3457 2.7528-10.846 5.0992-15.759 6.2601-1.4989 0.35414-2.9492 0.61033-4.3176 0.72192-16.987 1.3853-39.47-22.622-56.264-20.501-16.794 2.1205-47.234 20.263-47.234 20.263s30.441-14.441 47.234-12.386 39.277 28.731 56.264 30.073c7.8294 0.61872 17.916-0.96537 26.544-2.8515-4.2344 6.5851-9.029 12.704-13.851 16.038-14.018 9.6931-45.493 0.14428-58.977 10.378-13.484 10.233-30.774 41.165-30.774 41.165s19.142-27.727 34.713-34.344c15.571-6.6169 48.38 5.2431 63.763-2.0877 6.9858-3.3293 14.946-9.7583 21.572-15.791-0.3694 7.8234-1.4629 15.534-3.9868 20.864-7.2938 15.404-39.325 22.871-45.886 38.475-6.5606 15.604-6.0689 51.038-6.0689 51.038s2.7139-33.584 12.89-47.099c10.176-13.516 44.52-19.65 54.176-33.689 4.3856-6.3767 8.0651-15.926 10.787-24.464 3.5936 6.9763 6.5021 14.212 6.9794 20.065 1.3853 16.987-22.622 39.47-20.501 56.264 2.1205 16.794 20.263 47.234 20.263 47.234s-14.441-30.441-12.386-47.234 28.731-39.277 30.073-56.264c0.61546-7.7881-0.98633-17.876-2.8872-26.57 6.5974 4.2437 12.735 9.049 16.073 13.877 9.6931 14.018 0.14429 45.493 10.378 58.977 10.233 13.484 41.165 30.774 41.165 30.774s-27.727-19.142-34.344-34.713c-6.6169-15.571 5.2431-48.38-2.0877-63.763-3.342-7.0124-9.7703-14.951-15.806-21.567 7.8427 0.37546 15.57 1.4678 20.88 3.9822 15.404 7.2938 22.871 39.325 38.475 45.886 15.604 6.5606 51.038 6.0689 51.038 6.0689s-33.584-2.7139-47.099-12.89c-13.516-10.176-19.65-44.52-33.689-54.176-1.4862-1.0221-3.1728-1.9978-4.9516-2.9409-5.8531-3.1032-12.989-5.7539-19.532-7.8429 5.2388-2.6985 10.627-5.0058 15.465-6.1908 1.6074-0.39369 3.159-0.67259 4.6194-0.79168 16.987-1.3853 39.47 22.622 56.264 20.501 16.794-2.1205 47.234-20.263 47.234-20.263s-30.441 14.441-47.234 12.386-39.277-28.731-56.264-30.073c-1.0617-0.0839-2.1694-0.12612-3.3125-0.13178-7.3184-0.03619-15.827 1.3677-23.235 2.9869 4.235-6.587 9.0319-12.706 13.855-16.041 14.018-9.6931 45.493-0.14428 58.977-10.378 13.484-10.233 30.774-41.165 30.774-41.165s-19.142 27.727-34.713 34.344c-15.571 6.6169-48.38-5.2432-63.763 2.0877-6.9845 3.3287-14.943 9.7561-21.568 15.788 0.36996-7.8236 1.4604-15.533 3.9832-20.861 7.2938-15.404 39.325-22.871 45.886-38.475 6.5606-15.604 6.0689-51.038 6.0689-51.038s-2.7139 33.584-12.89 47.099c-10.176 13.516-44.52 19.65-54.176 33.689-4.3866 6.3781-8.0664 15.93-10.788 24.469-3.59-6.9686-6.4995-14.204-6.9779-20.071-1.3852-16.987 22.622-39.47 20.501-56.264-2.1205-16.794-20.263-47.234-20.263-47.234z" fill="url(#visionGradientphone2)" stroke-width=".85158"/>
            </g>
            <path d="m103.83 112.73s-25.122-9.8649-37.682-9.8649-37.682 9.8649-37.682 9.8649 25.122 9.3713 37.682 9.3713 37.682-9.3713 37.682-9.3713z" fill="url(#visionGradientphone1)"/>
            <path d="m66.146 102.86c-0.35076 0-0.71474 0.0103-1.0843 0.0253-0.16141 7e-3 -0.32723 0.0168-0.49206 0.0263-0.20097 0.0113-0.40358 0.0242-0.60931 0.0395-0.22618 0.0171-0.45425 0.0356-0.68593 0.0573-0.11271 0.0104-0.22732 0.0222-0.34126 0.0337-0.80263 0.082-1.636 0.19129-2.492 0.32176-0.63355 0.0958-1.2796 0.20385-1.9361 0.32296-0.35251 0.0642-0.707 0.13034-1.0647 0.20038a12.437 12.437 0 0 0-3.7311 8.8377 12.437 12.437 0 0 0 3.181 8.2873c0.0019 3.2e-4 0.0033 4.6e-4 0.0051 9.3e-4 0.6933 0.13338 1.3757 0.25437 2.0498 0.36728 0.42411 0.0705 0.84555 0.13861 1.2598 0.19966 0.92348 0.13772 1.8234 0.25398 2.6863 0.33909 0.05089 5e-3 0.10157 0.01 0.15221 0.0142 0.30336 0.0289 0.60172 0.0537 0.89594 0.0751 0.17497 0.0124 0.34625 0.0218 0.51778 0.0315 0.1952 0.0114 0.39161 0.0239 0.5821 0.0315 0.37755 0.0148 0.74866 0.0246 1.1066 0.0246 0.35802 0 0.72909-0.01 1.1066-0.0246 0.19049-8e-3 0.3869-0.0202 0.5821-0.0315 0.17155-0.01 0.34283-0.0191 0.51778-0.0315 0.29419-0.0214 0.59254-0.0463 0.89594-0.0751 0.05065-5e-3 0.10132-9e-3 0.15221-0.0142 0.85856-0.0847 1.7537-0.20013 2.6723-0.33693 0.42398-0.0624 0.85539-0.13193 1.2897-0.20423 0.66813-0.11205 1.3443-0.23224 2.0312-0.36439 0.0023-4.6e-4 0.0051-9.3e-4 0.0077-1e-3a12.437 12.437 0 0 0 3.181-8.2873 12.437 12.437 0 0 0-3.6766-8.8261c-0.38108-0.0749-0.75896-0.14588-1.1341-0.2141-0.63877-0.11577-1.267-0.22065-1.8841-0.3143-0.87068-0.13334-1.7184-0.24516-2.5341-0.3285-0.10445-0.0105-0.20944-0.0215-0.31285-0.0311-0.2409-0.0228-0.47812-0.042-0.7131-0.0597-0.19848-0.0147-0.39384-0.027-0.58788-0.038-0.17068-0.01-0.34233-0.0205-0.50939-0.0275-0.36962-0.015-0.73366-0.0253-1.0845-0.0253z" stroke="#000" stroke-linecap="round" stroke-width=".26458"/>
            <path d="m64.794 122.13c5.224 0.32772 11.73-1.1805 17.425-2.6365 7.3142-1.8774 14.515-4.1831 21.611-6.761-9.2679-3.5231-18.7-6.7256-28.412-8.7878-3.494-0.6919-7.0513-1.2845-10.625-1.0994 7.1324 0.48469 14.054 2.4643 20.87 4.5101 5.2109 1.6161 10.367 3.4077 15.455 5.3773-9.3872 3.3667-18.927 6.4236-28.724 8.3544-2.5122 0.47104-5.0436 0.91672-7.5989 1.043z" fill="url(#visionGradientphone3)"/>
            <path d="m67.478 122.13c-5.224 0.32772-11.73-1.1805-17.425-2.6365-7.3142-1.8774-14.515-4.1831-21.611-6.761 9.2679-3.5231 18.7-6.7256 28.412-8.7878 3.494-0.6919 7.0513-1.2845 10.625-1.0994-7.1324 0.48469-14.054 2.4643-20.87 4.5101-5.2109 1.6161-10.367 3.4077-15.455 5.3773 9.3872 3.3667 18.927 6.4236 28.724 8.3544 2.5122 0.47104 5.0436 0.91672 7.5989 1.043z" fill="url(#visionGradientphone4)"/>
            <rect x="-6.0832" y="-1.4399" width="144.46" height="227.78" fill="#fff" fill-opacity=".2"/>
        </svg>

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

