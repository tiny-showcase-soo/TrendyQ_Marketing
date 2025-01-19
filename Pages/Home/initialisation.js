gsap.registerPlugin(ScrollTrigger , ScrollSmoother, MotionPathPlugin)

const html = document.querySelector('html')

// for screen size

const phonewidth = window.matchMedia('(max-width: 600px)')
const tabletwidth = window.matchMedia('(min-width: 600px) and (max-width: 1100px)')
const phoneandtabletwidth = window.matchMedia('(max-width: 1100px)')
const laptopwidth = window.matchMedia('(min-width: 1100px)')

// loading

const loading = document.querySelector('.loading')
const loadingSpan = document.querySelector('.loading > span')
const loadingPath = document.querySelector('.loading > svg > path')

// translation

let languageDetect = localStorage.getItem('languageDetect')
const translation = document.querySelector('.translation')
const translationBtnTop = parseFloat(getComputedStyle(translation).top)

// for dropdown

const body = document.querySelector('body')
const dropdownclipP = document.querySelector('#dropdownclipP > circle')
const dropdown = document.querySelector('.dropdown')
const dropdownWidth = parseFloat(getComputedStyle(dropdown).width)
const dropdownHeight = parseFloat(getComputedStyle(dropdown).height)
const opendropdown = document.querySelector('.navbar > :nth-child(2) > :nth-child(6)')
const closedropdown = document.querySelector('.dropdown > :nth-child(1)')

// NavbBar

const topbar = document.querySelector('.navbar > :nth-child(1)')
const topbarheight = parseFloat(getComputedStyle(topbar).height)
const navbarnotop = document.querySelector('.navbar > :nth-child(2)')
const navbar = document.querySelector(".navbar")

// Slideshow

const arrowleft = document.querySelector('.slideshow > div > :nth-child(1) > :nth-child(1)')
const arrowright = document.querySelector('.slideshow > div > :nth-child(1) > :nth-child(2)')
const slideshow = document.querySelector('.slideshow > div > :nth-child(2)')

// Discover

const discoverbtn = document.querySelectorAll(':is(.discover > div) > div > div:nth-child(2) > a')

// Top Pick Phone

const toppickphonespan = document.querySelector('.toppickphone > :nth-child(3)')

//for Translate

const TopBarTEXT = document.querySelectorAll('.navbar > :nth-child(1) > a')
const NavBarTEXT = document.querySelectorAll('.navbar > :nth-child(2) > a')
const DropDownTEXT = document.querySelectorAll('.dropdown > a')
const MissionH1TEXT = document.querySelector('.mission > div > div > h1')
const TopicH2TEXT = document.querySelector('.topic > h2')
const TopicPTEXT = document.querySelectorAll('.topic > p')
const DiscoverTEXT = document.querySelectorAll('.discover > div > div > :nth-child(2) > a')
const TopPickTitleTEXT = document.querySelector('.toppick > div > :nth-child(1) > p')
const TopPickProductNameTEXT = document.querySelectorAll('.toppick > div > :nth-child(2) > div > :nth-child(2) > p')
const TopPickBtnTEXT = document.querySelector('.toppick > div > :nth-child(3) > a')
const TopPickPhoneTitleTEXT = document.querySelector('.toppicktitlephone > p')
const TopPickPhoneBtnTEXT = document.querySelector('.shopnowphone > a')
const MemberTEXT = document.querySelectorAll('.member > div > :is(p, a)')
const ExclusiveTitleTEXT = document.querySelector('.exclusive > div > p')
const ExclusiveDefineTEXT = document.querySelectorAll('.exclusive > div > div > div > p')
const SummaryQRTEXT = document.querySelectorAll('.summary > div > :nth-child(1) > p')
const SummaryTitlesTEXT = document.querySelectorAll('.summary > div > :nth-child(2) > div > p')
const SummaryLinksTEXT = document.querySelectorAll('.summary > div > :nth-child(2) > div > a')
const FooterTEXT = document.querySelectorAll('.footer > div > div > p')
const CopyRightTEXT = document.querySelectorAll('.copyright > div > p')


