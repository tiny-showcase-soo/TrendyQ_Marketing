let products = [{

    image: "../../Images/product12.jpg",
    alt: "B Queen",
    name: "B Queen",
    price: 319,
    description: "B Queen is a comprehensive supplement for women's health, designed to support the endocrine system and address a variety of female physiological concerns. It is an oral healthcare product that helps regulate menstrual pain, manage leucorrhea, nourish the ovaries, balance hormones, enhance fertility, relieve menopausal symptoms, and promote blood circulation. Made from natural ingredients like Kacip Fatimah extract, Manjakani extract, Pueraria Mirifica extract, Wild Yam, Soy Lecithin, and Cranberry powder, B Queen provides multiple health benefits, including stress relief, enhancing feminine curves, improving complexion, and replenishing Qi and Blood. With over 20 health benefits, it is a valuable product for women's well-being."

},
{

    image: "../../Images/product11.jpg",
    alt: "Red Plus",
    name: "Red Plus",
    price: 319,
    description: "Red Plus is a nutritious health drink traditionally used to support bio-function regulation. It is made from natural ingredients, including Maca extract, Saw Palmetto extract, Tongkat Ali, Pumpkin Seed extract, Lemon juice powder, and Green Apple juice powder. It helps improve blood circulation, enhance the immune system, support physical health, strengthen muscles, and rejuvenate skin elasticity. Red Plus helps maintain strength in healthy individuals and aids those who are weaker in regaining strength and improving overall body condition."

}]

products.sort((a, z) => a.name.localeCompare(z.name))

/* front card */

let products_lower = [...new Set(products.map(item => ({
    image: item.image,
    alt: item.alt,
    name: item.name,
    price: item.price,
    description: item.description
})))]

let search_array = []

searchbar.addEventListener('keyup', function(input){

    let keyin = input.target.value.toLowerCase()

    search_array = products_lower.filter(product => product.name.toLowerCase().includes(keyin))

    if(keyin == ''){

        product_container.innerHTML = ``

        for(let i = 0; i < products.length; i++){

            let productFor3D = document.createElement('div')
            let productCard = document.createElement('div')
            let productImage = document.createElement('img')
            let productName = document.createElement('p')
            let productPrice = document.createElement('p')
            let productMore = document.createElement('p')
            let productDescription = document.createElement('p')
            let productClose = document.createElement('p')
        
            productImage.src = `${products[i].image}`
            productImage.alt = `${products[i].alt}`
            productName.textContent = `${products[i].name}`
            productPrice.textContent = `RM ${products[i].price}`
            productMore.textContent = "More"
            productDescription.textContent = `${products[i].description}`
            productClose.textContent = "Close"
        
            product_container.appendChild(productFor3D)
            productFor3D.appendChild(productCard)
            productCard.appendChild(productImage)
            productCard.appendChild(productName)
            productCard.appendChild(productPrice)
            productCard.appendChild(productMore)
            productCard.appendChild(productDescription)
            productCard.appendChild(productClose)
        
            productCard.insertAdjacentHTML("beforeend", `
                <svg width="120mm" height="180mm" version="1.1" viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                    <defs>
                        <linearGradient id="productBackgroundColor" x1="95.586" x2="143.76" y1="212.41" y2="90.276" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#b40000" offset="0"/>
                            <stop stop-color="#dc0000" offset="1"/>
                        </linearGradient>
                    </defs>
                    <g stroke-linecap="round">
                        <g transform="matrix(1.0479 0 0 1.0197 -62.181 -70.71)" stroke="#000" stroke-width=".76784">
                            <rect x="61.069" y="70.931" width="110.76" height="172.97" ry="8.7241" fill="url(#productBackgroundColor)"/>
                            <path d="m69.793 70.931c-4.8332 0-8.724 3.8908-8.724 8.724v24.024a23.138 24.086 0 0 0 7.5861 1.3901 23.138 24.086 0 0 0 23.138-24.086 23.138 24.086 0 0 0-2.1162-10.052z"/>
                            <path d="m166.63 192.94c-2.7982 0.0643-5.4647 1.2231-8.075 3.5466-6.9607 6.1959-1.6218 17.86-9.4826 25.414s-21.897-0.13988-28.069 5.6896c-4.1874 3.9552-4.7832 9.9525-1.3007 16.311h43.404c4.8332 0 8.7245-3.8914 8.7245-8.7245v-41.162c-1.7911-0.73509-3.5216-1.1124-5.2012-1.0738z"/>
                        </g>
                    </g>
                </svg>      
            `)
        
        
            productMore.addEventListener('click', function() {
                gsap.to(productCard, {
                    rotateY: 90,
                    ease: "none",
                    duration: 0.25,
                    onComplete: function() {
                        productImage.style.display = "none"
                        productName.style.display = "none"
                        productPrice.style.display = "none"
                        productMore.style.display = "none"
                        productDescription.style.display = "flex"
                        productClose.style.display = "flex"
                        gsap.to(productCard, {
                            rotateY: 180,
                            ease: "none",
                            duration: 0.25
                        })
                    }
                })
            })
        
            productClose.addEventListener('click', function(){
                gsap.to(productCard, {
                    rotateY: 270,
                    ease: "none",
                    duration: 0.25,
                    onComplete: function(){
                        productImage.style.display = "flex"
                        productName.style.display = "flex"
                        productPrice.style.display = "flex"
                        productMore.style.display = "flex"
                        productDescription.style.display = "none"
                        productClose.style.display = "none"
                        gsap.to(productCard, {
                            rotateY: 360,
                            ease: "none",
                            duration: 0.25,
                            onComplete: function(){
                                gsap.set(productCard, {
                                    rotateY: 0
                                })
                            }
                        })
                    }
                })
            })
        }

    }else{

        product_container.innerHTML = ``

        for(let i = 0; i < search_array.length; i++){

            let productFor3D = document.createElement('div')
            let productCard = document.createElement('div')
            let productImage = document.createElement('img')
            let productName = document.createElement('p')
            let productPrice = document.createElement('p')
            let productMore = document.createElement('p')
            let productDescription = document.createElement('p')
            let productClose = document.createElement('p')
        
            productImage.src = `${search_array[i].image}`
            productImage.alt = `${search_array[i].alt}`
            productName.textContent = `${search_array[i].name}`
            productPrice.textContent = `RM ${search_array[i].price}`
            productMore.textContent = "More"
            productDescription.textContent = `${search_array[i].description}`
            productClose.textContent = "Close"
        
            product_container.appendChild(productFor3D)
            productFor3D.appendChild(productCard)
            productCard.appendChild(productImage)
            productCard.appendChild(productName)
            productCard.appendChild(productPrice)
            productCard.appendChild(productMore)
            productCard.appendChild(productDescription)
            productCard.appendChild(productClose)
        
            productCard.insertAdjacentHTML("beforeend", `
                <svg width="120mm" height="180mm" version="1.1" viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                    <defs>
                        <linearGradient id="productBackgroundColor" x1="95.586" x2="143.76" y1="212.41" y2="90.276" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#b40000" offset="0"/>
                            <stop stop-color="#dc0000" offset="1"/>
                        </linearGradient>
                    </defs>
                    <g stroke-linecap="round">
                        <g transform="matrix(1.0479 0 0 1.0197 -62.181 -70.71)" stroke="#000" stroke-width=".76784">
                            <rect x="61.069" y="70.931" width="110.76" height="172.97" ry="8.7241" fill="url(#productBackgroundColor)"/>
                            <path d="m69.793 70.931c-4.8332 0-8.724 3.8908-8.724 8.724v24.024a23.138 24.086 0 0 0 7.5861 1.3901 23.138 24.086 0 0 0 23.138-24.086 23.138 24.086 0 0 0-2.1162-10.052z"/>
                            <path d="m166.63 192.94c-2.7982 0.0643-5.4647 1.2231-8.075 3.5466-6.9607 6.1959-1.6218 17.86-9.4826 25.414s-21.897-0.13988-28.069 5.6896c-4.1874 3.9552-4.7832 9.9525-1.3007 16.311h43.404c4.8332 0 8.7245-3.8914 8.7245-8.7245v-41.162c-1.7911-0.73509-3.5216-1.1124-5.2012-1.0738z"/>
                        </g>
                    </g>
                </svg>      
            `)
        
        
            productMore.addEventListener('click', function() {
                gsap.to(productCard, {
                    rotateY: 90,
                    ease: "none",
                    duration: 0.25,
                    onComplete: function() {
                        productImage.style.display = "none"
                        productName.style.display = "none"
                        productPrice.style.display = "none"
                        productMore.style.display = "none"
                        productDescription.style.display = "flex"
                        productClose.style.display = "flex"
                        gsap.to(productCard, {
                            rotateY: 180,
                            ease: "none",
                            duration: 0.25
                        })
                    }
                })
            })
        
            productClose.addEventListener('click', function(){
                gsap.to(productCard, {
                    rotateY: 270,
                    ease: "none",
                    duration: 0.25,
                    onComplete: function(){
                        productImage.style.display = "flex"
                        productName.style.display = "flex"
                        productPrice.style.display = "flex"
                        productMore.style.display = "flex"
                        productDescription.style.display = "none"
                        productClose.style.display = "none"
                        gsap.to(productCard, {
                            rotateY: 360,
                            ease: "none",
                            duration: 0.25,
                            onComplete: function(){
                                gsap.set(productCard, {
                                    rotateY: 0
                                })
                            }
                        })
                    }
                })
            })
        }
    }

})

for(let i = 0; i < products.length; i++){

    let productFor3D = document.createElement('div')
    let productCard = document.createElement('div')
    let productImage = document.createElement('img')
    let productName = document.createElement('p')
    let productPrice = document.createElement('p')
    let productMore = document.createElement('p')
    let productDescription = document.createElement('p')
    let productClose = document.createElement('p')

    productImage.src = `${products[i].image}`
    productImage.alt = `${products[i].alt}`
    productName.textContent = `${products[i].name}`
    productPrice.textContent = `RM ${products[i].price}`
    productMore.textContent = "More"
    productDescription.textContent = `${products[i].description}`
    productClose.textContent = "Close"

    product_container.appendChild(productFor3D)
    productFor3D.appendChild(productCard)
    productCard.appendChild(productImage)
    productCard.appendChild(productName)
    productCard.appendChild(productPrice)
    productCard.appendChild(productMore)
    productCard.appendChild(productDescription)
    productCard.appendChild(productClose)

    productCard.insertAdjacentHTML("beforeend", `
        <svg width="120mm" height="180mm" version="1.1" viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
            <defs>
                <linearGradient id="productBackgroundColor" x1="95.586" x2="143.76" y1="212.41" y2="90.276" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#b40000" offset="0"/>
                    <stop stop-color="#dc0000" offset="1"/>
                </linearGradient>
            </defs>
            <g stroke-linecap="round">
                <g transform="matrix(1.0479 0 0 1.0197 -62.181 -70.71)" stroke="#000" stroke-width=".76784">
                    <rect x="61.069" y="70.931" width="110.76" height="172.97" ry="8.7241" fill="url(#productBackgroundColor)"/>
                    <path d="m69.793 70.931c-4.8332 0-8.724 3.8908-8.724 8.724v24.024a23.138 24.086 0 0 0 7.5861 1.3901 23.138 24.086 0 0 0 23.138-24.086 23.138 24.086 0 0 0-2.1162-10.052z"/>
                    <path d="m166.63 192.94c-2.7982 0.0643-5.4647 1.2231-8.075 3.5466-6.9607 6.1959-1.6218 17.86-9.4826 25.414s-21.897-0.13988-28.069 5.6896c-4.1874 3.9552-4.7832 9.9525-1.3007 16.311h43.404c4.8332 0 8.7245-3.8914 8.7245-8.7245v-41.162c-1.7911-0.73509-3.5216-1.1124-5.2012-1.0738z"/>
                </g>
            </g>
        </svg>      
    `)


    productMore.addEventListener('click', function() {
        gsap.to(productCard, {
            rotateY: 90,
            ease: "none",
            duration: 0.25,
            onComplete: function() {
                productImage.style.display = "none"
                productName.style.display = "none"
                productPrice.style.display = "none"
                productMore.style.display = "none"
                productDescription.style.display = "flex"
                productClose.style.display = "flex"
                gsap.to(productCard, {
                    rotateY: 180,
                    ease: "none",
                    duration: 0.25
                })
            }
        })
    })

    productClose.addEventListener('click', function(){
        gsap.to(productCard, {
            rotateY: 270,
            ease: "none",
            duration: 0.25,
            onComplete: function(){
                productImage.style.display = "flex"
                productName.style.display = "flex"
                productPrice.style.display = "flex"
                productMore.style.display = "flex"
                productDescription.style.display = "none"
                productClose.style.display = "none"
                gsap.to(productCard, {
                    rotateY: 360,
                    ease: "none",
                    duration: 0.25,
                    onComplete: function(){
                        gsap.set(productCard, {
                            rotateY: 0
                        })
                    }
                })
            }
        })
    })

}


