const product_container = document.querySelector('.product_container')
const searchbar = document.querySelector('.search > div > input')

let products = [{

    image: "../../Images/product12.jpg",
    name: "B Queen",
    price: 319,

},
{

    image: "../../Images/product11.jpg",
    name: "Red Plus",
    price: 319,

}]

let products_lower = [...new Set(products.map(item => ({
    name: item.name.toLowerCase(),
    image: item.image,
    price: item.price
})))]

let search_array = []

searchbar.addEventListener('keyup', function(input){

    let keyin = input.target.value.toLowerCase()

    search_array = products_lower.filter(product => product.name.includes(keyin))

    if(keyin == ''){

        product_container.innerHTML = ``

        for(let i = 0; i < products.length; i++){

            product_container.insertAdjacentHTML("beforeend", `
                <div>
                    <img src="${products[i].image}" alt="${products[i].name}"/>
                    <p>${products[i].name}</p>
                    <p>RM ${products[i].price}</p>
                </div>
            `)

        }

    }else{

        product_container.innerHTML = ``

        for (let i = 0; i < search_array.length; i++) {
            product_container.insertAdjacentHTML("beforeend", `
                <div>
                    <img src="${search_array[i].image}" alt="${search_array[i].name}"/>
                    <p>${search_array[i].name}</p>
                    <p>RM ${search_array[i].price}</p>
                </div>
            `);
        }

    }

})

for(let i = 0; i < products.length; i++){

    product_container.insertAdjacentHTML("beforeend", `
        <div>
            <img src="${products[i].image}" alt="${products[i].name}"/>
            <p>${products[i].name}</p>
            <p>RM ${products[i].price}</p>
        </div>
    `)

}

