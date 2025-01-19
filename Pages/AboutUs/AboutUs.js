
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

gsap.to(vision, {

    scrollTrigger: {
        trigger: vision,
        start: "bottom bottom",
        end: `bottom+=${valueheight} bottom`,
        pin: true,
        scrub: true,
    }

})

gsap.to(value, {

    scrollTrigger: {
        trigger: value,
        start: "bottom bottom",
        end: `bottom+=${infoheight} bottom`,
        pin: true,
        scrub: true,
    }

})

// Split All Slides' Texts

let missionh2split
let missionpsplit
let visionh2split
let visionpsplit

if(languageDetect == 0){

    missionh2split = new SplitText(missionh2, {type: "words"})
    missionpsplit = new SplitText(missionp, {type: "words"})
    visionh2split = new SplitText(visionh2, {type: "words"})
    visionpsplit = new SplitText(visionp, {type: "words lines"})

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
    
    gsap.set(visionh2split.words, {
    
        backgroundColor: "rgba(255, 255, 255, 0.8)"
    
    })
    
    gsap.from(visionh2split.words, {
    
        backgroundColor: "rgba(255, 255, 255, 0)",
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

}else if(languageDetect == 1){

    missionh2split = new SplitText(missionh2, {type: "chars"})
    missionpsplit = new SplitText(missionp, {type: "chars"})
    visionh2split = new SplitText(visionh2, {type: "chars"})
    visionpsplit = new SplitText(visionp, {type: "chars lines"})

    gsap.from(missionh2split.chars, {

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
    
    gsap.from(missionpsplit.chars, {
    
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
    
    gsap.set(visionh2split.chars, {
    
        backgroundColor: "rgba(255, 255, 255, 0.8)"
    
    })
    
    gsap.from(visionh2split.chars, {
    
        backgroundColor: "rgba(255, 255, 255, 0)",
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
    
    gsap.from(visionpsplit.chars, {
    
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

}

gsap.fromTo(visionpsplit.lines, {
    
    background: "linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 0% )",

},{

    duration: 6, 

    background: "linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.8) 90%, rgba(255, 255, 255, 0) 100% )",

    scrollTrigger: {
        trigger: vision, 
        start: "top bottom-=420",
        end: "center center",
        scrub: true,

    },

    stagger: {

        from: 0,
        each: 9,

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
  <linearGradient id="linearGradient6" x1="151.58" x2="152.02" y1="129.32" y2="37.051" gradientTransform="matrix(.57378 0 0 .7467 49.328 16.051)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#b40000" offset="0"/>
   <stop stop-color="#dc0000" offset="1"/>
  </linearGradient>
  <filter id="filter6" x="-.108" y="-.108" width="1.216" height="1.216" color-interpolation-filters="sRGB">
   <feGaussianBlur stdDeviation="0.05519218"/>
  </filter>
  <linearGradient id="linearGradient9" x1="182" x2="182.25" y1="42.632" y2="135.76" gradientTransform="matrix(.7467 0 0 .7467 23.372 16.051)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#e6f0ff" offset="0"/>
   <stop stop-color="#6258ff" offset="1"/>
  </linearGradient>
  <linearGradient id="linearGradient13" x1="102.39" x2="102.67" y1="92.971" y2="134.6" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#9a9a9a" offset="0"/>
   <stop stop-color="#444" offset="1"/>
  </linearGradient>
  <linearGradient id="linearGradient15" x1="103.4" x2="103" y1="122.19" y2="63.217" gradientUnits="userSpaceOnUse">
   <stop stop-color="#fff" offset="0"/>
   <stop stop-color="#fff" stop-opacity="0" offset="1"/>
  </linearGradient>
  <filter id="filter15" x="-.012982" y="-.011156" width="1.026" height="1.0223" color-interpolation-filters="sRGB">
   <feGaussianBlur stdDeviation="0.27352086"/>
  </filter>
  <linearGradient id="linearGradient20" x1="68.847" x2="50.435" y1="91.396" y2="-13.743" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#fff000" offset="0"/>
   <stop stop-color="#fff" stop-opacity="0" offset="1"/>
  </linearGradient>
  <linearGradient id="linearGradient22" x1="95.265" x2="90.195" y1="95.799" y2="-21.081" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#64ff00" offset="0"/>
   <stop stop-color="#fff" stop-opacity="0" offset="1"/>
  </linearGradient>
  <linearGradient id="linearGradient24" x1="133.16" x2="142.23" y1="91.663" y2="-14.01" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#f00" offset="0"/>
   <stop stop-color="#fff" stop-opacity="0" offset="1"/>
  </linearGradient>
  <linearGradient id="linearGradient26" x1="80.589" x2="18.146" y1="90.329" y2="8.9395" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#00fff2" stop-opacity=".5" offset="0"/>
   <stop stop-color="#fff" stop-opacity="0" offset="1"/>
  </linearGradient>
  <linearGradient id="linearGradient28" x1="117.95" x2="176.92" y1="43.096" y2="43.096" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#fff" offset="0"/>
   <stop stop-color="#fff" stop-opacity="0" offset="1"/>
  </linearGradient>
  <radialGradient id="radialGradient30" cx="204.75" cy="99.252" r="14.76" gradientTransform="matrix(.7467 0 0 1.9306 28.904 -101.46)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#fff" offset="0"/>
   <stop stop-color="#ccc" offset="1"/>
  </radialGradient>
  <radialGradient id="radialGradient3724" cx="145.52" cy="85.99" r="97.667" gradientTransform="matrix(.7467 0 0 .7467 36.861 21.781)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#3b3b3b" offset=".55405"/>
   <stop offset="1"/>
  </radialGradient>
  <radialGradient id="radialGradient6502" cx="147.2" cy="72.19" r="89.517" gradientTransform="matrix(.73117 0 0 .41652 39.146 86.707)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#0d0d0d" offset="0"/>
   <stop offset="1"/>
  </radialGradient>
  <linearGradient id="linearGradient2" x1="59.515" x2="59.515" y1="45.946" y2="73.494" gradientTransform="matrix(.070398 0 0 .070398 133.54 46.583)" gradientUnits="userSpaceOnUse">
   <stop stop-color="#c0c0c0" offset="0"/>
   <stop stop-color="#fff" offset=".15071"/>
   <stop stop-color="#c0c0c0" offset="1"/>
  </linearGradient>
 </defs>
 <rect x="-15.811" y="-13.494" width="322.66" height="198.97" stroke-linecap="round" stroke-width=".26458"/>
 <g transform="translate(0 15.346)">
  <g stroke-linecap="round">
   <path d="m145.52 13.062a72.928 72.928 0 0 0-72.928 72.928 72.928 72.928 0 0 0 72.928 72.928 72.928 72.928 0 0 0 72.928-72.928 72.928 72.928 0 0 0-72.928-72.928z" fill="url(#radialGradient3724)" stroke-width=".26458"/>
   <path d="m171.88 61.695s0.28538 13.311 0 28.467c-0.28538 15.156-1.072 28.467-1.072 28.467h6.6706c-0.3892-3.3262-0.32482-6.9927-0.3269-10.712 1e-5 -13.293 1.6037-20.5 4.7129-20.5 3.1092-1.03e-4 4.7129 7.2065 4.7129 20.5-1e-3 3.7192 0.0623 7.3857-0.32689 10.712h6.5377s-0.81882-15.019-1.072-28.467c-0.25322-13.448 0-28.467 0-28.467z" fill="url(#radialGradient30)" stroke="#000" stroke-width=".079375"/>
   <g stroke-width=".26458">
    <rect x="140.95" y="39.314" width="1.345" height="4.4334"/>
    <path d="m142.73 41.356-14.545 11.756v62.566h14.545zm-12.156 29.867h9.7438v2.818h-9.7438z" fill="url(#linearGradient6)"/>
    <rect x="141.52" y="35.001" width=".17612" height="4.6143"/>
   </g>
   <circle transform="matrix(.7467 0 0 .7467 36.861 21.781)" cx="140.31" cy="17.327" r=".61325" fill="#f00" filter="url(#filter6)" stroke-width=".35434" style="mix-blend-mode:normal"/>
   <rect x="100.76" y="56.215" width="21.557" height="60.153" ry="1.2038" stroke="#fff" stroke-width=".079"/>
  </g>
  <g fill="#fff">
   <rect x="103.13" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="111.72" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="108.86" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="105.99" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="103.13" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="117.45" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
   <rect x="114.58" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
  </g>
  <path transform="matrix(.7467 0 0 .36256 60.471 49.907)" d="m76.986 64.218h50.568l-2.6458 58.84h-45.276z" fill="url(#linearGradient15)" fill-opacity=".1804" filter="url(#filter15)" stroke-linecap="round" stroke-width=".15183" style="mix-blend-mode:normal"/>
  <path d="m115.2 85.034s9.7324 1.5805 21.772 1.5805c12.039 0 21.772-1.5805 21.772-1.5805 1.364 0 2.5026 1.0987 2.4622 2.4622 0 0-0.65854 8.8787-0.79025 13.318-0.13171 4.4394 0 13.318 0 13.318-0.0405 1.3634-0.30788 2.4622-1.6719 2.4622h-43.544c-1.364 0-1.6315-1.0987-1.6719-2.4622 0 0 0.13171-8.8787 0-13.318-0.13171-4.4394-0.79026-13.318-0.79026-13.318-0.0405-1.3634 1.0981-2.4622 2.4622-2.4622z" fill="url(#linearGradient13)" stroke="#000" stroke-linecap="round" stroke-width=".079375"/>
  <g fill-opacity=".1804">
   <path d="m115.21 85.034c-1.364 0-2.5027 1.0988-2.4622 2.4622 0 0 0.1289 1.8589 0.23307 3.3651a85.78 64.858 0 0 0 24.109 2.6995 85.78 64.858 0 0 0 23.884-2.5718c0.11037-1.6019 0.24194-3.4929 0.24194-3.4929 0.0405-1.3634-1.0982-2.4622-2.4622-2.4622 0 0-9.7323 1.5805-21.772 1.5805-12.039 0-21.772-1.5805-21.772-1.5805z" fill="#fff"/>
   <path d="m99.071 29.896a72.928 72.928 0 0 0-4.1056 3.7769l20.102 51.52z" fill="url(#linearGradient20)"/>
   <path d="m162.06 14.982-4.1519 70.41 11.522-68.285a72.928 72.928 0 0 0-7.37-2.1246z" fill="url(#linearGradient24)"/>
   <path d="m134.89 13.86a72.928 72.928 0 0 0-6.084 1.3231l6.5871 71.803z" fill="url(#linearGradient22)"/>
   <path d="m181.19 22.403-32.646 63.785 37.388-60.904a72.928 72.928 0 0 0-4.7423-2.8813z" fill="url(#linearGradient28)"/>
  </g>
  <path d="m89.067 40.02a72.928 72.928 0 0 0-2.931 3.9154l36.503 42.449z" fill="url(#linearGradient26)"/>
  <path d="m151.49 47.893s0.51056 14.012 0.0904 35.06c-0.42012 21.048-2.6754 35.06-2.6754 35.06h20.712s-2.2592-14.207-2.6754-35.06c-0.41622-20.853 0.0904-35.06 0.0904-35.06zm2.2764 1.7034h11.128l-0.21847 6.1505h-10.713z" fill="url(#linearGradient9)" stroke-linecap="round" stroke-width=".26458"/>
  <g stroke-linecap="round">
   <g stroke-width=".26458">
    <path d="m118.79 102.11v13.572h18.244v-13.572z" fill="#8d8d8d"/>
    <path d="m116.36 99.955h22.991l-0.83194 2.744h-21.327z" fill="#a00"/>
    <rect x="120.76" y="104.57" width="14.474" height="6.5027" ry=".53768" fill="#befbf4"/>
   </g>
   <rect x="131.57" y="106.24" width="1.6131" height="1.0383" ry=".19468" fill="#fff" stroke="#000" stroke-width=".079375"/>
   <text transform="scale(.88005 1.1363)" x="150.42076" y="94.105629" fill="#ff0000" font-family="'SWGamekeys MT'" font-size=".36417px" letter-spacing=".034141px" stroke-width=".26458" text-align="center" text-anchor="middle" style="font-variant-caps:normal;font-variant-east-asian:normal;font-variant-ligatures:normal;font-variant-numeric:normal" xml:space="preserve"><tspan x="150.43784" y="94.105629" fill="#ff0000" font-family="'SWGamekeys MT'" font-size=".36417px" stroke-width=".26458" style="font-variant-caps:normal;font-variant-east-asian:normal;font-variant-ligatures:normal;font-variant-numeric:normal">OPEN</tspan></text>
  </g>
  <path d="m78.679 114.93a72.928 72.928 0 0 0 66.842 43.986 72.928 72.928 0 0 0 66.842-43.986z" fill="url(#radialGradient6502)" stroke-linecap="round" stroke-width=".26458"/>
  <path d="m136.59 49.803c-0.0252 0-0.0253 0.02241-0.0253 0.02241v0.05842h-0.13485s-0.0239-8.66e-4 -0.0239 0.02434c0 0.02533 0.0239 0.02434 0.0239 0.02434h0.13504v0.24036s-1e-5 0.01237-4e-3 0.01568c-8e-3 0.0064-0.0314 3.66e-4 -0.0314 3.66e-4l-0.0528-0.01411s-0.0193-0.0049-0.0286 0.01055c-0.0144 0.02412 5e-3 0.03412 5e-3 0.03412s0.0293 0.0146 0.0663 0.01935c0.0402 0.0051 0.0541 9.75e-4 0.0541 9.75e-4s0.0212-2e-3 0.0346-0.02121c0.0101-0.01435 9e-3 -0.03216 9e-3 -0.03216l2.8e-4 -0.25342h0.031s0.0182 0.0015 0.0182-0.02452c0-0.02575-0.0182-0.02456-0.0182-0.02456h-0.0331v-0.05853s2.1e-4 -0.02241-0.0253-0.02241zm0.7151 0.0014c-0.0234 0-0.0239 0.01673-0.0239 0.01673v0.10568h-0.0589c7e-3 -0.0069 0.0106-0.01695 4e-3 -0.02696 0 0-0.01-0.01675-0.0236-0.03547-0.0133-0.01829-0.0262-0.03285-0.0262-0.03285-0.0163-0.01862-0.0521 0.01156-0.0385 0.02754 0 0 0.0116 0.01333 0.0252 0.03281 0.0114 0.01638 0.0209 0.03275 0.0221 0.03492h-0.0161s-0.0259-0.0018-0.0373 0.0077c-0.0153 0.01284-0.0146 0.03652-0.0146 0.03652v0.25735s-1.4e-4 0.01819 0.0253 0.01819c0.0247 0 0.0253-0.01819 0.0253-0.01819v-0.25567h0.27346v0.18888c-4.9e-4 0.03324 5.4e-4 0.03435-0.0219 0.02998l-0.0594-0.01317s-0.0213-0.0039-0.0268 0.01168c-8e-3 0.02328 0.016 0.0306 0.016 0.0306l0.0875 0.01783c0.0307 0.0048 0.0543-0.01672 0.0543-0.05421v-0.21245s2e-3 -0.0219-0.0134-0.03623c-0.0111-0.01025-0.0343-0.0095-0.0343-0.0095h-0.0243c4e-3 -0.0054 0.0135-0.01609 0.0229-0.02896 0.0136-0.01872 0.0236-0.03547 0.0236-0.03547 0.0148-0.02468-0.0281-0.04937-0.0403-0.02779 0 0-0.0104 0.01818-0.0226 0.03572-0.0136 0.01948-0.0252 0.03285-0.0252 0.03285-6e-3 0.0069-3e-3 0.01652 4e-3 0.02365h-0.0537v-0.10502s-2.1e-4 -0.01673-0.0239-0.01673zm0.83865 0.0019c-0.014-4.92e-4 -0.0214 0.01226-0.0214 0.01226-0.0132 0.02891-0.0265 0.05715-0.0405 0.0848l-0.12416-7e-5c-0.027 0-0.0271 0.04875 0 0.04875h0.0981c-0.0124 0.022-0.0257 0.04359-0.0403 0.06468 0 0-0.0165 0.02299-0.0144 0.03932 3e-3 0.02194 0.0218 0.0319 0.0218 0.0319s0.0537 0.02315 0.10703 0.04882c-0.0754 0.05316-0.16859 0.06374-0.16859 0.06374-0.0226 0.0046-0.019 0.04848 0.0116 0.04467 0 0 0.11004-0.0086 0.2027-0.08556 0.0687 0.03588 0.14501 0.08294 0.14501 0.08294s0.0229 0.01215 0.0352-0.0092c0.0135-0.02345-5e-3 -0.03333-5e-3 -0.03333s-0.0408-0.02558-0.13853-0.07621c0.0655-0.0748 0.0844-0.16336 0.0861-0.17178h0.058c0.0305 0 0.0306-0.0485 0-0.0485l-0.22027-1.48e-4c0.0154-0.03203 0.0305-0.0653 0.0305-0.0653s9e-3 -0.01876-0.0123-0.02899c-4e-3 -0.0018-7e-3 -0.0027-0.0107-0.0028zm-1.8692 0.0203c-0.0187 0-0.0338 0.01505-0.0338 0.03376v0.32363c0 0.0187 0.0151 0.03376 0.0338 0.03376h0.0955c0.0187 0 0.0338-0.01506 0.0338-0.03376v-0.32363c0-0.0187-0.0151-0.03376-0.0338-0.03376zm2.56 0.01528c-0.0291 0-0.0307 0.04831 0 0.04831h0.14958v0.11001h-0.13343c-0.0313 0-0.0323 0.05064 0 0.05064h0.1335v0.1298h-0.16203c-0.0327 0-0.0323 0.05013 0 0.05013h0.3825c0.0286 0 0.0285-0.04977 0-0.04977h-0.16706v-0.13075h0.13875c0.0307 0 0.0308-0.04962 0-0.04962h-0.13853v-0.10976h0.15658c0.0231 0 0.0243-0.04878 0-0.04878l-0.35986-2.19e-4zm-2.545 0.02896h0.0609c2e-3 0 4e-3 0.0019 4e-3 0.0043v0.11503c0 0.0024-2e-3 0.0043-4e-3 0.0043h-0.0609c-2e-3 0-4e-3 -0.0019-4e-3 -0.0043v-0.11503c0-0.0024 2e-3 -0.0043 4e-3 -0.0043zm0.17047 0.07636c-4e-3 2.12e-4 -9e-3 0.0016-0.013 0.0037-9e-3 0.0033-0.014 0.01279-0.0128 0.02201 4.9e-4 0.0083 6e-3 0.01504 9e-3 0.02259 0.0203 0.04215 0.039 0.08511 0.0553 0.129 4e-3 0.0098 0.0169 0.01394 0.0268 0.01 9e-3 -0.0027 0.0188-0.01068 0.0179-0.02136-2e-3 -0.01-5e-3 -0.01942-8e-3 -0.02914-9e-3 -0.0274-0.0201-0.05483-0.0327-0.08014-9e-3 -0.01684-0.0166-0.03407-0.0275-0.04991-4e-3 -0.0053-9e-3 -0.0071-0.0151-0.0068zm1.6518 0.0048h0.13482c-1e-3 0.0085-0.0117 0.08259-0.0766 0.15014-0.0679-0.03438-0.11318-0.05551-0.11318-0.05551s0.0351-0.05814 0.055-0.09462zm-0.88061 0.04537c-0.0207 0-0.0373 0.01664-0.0373 0.03733v0.08793c0 0.02068 0.0166 0.03733 0.0373 0.03733h0.14828c0.0207 0 0.0374-0.01664 0.0374-0.03733v-0.08793c0-0.02068-0.0167-0.03733-0.0374-0.03733zm-0.94009 0.04224h0.0602c3e-3 0 5e-3 0.0021 5e-3 0.0047v0.12558c0 0.0026-2e-3 0.0047-5e-3 0.0047h-0.0602c-3e-3 0-5e-3 -0.0021-5e-3 -0.0047v-0.12562c0-0.0026 2e-3 -0.0047 5e-3 -0.0047zm0.95988 0.0038h0.10986c4e-3 0 8e-3 0.0037 8e-3 0.0082v0.05232c0 0.0045-4e-3 0.0082-8e-3 0.0082h-0.10986c-4e-3 0-8e-3 -0.0036-8e-3 -0.0082v-0.05232c0-0.0045 4e-3 -0.0082 8e-3 -0.0082zm3.5707 0.31952a0.4837 0.46084 0 0 0-0.4837 0.46085 0.4837 0.46084 0 0 0 0.44208 0.45802c0.0911 0.10424 0.20813 0.197 0.35324 0.18651 0.0822-4e-3 0.16612-0.04095 0.21413-0.10964-0.0262-0.0316-0.0524-0.0632-0.0786-0.09481-0.0341 0.04755-0.0915 0.07614-0.15309 0.07621-0.0613-7e-5 -0.11847-0.02844-0.15261-0.07564a0.4837 0.46084 0 0 0 0.34222-0.44066 0.4837 0.46084 0 0 0-0.48369-0.46085zm-4.0411 0.01423-0.65751 7e-5v0.89624h0.67403v-0.14312h-0.50327v-0.24134h0.42892v-0.13904h-0.4287v-0.22907h0.48653v-0.1437zm1.8881 1.48e-4 -0.45627 3.6e-5c-4e-3 0-7e-3 0.0043-7e-3 0.0098v0.87554c0 0.0054 3e-3 0.0098 7e-3 0.0098h0.45623c1.4e-4 0 2.1e-4 -7e-5 2.8e-4 -7e-5h2.8e-4c0.18751 0 0.41229-0.17723 0.41229-0.44736 0-0.26983-0.22426-0.44694-0.41163-0.44736-4.2e-4 -7e-5 -5.4e-4 -3.66e-4 -1e-3 -3.66e-4zm-4.5496 3.65e-4v0.14289h0.29496v0.75368h0.16865v-0.75326l0.29609-0.0013v-0.14202h-0.75974zm0.97747 7.1e-5v0.89722h0.16968v-0.26099h0.23428l0.18102 0.26058h0.18335l-0.20423-0.29216s0.22294-0.08012 0.18121-0.33829c-0.0443-0.27405-0.34321-0.26633-0.34321-0.26633l-0.4021-3.6e-5zm4.1213 1.48e-4 0.35316 0.5769v0.3181h0.16964v-0.3169l0.35081-0.57803h-0.16895l-0.26346 0.4308-0.25916-0.43088h-0.18204zm-2.0044 7e-5 -0.13882 2.18e-4v0.89574h0.16582v-0.60906l0.49075 0.60754h0.13708v-0.89384h-0.16501v0.6008l-0.48981-0.60138zm3.6054 0.13162a0.31431 0.31618 0 0 1 0.31431 0.31617 0.31431 0.31618 0 0 1-0.31431 0.31617 0.31431 0.31618 0 0 1-0.31431-0.31617 0.31431 0.31618 0 0 1 0.31431-0.31617zm-2.4453 0.0104h0.24727c2.1e-4 0 4.2e-4 1.48e-4 5.4e-4 2.18e-4 0.1017 1.41e-4 0.29311 0.07751 0.29311 0.30526 0 0.22548-0.19177 0.3053-0.2934 0.3053h-1.4e-4c-5e-5 3e-6 -7e-5 3.6e-5 -1.4e-4 3.6e-5h-0.24726c-2e-3 0-4e-3 -3e-3 -4e-3 -0.0067v-0.59746c0-0.0037 2e-3 -0.0067 4e-3 -0.0067v-3.9e-5zm-3.1064 0.0026h0.23654c2.1e-4 0 4.2e-4 7.7e-5 5.4e-4 1.48e-4a0.17602 0.17602 0 0 1 0.17567 0.17604 0.17602 0.17602 0 0 1-0.176 0.176c-7e-5 8e-6 -2.1e-4 3.6e-5 -2.8e-4 3.6e-5h-0.23652c-2e-3 0-4e-3 -0.0017-4e-3 -0.0038v-0.34447c0-0.0021 2e-3 -0.0038 4e-3 -0.0038l-4e-5 -3.7e-5zm4.6884 0.94587c-0.0387 4.93e-4 -0.0774 0.01611-0.10485 0.04336-0.0356 0.03655-0.0491 0.09385-0.0312 0.14199 0.0126 0.03832 0.0443 0.06873 0.0823 0.08156 0.0538 0.02018 0.11585 0.0054 0.16043-0.029-4e-5 -3.9e-5 -7e-5 -7e-5 -1.5e-4 -1.41e-4h1.5e-4v-0.10532h-0.0596v0.07785c-0.0242 0.01018-0.0516 0.0132-0.0762 0.0029-0.0334-0.01261-0.0562-0.05003-0.0489-0.08549 4e-3 -0.03037 0.0249-0.0591 0.055-0.06839 0.0334-0.01228 0.0708 3e-3 0.0936 0.02841l0.0394-0.04016c-0.016-0.01713-0.0363-0.03027-0.0582-0.0386-0.0165-0.0063-0.0341-0.0092-0.0517-9e-3zm-3.3303 6e-3c-1e-3 0-2e-3 0.0011-2e-3 0.0022v0.26094h0.0619v-0.07218h0.0519l0.0503 0.07203h0.0679l-0.0584-0.08385a0.094995 0.095403 0 0 0 0.0514-0.0836 0.094995 0.095403 0 0 0-0.0949-0.09542c-1.4e-4 -1.8e-5 -2.8e-4 -1.4e-4 -4.2e-4 -1.4e-4h-0.12759zm-1.1739 0.0012-0.0537 4.22e-4v0.26142h0.0602v-0.14697l0.0715 0.11947h0.0279l0.0751-0.12365v0.15225h0.0602v-0.26266h-0.0533l-0.0941 0.15549zm3.4327 2.11e-4 -0.0621 3.7e-5v0.2604h0.0621zm-2.7585 1.4e-4 -0.1175 0.26077h0.0682l0.0233-0.05457h0.11284l0.0251 0.05544h0.0695l-0.11795-0.26164zm1.062 0v0.26252h0.0633v-0.06781l0.0322-0.03216 0.0821 0.09975 0.0755 7e-5 -0.11584-0.14421 0.10965-0.11816-0.075 7.1e-5 -0.10754 0.11401v-0.114l-0.0644-7.1e-5zm1.0817 0v0.05188h0.0824v0.2099h0.0632v-0.2094l0.0814 3.7e-5v-0.05242h-0.22708zm-0.31672 2.83e-4 -0.19652 2.11e-4v0.26091h0.20241v-0.05115h-0.13817v-0.0561h0.11991v-0.04998h-0.12165v-0.05355h0.13402v-0.05035zm1.2831 7e-5 7e-5 0.26164h0.0643v-0.15417l0.12565 0.15359h0.0499v-0.26106h-0.0624v0.14907l-0.12412-0.14893h-0.0534zm-2.5497 0.04911h0.0587a0.043683 0.043871 0 0 1 0.0437 0.04387 0.043683 0.043871 0 0 1-0.0437 0.04402h-0.0587c-4.9e-4 0-1e-3 -4.22e-4 -1e-3 -9.74e-4v-0.08591c0-5.42e-4 4.2e-4 -9.75e-4 1e-3 -9.75e-4zm-0.52863 0.01226 0.0383 0.09549h-0.0794z" fill="url(#linearGradient2)"/>
 </g>
 <rect x="-9.1278" y="-8.1767" width="309.3" height="188.33" fill="#fff" fill-opacity=".25" stroke-linecap="round" stroke-width=".26458"/>
</svg>
        
    `)

    value.insertAdjacentHTML("beforeend", `
    
        <svg version="1.1" viewBox="0 0 1100 650" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
            <defs>
                <radialGradient id="slide3color1" cx="537.09" cy="-162.16" r="190.15" gradientTransform="matrix(1.1934 1.1691 -1.217 1.2423 -358.59 -171.83)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#dc0000" offset="0"/>
                    <stop stop-color="#b40000" offset="1"/>
                </radialGradient>
                <filter id="slide3color2" x="-.28467" y="-.21811" width="1.5693" height="1.4362" color-interpolation-filters="sRGB">
                    <feGaussianBlur stdDeviation="3.3623333"/>
                </filter>
                <radialGradient id="slide3color3" cx="443.83" cy="-8.4311" r="230.85" gradientTransform="matrix(1.5685 0 0 .48399 -252.31 108.67)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#fff" stop-opacity=".4" offset="0"/>
                    <stop stop-color="#fff" stop-opacity="0" offset="1"/>
                </radialGradient>
            </defs>
            <g stroke-linecap="round">
                <g stroke-width=".26458">
                    <rect x="-19.05" y="-7.4083" width="1126.1" height="666.75" stroke="#000"/>
                    <path d="m450.31 107.16c-76.714 2e-5 -138.9 62.189-138.9 138.9 0.12653 37.569 15.466 73.485 42.52 99.554l196.22 197.23 196.08-197.37c26.963-26.058 42.245-61.911 42.373-99.408-2e-5 -76.714-62.189-138.9-138.9-138.9-37.497 0.12766-73.491 15.41-99.549 42.373-29.433-26.152-59.91-40.743-99.836-42.373z" fill="url(#slide3color1)"/>
                    <path d="m450.31 107.16c-76.714 2e-5 -138.9 62.189-138.9 138.9 0.12652 37.569 15.466 73.485 42.519 99.554l1.926 1.9358c-10.229-19.548-15.795-41.428-15.87-63.919 2e-5 -76.714 62.189-138.9 138.9-138.9 39.926 1.6297 70.404 16.222 99.836 42.373 26.058-26.963 62.052-42.245 99.549-42.373 36.712 1e-5 70.001 14.348 94.836 37.609-23.1-44.646-69.675-75.18-123.41-75.18-37.497 0.12766-73.491 15.41-99.549 42.373-29.432-26.152-59.91-40.743-99.836-42.373z" fill="url(#slide3color3)"/>
                </g>
            <path d="m578.76 186.9-28.812-37.605" fill="#fff" fill-opacity=".2" filter="url(#slide3color2)" stroke="#000" stroke-width=".26458"/>
            </g>
        </svg>

    `)

}

if (tabletwidth){
    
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

}

if (phoneandtabletwidth.matches){



    vision.insertAdjacentHTML("beforeend", `
    
        <svg version="1.1" viewBox="0 0 291.04 171.98" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
         <defs>
          <linearGradient id="linearGradient6" x1="151.58" x2="152.02" y1="129.32" y2="37.051" gradientTransform="matrix(.57378 0 0 .7467 49.328 16.051)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#b40000" offset="0"/>
           <stop stop-color="#dc0000" offset="1"/>
          </linearGradient>
          <filter id="filter6" x="-.108" y="-.108" width="1.216" height="1.216" color-interpolation-filters="sRGB">
           <feGaussianBlur stdDeviation="0.05519218"/>
          </filter>
          <linearGradient id="linearGradient9" x1="182" x2="182.25" y1="42.632" y2="135.76" gradientTransform="matrix(.7467 0 0 .7467 23.372 16.051)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#e6f0ff" offset="0"/>
           <stop stop-color="#6258ff" offset="1"/>
          </linearGradient>
          <linearGradient id="linearGradient13" x1="102.39" x2="102.67" y1="92.971" y2="134.6" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#9a9a9a" offset="0"/>
           <stop stop-color="#444" offset="1"/>
          </linearGradient>
          <linearGradient id="linearGradient15" x1="103.4" x2="103" y1="122.19" y2="63.217" gradientUnits="userSpaceOnUse">
           <stop stop-color="#fff" offset="0"/>
           <stop stop-color="#fff" stop-opacity="0" offset="1"/>
          </linearGradient>
          <filter id="filter15" x="-.012982" y="-.011156" width="1.026" height="1.0223" color-interpolation-filters="sRGB">
           <feGaussianBlur stdDeviation="0.27352086"/>
          </filter>
          <linearGradient id="linearGradient20" x1="68.847" x2="50.435" y1="91.396" y2="-13.743" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#fff000" offset="0"/>
           <stop stop-color="#fff" stop-opacity="0" offset="1"/>
          </linearGradient>
          <linearGradient id="linearGradient22" x1="95.265" x2="90.195" y1="95.799" y2="-21.081" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#64ff00" offset="0"/>
           <stop stop-color="#fff" stop-opacity="0" offset="1"/>
          </linearGradient>
          <linearGradient id="linearGradient24" x1="133.16" x2="142.23" y1="91.663" y2="-14.01" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#f00" offset="0"/>
           <stop stop-color="#fff" stop-opacity="0" offset="1"/>
          </linearGradient>
          <linearGradient id="linearGradient26" x1="80.589" x2="18.146" y1="90.329" y2="8.9395" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#00fff2" stop-opacity=".5" offset="0"/>
           <stop stop-color="#fff" stop-opacity="0" offset="1"/>
          </linearGradient>
          <linearGradient id="linearGradient28" x1="117.95" x2="176.92" y1="43.096" y2="43.096" gradientTransform="matrix(.7467 0 0 .7467 60.471 16.051)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#fff" offset="0"/>
           <stop stop-color="#fff" stop-opacity="0" offset="1"/>
          </linearGradient>
          <radialGradient id="radialGradient30" cx="204.75" cy="99.252" r="14.76" gradientTransform="matrix(.7467 0 0 1.9306 28.904 -101.46)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#fff" offset="0"/>
           <stop stop-color="#ccc" offset="1"/>
          </radialGradient>
          <radialGradient id="radialGradient3724" cx="145.52" cy="85.99" r="97.667" gradientTransform="matrix(.7467 0 0 .7467 36.861 21.781)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#3b3b3b" offset=".55405"/>
           <stop offset="1"/>
          </radialGradient>
          <radialGradient id="radialGradient6502" cx="147.2" cy="72.19" r="89.517" gradientTransform="matrix(.73117 0 0 .41652 39.146 86.707)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#0d0d0d" offset="0"/>
           <stop offset="1"/>
          </radialGradient>
          <linearGradient id="linearGradient2" x1="59.515" x2="59.515" y1="45.946" y2="73.494" gradientTransform="matrix(.070398 0 0 .070398 133.54 46.583)" gradientUnits="userSpaceOnUse">
           <stop stop-color="#c0c0c0" offset="0"/>
           <stop stop-color="#fff" offset=".15071"/>
           <stop stop-color="#c0c0c0" offset="1"/>
          </linearGradient>
         </defs>
         <rect x="-15.811" y="-13.494" width="322.66" height="198.97" stroke-linecap="round" stroke-width=".26458"/>
         <g transform="translate(0 15.346)">
          <g stroke-linecap="round">
           <path d="m145.52 13.062a72.928 72.928 0 0 0-72.928 72.928 72.928 72.928 0 0 0 72.928 72.928 72.928 72.928 0 0 0 72.928-72.928 72.928 72.928 0 0 0-72.928-72.928z" fill="url(#radialGradient3724)" stroke-width=".26458"/>
           <path d="m171.88 61.695s0.28538 13.311 0 28.467c-0.28538 15.156-1.072 28.467-1.072 28.467h6.6706c-0.3892-3.3262-0.32482-6.9927-0.3269-10.712 1e-5 -13.293 1.6037-20.5 4.7129-20.5 3.1092-1.03e-4 4.7129 7.2065 4.7129 20.5-1e-3 3.7192 0.0623 7.3857-0.32689 10.712h6.5377s-0.81882-15.019-1.072-28.467c-0.25322-13.448 0-28.467 0-28.467z" fill="url(#radialGradient30)" stroke="#000" stroke-width=".079375"/>
           <g stroke-width=".26458">
            <rect x="140.95" y="39.314" width="1.345" height="4.4334"/>
            <path d="m142.73 41.356-14.545 11.756v62.566h14.545zm-12.156 29.867h9.7438v2.818h-9.7438z" fill="url(#linearGradient6)"/>
            <rect x="141.52" y="35.001" width=".17612" height="4.6143"/>
           </g>
           <circle transform="matrix(.7467 0 0 .7467 36.861 21.781)" cx="140.31" cy="17.327" r=".61325" fill="#f00" filter="url(#filter6)" stroke-width=".35434" style="mix-blend-mode:normal"/>
           <rect x="100.76" y="56.215" width="21.557" height="60.153" ry="1.2038" stroke="#fff" stroke-width=".079"/>
          </g>
          <g fill="#fff">
           <rect x="103.13" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="57.837" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="59.111" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="60.384" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="61.657" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="62.93" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="64.203" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="65.476" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="66.75" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="68.023" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="69.296" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="70.569" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="71.842" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="73.115" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="74.389" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="75.662" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="76.935" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="78.208" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="79.481" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="80.754" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="82.028" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="83.301" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="84.574" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="85.847" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="87.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="88.393" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="89.667" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="90.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="92.213" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="93.486" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="94.759" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="96.032" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="97.305" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="98.579" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="99.852" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="101.12" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="102.4" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="103.67" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="104.94" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="106.22" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="107.49" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="108.76" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="110.04" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="111.72" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="108.86" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="105.99" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="103.13" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="111.31" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="117.45" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
           <rect x="114.58" y="112.58" width="2.3266" height=".84267" ry=".085122"/>
          </g>
          <path transform="matrix(.7467 0 0 .36256 60.471 49.907)" d="m76.986 64.218h50.568l-2.6458 58.84h-45.276z" fill="url(#linearGradient15)" fill-opacity=".1804" filter="url(#filter15)" stroke-linecap="round" stroke-width=".15183" style="mix-blend-mode:normal"/>
          <path d="m115.2 85.034s9.7324 1.5805 21.772 1.5805c12.039 0 21.772-1.5805 21.772-1.5805 1.364 0 2.5026 1.0987 2.4622 2.4622 0 0-0.65854 8.8787-0.79025 13.318-0.13171 4.4394 0 13.318 0 13.318-0.0405 1.3634-0.30788 2.4622-1.6719 2.4622h-43.544c-1.364 0-1.6315-1.0987-1.6719-2.4622 0 0 0.13171-8.8787 0-13.318-0.13171-4.4394-0.79026-13.318-0.79026-13.318-0.0405-1.3634 1.0981-2.4622 2.4622-2.4622z" fill="url(#linearGradient13)" stroke="#000" stroke-linecap="round" stroke-width=".079375"/>
          <g fill-opacity=".1804">
           <path d="m115.21 85.034c-1.364 0-2.5027 1.0988-2.4622 2.4622 0 0 0.1289 1.8589 0.23307 3.3651a85.78 64.858 0 0 0 24.109 2.6995 85.78 64.858 0 0 0 23.884-2.5718c0.11037-1.6019 0.24194-3.4929 0.24194-3.4929 0.0405-1.3634-1.0982-2.4622-2.4622-2.4622 0 0-9.7323 1.5805-21.772 1.5805-12.039 0-21.772-1.5805-21.772-1.5805z" fill="#fff"/>
           <path d="m99.071 29.896a72.928 72.928 0 0 0-4.1056 3.7769l20.102 51.52z" fill="url(#linearGradient20)"/>
           <path d="m162.06 14.982-4.1519 70.41 11.522-68.285a72.928 72.928 0 0 0-7.37-2.1246z" fill="url(#linearGradient24)"/>
           <path d="m134.89 13.86a72.928 72.928 0 0 0-6.084 1.3231l6.5871 71.803z" fill="url(#linearGradient22)"/>
           <path d="m181.19 22.403-32.646 63.785 37.388-60.904a72.928 72.928 0 0 0-4.7423-2.8813z" fill="url(#linearGradient28)"/>
          </g>
          <path d="m89.067 40.02a72.928 72.928 0 0 0-2.931 3.9154l36.503 42.449z" fill="url(#linearGradient26)"/>
          <path d="m151.49 47.893s0.51056 14.012 0.0904 35.06c-0.42012 21.048-2.6754 35.06-2.6754 35.06h20.712s-2.2592-14.207-2.6754-35.06c-0.41622-20.853 0.0904-35.06 0.0904-35.06zm2.2764 1.7034h11.128l-0.21847 6.1505h-10.713z" fill="url(#linearGradient9)" stroke-linecap="round" stroke-width=".26458"/>
          <g stroke-linecap="round">
           <g stroke-width=".26458">
            <path d="m118.79 102.11v13.572h18.244v-13.572z" fill="#8d8d8d"/>
            <path d="m116.36 99.955h22.991l-0.83194 2.744h-21.327z" fill="#a00"/>
            <rect x="120.76" y="104.57" width="14.474" height="6.5027" ry=".53768" fill="#befbf4"/>
           </g>
           <rect x="131.57" y="106.24" width="1.6131" height="1.0383" ry=".19468" fill="#fff" stroke="#000" stroke-width=".079375"/>
           <text transform="scale(.88005 1.1363)" x="150.42076" y="94.105629" fill="#ff0000" font-family="'SWGamekeys MT'" font-size=".36417px" letter-spacing=".034141px" stroke-width=".26458" text-align="center" text-anchor="middle" style="font-variant-caps:normal;font-variant-east-asian:normal;font-variant-ligatures:normal;font-variant-numeric:normal" xml:space="preserve"><tspan x="150.43784" y="94.105629" fill="#ff0000" font-family="'SWGamekeys MT'" font-size=".36417px" stroke-width=".26458" style="font-variant-caps:normal;font-variant-east-asian:normal;font-variant-ligatures:normal;font-variant-numeric:normal">OPEN</tspan></text>
          </g>
          <path d="m78.679 114.93a72.928 72.928 0 0 0 66.842 43.986 72.928 72.928 0 0 0 66.842-43.986z" fill="url(#radialGradient6502)" stroke-linecap="round" stroke-width=".26458"/>
          <path d="m136.59 49.803c-0.0252 0-0.0253 0.02241-0.0253 0.02241v0.05842h-0.13485s-0.0239-8.66e-4 -0.0239 0.02434c0 0.02533 0.0239 0.02434 0.0239 0.02434h0.13504v0.24036s-1e-5 0.01237-4e-3 0.01568c-8e-3 0.0064-0.0314 3.66e-4 -0.0314 3.66e-4l-0.0528-0.01411s-0.0193-0.0049-0.0286 0.01055c-0.0144 0.02412 5e-3 0.03412 5e-3 0.03412s0.0293 0.0146 0.0663 0.01935c0.0402 0.0051 0.0541 9.75e-4 0.0541 9.75e-4s0.0212-2e-3 0.0346-0.02121c0.0101-0.01435 9e-3 -0.03216 9e-3 -0.03216l2.8e-4 -0.25342h0.031s0.0182 0.0015 0.0182-0.02452c0-0.02575-0.0182-0.02456-0.0182-0.02456h-0.0331v-0.05853s2.1e-4 -0.02241-0.0253-0.02241zm0.7151 0.0014c-0.0234 0-0.0239 0.01673-0.0239 0.01673v0.10568h-0.0589c7e-3 -0.0069 0.0106-0.01695 4e-3 -0.02696 0 0-0.01-0.01675-0.0236-0.03547-0.0133-0.01829-0.0262-0.03285-0.0262-0.03285-0.0163-0.01862-0.0521 0.01156-0.0385 0.02754 0 0 0.0116 0.01333 0.0252 0.03281 0.0114 0.01638 0.0209 0.03275 0.0221 0.03492h-0.0161s-0.0259-0.0018-0.0373 0.0077c-0.0153 0.01284-0.0146 0.03652-0.0146 0.03652v0.25735s-1.4e-4 0.01819 0.0253 0.01819c0.0247 0 0.0253-0.01819 0.0253-0.01819v-0.25567h0.27346v0.18888c-4.9e-4 0.03324 5.4e-4 0.03435-0.0219 0.02998l-0.0594-0.01317s-0.0213-0.0039-0.0268 0.01168c-8e-3 0.02328 0.016 0.0306 0.016 0.0306l0.0875 0.01783c0.0307 0.0048 0.0543-0.01672 0.0543-0.05421v-0.21245s2e-3 -0.0219-0.0134-0.03623c-0.0111-0.01025-0.0343-0.0095-0.0343-0.0095h-0.0243c4e-3 -0.0054 0.0135-0.01609 0.0229-0.02896 0.0136-0.01872 0.0236-0.03547 0.0236-0.03547 0.0148-0.02468-0.0281-0.04937-0.0403-0.02779 0 0-0.0104 0.01818-0.0226 0.03572-0.0136 0.01948-0.0252 0.03285-0.0252 0.03285-6e-3 0.0069-3e-3 0.01652 4e-3 0.02365h-0.0537v-0.10502s-2.1e-4 -0.01673-0.0239-0.01673zm0.83865 0.0019c-0.014-4.92e-4 -0.0214 0.01226-0.0214 0.01226-0.0132 0.02891-0.0265 0.05715-0.0405 0.0848l-0.12416-7e-5c-0.027 0-0.0271 0.04875 0 0.04875h0.0981c-0.0124 0.022-0.0257 0.04359-0.0403 0.06468 0 0-0.0165 0.02299-0.0144 0.03932 3e-3 0.02194 0.0218 0.0319 0.0218 0.0319s0.0537 0.02315 0.10703 0.04882c-0.0754 0.05316-0.16859 0.06374-0.16859 0.06374-0.0226 0.0046-0.019 0.04848 0.0116 0.04467 0 0 0.11004-0.0086 0.2027-0.08556 0.0687 0.03588 0.14501 0.08294 0.14501 0.08294s0.0229 0.01215 0.0352-0.0092c0.0135-0.02345-5e-3 -0.03333-5e-3 -0.03333s-0.0408-0.02558-0.13853-0.07621c0.0655-0.0748 0.0844-0.16336 0.0861-0.17178h0.058c0.0305 0 0.0306-0.0485 0-0.0485l-0.22027-1.48e-4c0.0154-0.03203 0.0305-0.0653 0.0305-0.0653s9e-3 -0.01876-0.0123-0.02899c-4e-3 -0.0018-7e-3 -0.0027-0.0107-0.0028zm-1.8692 0.0203c-0.0187 0-0.0338 0.01505-0.0338 0.03376v0.32363c0 0.0187 0.0151 0.03376 0.0338 0.03376h0.0955c0.0187 0 0.0338-0.01506 0.0338-0.03376v-0.32363c0-0.0187-0.0151-0.03376-0.0338-0.03376zm2.56 0.01528c-0.0291 0-0.0307 0.04831 0 0.04831h0.14958v0.11001h-0.13343c-0.0313 0-0.0323 0.05064 0 0.05064h0.1335v0.1298h-0.16203c-0.0327 0-0.0323 0.05013 0 0.05013h0.3825c0.0286 0 0.0285-0.04977 0-0.04977h-0.16706v-0.13075h0.13875c0.0307 0 0.0308-0.04962 0-0.04962h-0.13853v-0.10976h0.15658c0.0231 0 0.0243-0.04878 0-0.04878l-0.35986-2.19e-4zm-2.545 0.02896h0.0609c2e-3 0 4e-3 0.0019 4e-3 0.0043v0.11503c0 0.0024-2e-3 0.0043-4e-3 0.0043h-0.0609c-2e-3 0-4e-3 -0.0019-4e-3 -0.0043v-0.11503c0-0.0024 2e-3 -0.0043 4e-3 -0.0043zm0.17047 0.07636c-4e-3 2.12e-4 -9e-3 0.0016-0.013 0.0037-9e-3 0.0033-0.014 0.01279-0.0128 0.02201 4.9e-4 0.0083 6e-3 0.01504 9e-3 0.02259 0.0203 0.04215 0.039 0.08511 0.0553 0.129 4e-3 0.0098 0.0169 0.01394 0.0268 0.01 9e-3 -0.0027 0.0188-0.01068 0.0179-0.02136-2e-3 -0.01-5e-3 -0.01942-8e-3 -0.02914-9e-3 -0.0274-0.0201-0.05483-0.0327-0.08014-9e-3 -0.01684-0.0166-0.03407-0.0275-0.04991-4e-3 -0.0053-9e-3 -0.0071-0.0151-0.0068zm1.6518 0.0048h0.13482c-1e-3 0.0085-0.0117 0.08259-0.0766 0.15014-0.0679-0.03438-0.11318-0.05551-0.11318-0.05551s0.0351-0.05814 0.055-0.09462zm-0.88061 0.04537c-0.0207 0-0.0373 0.01664-0.0373 0.03733v0.08793c0 0.02068 0.0166 0.03733 0.0373 0.03733h0.14828c0.0207 0 0.0374-0.01664 0.0374-0.03733v-0.08793c0-0.02068-0.0167-0.03733-0.0374-0.03733zm-0.94009 0.04224h0.0602c3e-3 0 5e-3 0.0021 5e-3 0.0047v0.12558c0 0.0026-2e-3 0.0047-5e-3 0.0047h-0.0602c-3e-3 0-5e-3 -0.0021-5e-3 -0.0047v-0.12562c0-0.0026 2e-3 -0.0047 5e-3 -0.0047zm0.95988 0.0038h0.10986c4e-3 0 8e-3 0.0037 8e-3 0.0082v0.05232c0 0.0045-4e-3 0.0082-8e-3 0.0082h-0.10986c-4e-3 0-8e-3 -0.0036-8e-3 -0.0082v-0.05232c0-0.0045 4e-3 -0.0082 8e-3 -0.0082zm3.5707 0.31952a0.4837 0.46084 0 0 0-0.4837 0.46085 0.4837 0.46084 0 0 0 0.44208 0.45802c0.0911 0.10424 0.20813 0.197 0.35324 0.18651 0.0822-4e-3 0.16612-0.04095 0.21413-0.10964-0.0262-0.0316-0.0524-0.0632-0.0786-0.09481-0.0341 0.04755-0.0915 0.07614-0.15309 0.07621-0.0613-7e-5 -0.11847-0.02844-0.15261-0.07564a0.4837 0.46084 0 0 0 0.34222-0.44066 0.4837 0.46084 0 0 0-0.48369-0.46085zm-4.0411 0.01423-0.65751 7e-5v0.89624h0.67403v-0.14312h-0.50327v-0.24134h0.42892v-0.13904h-0.4287v-0.22907h0.48653v-0.1437zm1.8881 1.48e-4 -0.45627 3.6e-5c-4e-3 0-7e-3 0.0043-7e-3 0.0098v0.87554c0 0.0054 3e-3 0.0098 7e-3 0.0098h0.45623c1.4e-4 0 2.1e-4 -7e-5 2.8e-4 -7e-5h2.8e-4c0.18751 0 0.41229-0.17723 0.41229-0.44736 0-0.26983-0.22426-0.44694-0.41163-0.44736-4.2e-4 -7e-5 -5.4e-4 -3.66e-4 -1e-3 -3.66e-4zm-4.5496 3.65e-4v0.14289h0.29496v0.75368h0.16865v-0.75326l0.29609-0.0013v-0.14202h-0.75974zm0.97747 7.1e-5v0.89722h0.16968v-0.26099h0.23428l0.18102 0.26058h0.18335l-0.20423-0.29216s0.22294-0.08012 0.18121-0.33829c-0.0443-0.27405-0.34321-0.26633-0.34321-0.26633l-0.4021-3.6e-5zm4.1213 1.48e-4 0.35316 0.5769v0.3181h0.16964v-0.3169l0.35081-0.57803h-0.16895l-0.26346 0.4308-0.25916-0.43088h-0.18204zm-2.0044 7e-5 -0.13882 2.18e-4v0.89574h0.16582v-0.60906l0.49075 0.60754h0.13708v-0.89384h-0.16501v0.6008l-0.48981-0.60138zm3.6054 0.13162a0.31431 0.31618 0 0 1 0.31431 0.31617 0.31431 0.31618 0 0 1-0.31431 0.31617 0.31431 0.31618 0 0 1-0.31431-0.31617 0.31431 0.31618 0 0 1 0.31431-0.31617zm-2.4453 0.0104h0.24727c2.1e-4 0 4.2e-4 1.48e-4 5.4e-4 2.18e-4 0.1017 1.41e-4 0.29311 0.07751 0.29311 0.30526 0 0.22548-0.19177 0.3053-0.2934 0.3053h-1.4e-4c-5e-5 3e-6 -7e-5 3.6e-5 -1.4e-4 3.6e-5h-0.24726c-2e-3 0-4e-3 -3e-3 -4e-3 -0.0067v-0.59746c0-0.0037 2e-3 -0.0067 4e-3 -0.0067v-3.9e-5zm-3.1064 0.0026h0.23654c2.1e-4 0 4.2e-4 7.7e-5 5.4e-4 1.48e-4a0.17602 0.17602 0 0 1 0.17567 0.17604 0.17602 0.17602 0 0 1-0.176 0.176c-7e-5 8e-6 -2.1e-4 3.6e-5 -2.8e-4 3.6e-5h-0.23652c-2e-3 0-4e-3 -0.0017-4e-3 -0.0038v-0.34447c0-0.0021 2e-3 -0.0038 4e-3 -0.0038l-4e-5 -3.7e-5zm4.6884 0.94587c-0.0387 4.93e-4 -0.0774 0.01611-0.10485 0.04336-0.0356 0.03655-0.0491 0.09385-0.0312 0.14199 0.0126 0.03832 0.0443 0.06873 0.0823 0.08156 0.0538 0.02018 0.11585 0.0054 0.16043-0.029-4e-5 -3.9e-5 -7e-5 -7e-5 -1.5e-4 -1.41e-4h1.5e-4v-0.10532h-0.0596v0.07785c-0.0242 0.01018-0.0516 0.0132-0.0762 0.0029-0.0334-0.01261-0.0562-0.05003-0.0489-0.08549 4e-3 -0.03037 0.0249-0.0591 0.055-0.06839 0.0334-0.01228 0.0708 3e-3 0.0936 0.02841l0.0394-0.04016c-0.016-0.01713-0.0363-0.03027-0.0582-0.0386-0.0165-0.0063-0.0341-0.0092-0.0517-9e-3zm-3.3303 6e-3c-1e-3 0-2e-3 0.0011-2e-3 0.0022v0.26094h0.0619v-0.07218h0.0519l0.0503 0.07203h0.0679l-0.0584-0.08385a0.094995 0.095403 0 0 0 0.0514-0.0836 0.094995 0.095403 0 0 0-0.0949-0.09542c-1.4e-4 -1.8e-5 -2.8e-4 -1.4e-4 -4.2e-4 -1.4e-4h-0.12759zm-1.1739 0.0012-0.0537 4.22e-4v0.26142h0.0602v-0.14697l0.0715 0.11947h0.0279l0.0751-0.12365v0.15225h0.0602v-0.26266h-0.0533l-0.0941 0.15549zm3.4327 2.11e-4 -0.0621 3.7e-5v0.2604h0.0621zm-2.7585 1.4e-4 -0.1175 0.26077h0.0682l0.0233-0.05457h0.11284l0.0251 0.05544h0.0695l-0.11795-0.26164zm1.062 0v0.26252h0.0633v-0.06781l0.0322-0.03216 0.0821 0.09975 0.0755 7e-5 -0.11584-0.14421 0.10965-0.11816-0.075 7.1e-5 -0.10754 0.11401v-0.114l-0.0644-7.1e-5zm1.0817 0v0.05188h0.0824v0.2099h0.0632v-0.2094l0.0814 3.7e-5v-0.05242h-0.22708zm-0.31672 2.83e-4 -0.19652 2.11e-4v0.26091h0.20241v-0.05115h-0.13817v-0.0561h0.11991v-0.04998h-0.12165v-0.05355h0.13402v-0.05035zm1.2831 7e-5 7e-5 0.26164h0.0643v-0.15417l0.12565 0.15359h0.0499v-0.26106h-0.0624v0.14907l-0.12412-0.14893h-0.0534zm-2.5497 0.04911h0.0587a0.043683 0.043871 0 0 1 0.0437 0.04387 0.043683 0.043871 0 0 1-0.0437 0.04402h-0.0587c-4.9e-4 0-1e-3 -4.22e-4 -1e-3 -9.74e-4v-0.08591c0-5.42e-4 4.2e-4 -9.75e-4 1e-3 -9.75e-4zm-0.52863 0.01226 0.0383 0.09549h-0.0794z" fill="url(#linearGradient2)"/>
         </g>
         <rect x="-9.1278" y="-8.1767" width="309.3" height="188.33" fill="#fff" fill-opacity=".25" stroke-linecap="round" stroke-width=".26458"/>
        </svg>
        
    `)

    value.insertAdjacentHTML("beforeend", `
    
        <svg version="1.1" viewBox="0 0 1100 650" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
            <defs>
                <radialGradient id="slide3color1" cx="537.09" cy="-162.16" r="190.15" gradientTransform="matrix(1.1934 1.1691 -1.217 1.2423 -358.59 -171.83)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#dc0000" offset="0"/>
                    <stop stop-color="#b40000" offset="1"/>
                </radialGradient>
                <filter id="slide3color2" x="-.28467" y="-.21811" width="1.5693" height="1.4362" color-interpolation-filters="sRGB">
                    <feGaussianBlur stdDeviation="3.3623333"/>
                </filter>
                <radialGradient id="slide3color3" cx="443.83" cy="-8.4311" r="230.85" gradientTransform="matrix(1.5685 0 0 .48399 -252.31 108.67)" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#fff" stop-opacity=".4" offset="0"/>
                    <stop stop-color="#fff" stop-opacity="0" offset="1"/>
                </radialGradient>
            </defs>
            <g stroke-linecap="round">
                <g stroke-width=".26458">
                    <rect x="-19.05" y="-7.4083" width="1126.1" height="666.75" stroke="#000"/>
                    <path d="m450.31 107.16c-76.714 2e-5 -138.9 62.189-138.9 138.9 0.12653 37.569 15.466 73.485 42.52 99.554l196.22 197.23 196.08-197.37c26.963-26.058 42.245-61.911 42.373-99.408-2e-5 -76.714-62.189-138.9-138.9-138.9-37.497 0.12766-73.491 15.41-99.549 42.373-29.433-26.152-59.91-40.743-99.836-42.373z" fill="url(#slide3color1)"/>
                    <path d="m450.31 107.16c-76.714 2e-5 -138.9 62.189-138.9 138.9 0.12652 37.569 15.466 73.485 42.519 99.554l1.926 1.9358c-10.229-19.548-15.795-41.428-15.87-63.919 2e-5 -76.714 62.189-138.9 138.9-138.9 39.926 1.6297 70.404 16.222 99.836 42.373 26.058-26.963 62.052-42.245 99.549-42.373 36.712 1e-5 70.001 14.348 94.836 37.609-23.1-44.646-69.675-75.18-123.41-75.18-37.497 0.12766-73.491 15.41-99.549 42.373-29.432-26.152-59.91-40.743-99.836-42.373z" fill="url(#slide3color3)"/>
                </g>
            <path d="m578.76 186.9-28.812-37.605" fill="#fff" fill-opacity=".2" filter="url(#slide3color2)" stroke="#000" stroke-width=".26458"/>
            </g>
        </svg>

    `)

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
    scale: 1.25,
    yoyo: true,
    ease: "linear",
    repeat: -1

})

if(languageDetect == 0){

    for(let i = 0; i < valuep.length; i++){

        if (i == 0){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "INTEGRITY",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }else if (i == 1){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "LOYALTY",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }else if (i == 2){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "RESPECT",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }else if (i == 3){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "INITIATIVE",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }else if (i == 4){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "TRUST",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }
    
    }    

}else if(languageDetect == 1){

    for(let i = 0; i < valuep.length; i++){

        if (i == 0){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "诚信",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }else if (i == 1){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "忠诚",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }else if (i == 2){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "尊重",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }else if (i == 3){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "主动性",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }else if (i == 4){
    
            gsap.to(valuep[i], {
    
                duration: 1,
                scrambleText: {
            
                    text: "诚信",
                    chars: "❤🔅✳✔",
                    revealDelay: 0.2,
                    speed: 0.3,
            
                },
    
                scrollTrigger: {
    
                    trigger: value,
                    start: "center center+=100",
                    end: "center top",
                    scrub: false,
                    toggleActions: "play none none reverse"
    
                }
            
            })
    
        }
    
    }    

}
