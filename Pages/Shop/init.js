/* Standard match media */

const phonewidth = window.matchMedia('(max-width: 600px)')
const tabletwidth = window.matchMedia('(min-width: 600px) and (max-width: 1100px)')
const phoneandtabletwidth = window.matchMedia('(max-width: 1100px)')
const laptopwidth = window.matchMedia('(min-width: 1100px)')

// loading

const loading = document.querySelector('.loading')
const loadingSpan = document.querySelector('.loading > span')
const loadingPath = document.querySelector('.loading > svg > path')

// translation

let languageDetect = localStorage.getItem("languageDetect")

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

/* products */

const product_container = document.querySelector('.product_container')
const searchbar = document.querySelector('.search > div > input')
const moreBtn = document.querySelectorAll('.product_container > div > div > :nth-child(4)')
const closeBtn = document.querySelectorAll('.product_container > div > div > :nth-child(6)')

// TEXT

const navbarTEXT = document.querySelectorAll('.navbar > a')
const dropdownTEXT = document.querySelectorAll('.dropdown > a')
const search = document.querySelector('.search > div > input')



