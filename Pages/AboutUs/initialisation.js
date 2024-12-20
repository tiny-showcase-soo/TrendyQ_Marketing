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
const visionp = document.querySelector('.vision > div > p')
const value = document.querySelector('.value')
const valueheight = parseFloat(getComputedStyle(value).height)
const valuep = document.querySelectorAll('.value > p')
const info = document.querySelector('.info')
const infoheight = parseFloat(getComputedStyle(info).height)

let titleH1TEXT = document.querySelector('.title > h1')