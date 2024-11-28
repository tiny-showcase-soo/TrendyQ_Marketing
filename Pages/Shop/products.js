const product_container = document.querySelector('.product_container')
const searchbar = document.querySelector('.search > div > input')

let products = [{

    image: "../../Images/product11.jpg",
    name: "B Queen",
    price: 319,

},
{

    image: "../../Images/product12.jpg",
    name: "Red Plus",
    price: 319,

}]

let product_array = [...new Set(products.map(items => items.name.toLowerCase()))]
let key_array = []
let search_result = []

searchbar.addEventListener('keyup', function(key){

    let x = key.target.value.toLowerCase()

    key_array.push(x)

    search_result = [...new Set(product_array.filter(name => name.includes(key_array)))]

})

for(let i = 0; i < search_result.length; i++){

    product_container.insertAdjacentHTML("beforeend", `
        
        <div>
            <img src = "${search_result[i].image}" alt = "${search_result[i].name}"/>
            <p>${search_result[i].name}</p>
            <p>${search_result[i].price}</p>
        </div>
    
    `)

}

