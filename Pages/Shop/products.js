const product_container = document.querySelector('.product_container')
const searchbar = document.querySelector('.search > div > input')

let products = [{

    image: "../../Images/product12.jpg",
    name: "B Queen",
    price: 319,
    link: "../ProductDetails/B%20Queen/BQueen.html"

},
{

    image: "../../Images/product11.jpg",
    name: "Red Plus",
    price: 319,
    link: "../ProductDetails/RedPlus/RedPlus.html"

}]

let products_lower = [...new Set(products.map(item => ({
    name: item.name,
    image: item.image,
    price: item.price
})))]

let search_array = []

searchbar.addEventListener('keyup', function(input){

    let keyin = input.target.value.toLowerCase()

    search_array = products_lower.filter(product => product.name.toLowerCase().includes(keyin))

    if(keyin == ''){

        product_container.innerHTML = ``

        for(let i = 0; i < products.length; i++){

            product_container.insertAdjacentHTML("beforeend", `
                <div>
                    <img src="${products[i].image}" alt="${products[i].name}"/>
                    <p>${products[i].name}</p>
                    <p>RM ${products[i].price}</p>
                    <a href = "${products[i].link}">More</a>
                    <svg version="1.1" viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <defs>
                            <linearGradient id="productframecolor1" x1="95.586" x2="143.76" y1="212.41" y2="90.276" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#b40000" offset="0"/>
                                <stop stop-color="#dc0000" offset="1"/>
                            </linearGradient>
                        </defs>
                        <g stroke-linecap="round">
                            <g transform="matrix(1.0479 0 0 1.0197 -62.181 -70.71)" stroke="rgb(25, 25, 25)" stroke-width=".76784">
                                <rect x="61.069" y="70.931" width="110.76" height="172.97" ry="8.7241" fill="url(#productframecolor1)"/>
                                <path d="m69.793 70.931c-4.8332 0-8.724 3.8908-8.724 8.724v24.024a23.138 24.086 0 0 0 7.5861 1.3901 23.138 24.086 0 0 0 23.138-24.086 23.138 24.086 0 0 0-2.1162-10.052z" fill = "rgb(25, 25, 25)"/>
                                <path d="m166.63 192.94c-2.7982 0.0643-5.4647 1.2231-8.075 3.5466-6.9607 6.1959-1.6218 17.86-9.4826 25.414s-21.897-0.13988-28.069 5.6896c-4.1874 3.9552-4.7832 9.9525-1.3007 16.311h43.404c4.8332 0 8.7245-3.8914 8.7245-8.7245v-41.162c-1.7911-0.73509-3.5216-1.1124-5.2012-1.0738z" fill = "rgb(25, 25, 25)"/>
                            </g>
                        </g>
                    </svg>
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
                    <a href = "${search_array[i].link}">More</a>
                    <svg version="1.1" viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <defs>
                            <linearGradient id="productframecolor1" x1="95.586" x2="143.76" y1="212.41" y2="90.276" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#b40000" offset="0"/>
                                <stop stop-color="#dc0000" offset="1"/>
                            </linearGradient>
                        </defs>
                        <g stroke-linecap="round">
                            <g transform="matrix(1.0479 0 0 1.0197 -62.181 -70.71)" stroke="rgb(25, 25, 25)" stroke-width=".76784">
                                <rect x="61.069" y="70.931" width="110.76" height="172.97" ry="8.7241" fill="url(#productframecolor1)"/>
                                <path d="m69.793 70.931c-4.8332 0-8.724 3.8908-8.724 8.724v24.024a23.138 24.086 0 0 0 7.5861 1.3901 23.138 24.086 0 0 0 23.138-24.086 23.138 24.086 0 0 0-2.1162-10.052z" fill = "rgb(25, 25, 25)"/>
                                <path d="m166.63 192.94c-2.7982 0.0643-5.4647 1.2231-8.075 3.5466-6.9607 6.1959-1.6218 17.86-9.4826 25.414s-21.897-0.13988-28.069 5.6896c-4.1874 3.9552-4.7832 9.9525-1.3007 16.311h43.404c4.8332 0 8.7245-3.8914 8.7245-8.7245v-41.162c-1.7911-0.73509-3.5216-1.1124-5.2012-1.0738z" fill = "rgb(25, 25, 25)"/>
                            </g>
                        </g>
                    </svg>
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
            <a href = "${products[i].link}">More</a>
            <svg version="1.1" viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <defs>
                    <linearGradient id="productframecolor1" x1="95.586" x2="143.76" y1="212.41" y2="90.276" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#b40000" offset="0"/>
                        <stop stop-color="#dc0000" offset="1"/>
                    </linearGradient>
                </defs>
                <g stroke-linecap="round">
                    <g transform="matrix(1.0479 0 0 1.0197 -62.181 -70.71)" stroke="rgb(25, 25, 25)" stroke-width=".76784">
                        <rect x="61.069" y="70.931" width="110.76" height="172.97" ry="8.7241" fill="url(#productframecolor1)"/>
                        <path d="m69.793 70.931c-4.8332 0-8.724 3.8908-8.724 8.724v24.024a23.138 24.086 0 0 0 7.5861 1.3901 23.138 24.086 0 0 0 23.138-24.086 23.138 24.086 0 0 0-2.1162-10.052z" fill = "rgb(25, 25, 25)"/>
                        <path d="m166.63 192.94c-2.7982 0.0643-5.4647 1.2231-8.075 3.5466-6.9607 6.1959-1.6218 17.86-9.4826 25.414s-21.897-0.13988-28.069 5.6896c-4.1874 3.9552-4.7832 9.9525-1.3007 16.311h43.404c4.8332 0 8.7245-3.8914 8.7245-8.7245v-41.162c-1.7911-0.73509-3.5216-1.1124-5.2012-1.0738z" fill = "rgb(25, 25, 25)"/>
                    </g>
                </g>
            </svg>
        </div>
    `)

}

