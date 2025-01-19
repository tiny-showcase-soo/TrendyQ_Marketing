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

if(languageDetect == 1){

    products[0].description = "B Queen 是一种全面的女性健康补充剂，旨在支持内分泌系统并解决各种女性生理问题。它是一种口服保健产品，有助于调节月经疼痛，管理白带，滋养卵巢，平衡激素，增强生育能力，缓解更年期症状，促进血液循环。由天然成分制成，如卡西普法蒂玛提取物、曼加卡尼提取物、葛根提取物、野山药、大豆卵磷脂和蔓越莓粉，B Queen 提供多种健康益处，包括缓解压力、增强女性曲线、改善肤色和补充气血。具有超过20种健康益处，它是女性健康的宝贵产品。"
    products[1].description = "Red Plus 是一种营养健康饮品，传统上用于支持生物功能调节。它由天然成分制成，包括玛咖提取物、锯棕榈提取物、东革阿里、南瓜籽提取物、柠檬汁粉和青苹果汁粉。它有助于改善血液循环，增强免疫系统，支持身体健康，增强肌肉，恢复皮肤弹性。Red Plus 有助于保持健康个体的力量，并帮助体弱者恢复力量和改善整体身体状况。"

}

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
            productDescription.textContent = `${products[i].description}`

            if(languageDetect == 1){
                productMore.textContent = "更多"
                productClose.textContent = "关闭"
            }else if(languageDetect == 0){
                productMore.textContent = "More"
                productClose.textContent = "Close"
            }
        
            product_container.appendChild(productFor3D)
            productFor3D.appendChild(productCard)
            productCard.appendChild(productImage)
            productCard.appendChild(productName)
            productCard.appendChild(productPrice)
            productCard.appendChild(productMore)
            productCard.appendChild(productDescription)
            productCard.appendChild(productClose)
        
        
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
            productDescription.textContent = `${search_array[i].description}`

            if(languageDetect == 1){
                productMore.textContent = "更多"
                productClose.textContent = "关闭"
            }else if(languageDetect == 0){
                productMore.textContent = "More"
                productClose.textContent = "Close"
            }
        
            product_container.appendChild(productFor3D)
            productFor3D.appendChild(productCard)
            productCard.appendChild(productImage)
            productCard.appendChild(productName)
            productCard.appendChild(productPrice)
            productCard.appendChild(productMore)
            productCard.appendChild(productDescription)
            productCard.appendChild(productClose)
        
        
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
    productDescription.textContent = `${products[i].description}`

    if(languageDetect == 1){
        productMore.textContent = "更多"
        productClose.textContent = "关闭"
    }else if(languageDetect == 0){
        productMore.textContent = "More"
        productClose.textContent = "Close"
    }

    product_container.appendChild(productFor3D)
    productFor3D.appendChild(productCard)
    productCard.appendChild(productImage)
    productCard.appendChild(productName)
    productCard.appendChild(productPrice)
    productCard.appendChild(productMore)
    productCard.appendChild(productDescription)
    productCard.appendChild(productClose)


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


