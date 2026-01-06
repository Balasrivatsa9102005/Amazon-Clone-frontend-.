let cart = [];
let products = {
    electronics: [
        {
            pid: 1,
            name: "HP Victus Laptop",
            price: 60000,
            image: "https://m.media-amazon.com/images/I/713ItspcziL.jpg",
            category: "laptops",
            brand: "HP"
        },
        {
            pid: 2,
            name: "iPhone 15 Pro Max",
            price: 149900,
            image: "https://m.media-amazon.com/images/I/81SigpJN1KL.jpg",
            category: "smartphones",
            brand: "Apple"
        },
        {
            pid: 3,
            name: "Samsung Galaxy S24 Ultra",
            price: 129999,
            image: "https://image-us.samsung.com/us/smartphones/galaxy-s24/all-gallery/01_E3_OnlineExclusive_TitaniumBlue_Lockup_1600x1200.jpg?$product-details-jpg$?$product-details-thumbnail-jpg$",
            category: "smartphones",
            brand: "Samsung"
        },
        {
            pid: 4,
            name: "Lenovo IdeaPad Gaming 3",
            price: 55990,
            image: "https://m.media-amazon.com/images/I/61Dw5Z8LzJL.jpg",
            category: "laptops",
            brand: "Lenovo"
        },
        {
            pid: 5,
            name: "Lenovo Tab M10 FHD Plus",
            price: 16999,
            image: "https://tse2.mm.bing.net/th/id/OIP.f7A5ZHUOxBJHHir98ax6cAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "tablets",
            brand: "Lenovo"
        },
        {
            pid: 6,
            name: "MacBook Pro 14-inch M3",
            price: 199900,
            image: "https://m.media-amazon.com/images/I/61lYIKPieDL.jpg",
            category: "laptops",
            brand: "Apple"
        },
        {
            pid: 7,
            name: "Google Pixel 8 Pro",
            price: 89999,
            image: "https://tse1.mm.bing.net/th/id/OIP.-blWa92mNDhp9X1uLHIPYgHaIy?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "smartphones",
            brand: "Google"
        },
        {
            pid: 8,
            name: "iPad Air 5th Gen",
            price: 59900,
            image: "https://m.media-amazon.com/images/I/61k05QwLuML.jpg",
            category: "tablets",
            brand: "Apple"
        }
    ],

    toiletries: [
        {
            pid: 9,
            name: "Dove Shampoo 650ml",
            price: 499,
            image: "https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2/static/img/product/369434/dove-daily-shine-shampoo-650-ml-13-18-17_1_display_1695890021_21419b30.jpg",
            category: "haircare",
            brand: "Dove"
        },
        {
            pid: 10,
            name: "Colgate Toothpaste 500g",
            price: 299,
            image: "https://i5.walmartimages.com/asr/507a220e-b9d6-455f-b2b9-9f4fd26920be_2.560299cdfe0f5cba870f4505cb1cba60.png",
            category: "oralcare",
            brand: "Colgate"
        },
        {
            pid: 11,
            name: "Nivea Body Lotion 400ml",
            price: 399,
            image: "https://cdn01.pharmeasy.in/dam/products_otc/124293/nivea-body-milk-lotion-400ml-2-1619018557.jpg",
            category: "skincare",
            brand: "Nivea"
        },
        {
            pid: 12,
            name: "Gillette Mach 3 Razor",
            price: 799,
            image: "https://c.shld.net/rpx/i/s/i/spin/10127449/prod_ec_2270601302??hei=64&wid=64&qlt=50",
            category: "shaving",
            brand: "Gillette"
        },
        {
            pid: 13,
            name: "Cetaphil Gentle Skin Cleanser",
            price: 649,
            image: "https://i5.walmartimages.com/asr/d2007f97-a4b2-4982-beb2-a2dbfaf93a55.13320eb427d4fc6b1084d5676319a7b9.jpeg",
            category: "skincare",
            brand: "Cetaphil"
        },
        {
            pid: 14,
            name: "Pampers Diapers Pack of 60",
            price: 1199,
            image: "https://3.imimg.com/data3/PV/RL/MY-11173550/pampers_large_diapers_60_pieces-1000x1000.png",
            category: "babycare",
            brand: "Pampers"
        },
        {
            pid: 15,
            name: "Oral-B Electric Toothbrush",
            price: 2199,
            image: "https://i5.walmartimages.com/asr/58f37284-0eb7-48c0-abf6-647ad4ff0c32.c7975492a1b0a1070027dade6645a54e.jpeg",
            category: "oralcare",
            brand: "Oral-B"
        },
        {
            pid: 16,
            name: "Vaseline Petroleum Jelly",
            price: 199,
            image: "https://c.shld.net/rpx/i/s/i/spin/10127449/prod_ec_1567391902??hei=64&wid=64&qlt=50",
            category: "skincare",
            brand: "Vaseline"
        }
    ],

    grooming: [
        {
            pid: 17,
            name: "Philips Trimmer for Men",
            price: 1499,
            image: "https://m.media-amazon.com/images/I/71bWxaMPvML._SL1500_.jpg",
            category: "trimmers",
            brand: "Philips"
        },
        {
            pid: 18,
            name: "Hair Dryer 2000W",
            price: 899,
            image: "https://m.media-amazon.com/images/I/71wi8t2ueZL.jpg",
            category: "haircare",
            brand: "Nova"
        },
        {
            pid: 19,
            name: "Wahl Hair Clipper Set",
            price: 2499,
            image: "https://m.media-amazon.com/images/I/81drOrfKBBL._AC_.jpg",
            category: "clippers",
            brand: "Wahl"
        },
        {
            pid: 20,
            name: "Beard Growth Oil",
            price: 349,
            image: "https://www.gosupps.com/media/catalog/product/cache/25/image/1500x/040ec09b1e35df139433887a97daa66f/7/1/71onT5_prwL._SL1500_.jpg",
            category: "beardcare",
            brand: "Ustraa"
        },
        {
            pid: 21,
            name: "Nail Care Kit Professional",
            price: 599,
            image: "https://m.media-amazon.com/images/I/81vDy8rhxfL._AC_.jpg",
            category: "nailcare",
            brand: "Sephora"
        },
        {
            pid: 22,
            name: "Hair Straightener Ceramic",
            price: 1299,
            image: "https://m.media-amazon.com/images/I/71l49mtvg6L._SL1500_.jpg",
            category: "hairstyling",
            brand: "Havells"
        }
    ],

    furniture: [
        {
            pid: 23,
            name: "Study Table with Drawer",
            price: 5499,
            image: "https://images.woodenstreet.de/image/data/study-table/brason-study-table-sheesham-wood/revised/honey/updated/1.jpg",
            category: "tables",
            brand: "HomeTown"
        },
        {
            pid: 24,
            name: "Office Chair Ergonomic",
            price: 7999,
            image: "https://eurekaergonomic.com/cdn/shop/files/Eureka_Ergonomic_with_Footrest_High_Back_Desk_Chair_with_Unique_Adjustable_Lumbar_Support.jpg?v=1721906397&width=165%20165w,/eurekaergonomic.com/cdn/shop/files/Eureka_Ergonomic_with_Footrest_High_Back_Desk_Chair_with_Unique_Adjustable_Lumbar_Support.jpg?v=1721906397&width=360%20360w,/eurekaergonomic.com/cdn/shop/files/Eureka_Ergonomic_with_Footrest_High_Back_Desk_Chair_with_Unique_Adjustable_Lumbar_Support.jpg?v=1721906397&width=450%20450w,/eurekaergonomic.com/cdn/shop/files/Eureka_Ergonomic_with_Footrest_High_Back_Desk_Chair_with_Unique_Adjustable_Lumbar_Support.jpg?v=1721906397%202000w",
            category: "chairs",
            brand: "Green Soul"
        },
        {
            pid: 25,
            name: "Queen Size Wooden Bed",
            price: 15999,
            image: "https://m.media-amazon.com/images/I/714U-N2S6xL._SX679_.jpg",
            category: "beds",
            brand: "Wakefit"
        },
        {
            pid: 26,
            name: "Bookshelf 5-Tier",
            price: 3299,
            image: "https://m.media-amazon.com/images/I/81YOjWXgbtL._AC_SL1500_.jpg",
            category: "shelves",
            brand: "Furny"
        },
        {
            pid: 27,
            name: "Sofa Set 3+1+1",
            price: 34999,
            image: "https://damroimages.blob.core.windows.net/damroimages/9890-1.jpg",
            category: "sofas",
            brand: "Durian"
        },
        {
            pid: 28,
            name: "Dining Table 6 Seater",
            price: 18999,
            image: "https://m.media-amazon.com/images/I/71faCpcZAwL._SL1100_.jpg",
            category: "dining",
            brand: "Spacewood"
        }
    ],

    beautypick: [
        {
            pid: 29,
            name: "Lakme 9 to 5 Foundation",
            price: 699,
            image: "https://images-static.nykaa.com/media/catalog/product/2/3/23706_s5-8901030569210_3.jpg",
            category: "makeup",
            brand: "Lakme"
        },
        {
            pid: 30,
            name: "Maybelline Mascara",
            price: 499,
            image: "https://tse1.mm.bing.net/th/id/OIP.pY_qyyQ3RyTnWt4B9k-VewHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "makeup",
            brand: "Maybelline"
        },
        {
            pid: 31,
            name: "MAC Lipstick Matte",
            price: 1999,
            image: "https://sdcdn.io/mac/gr/mac_sku_SW4H02_1x1_0.png?width=1080&height=1080",
            category: "makeup",
            brand: "MAC"
        },
        {
            pid: 32,
            name: "L'Oreal Hair Color",
            price: 299,
            image: "https://i5.walmartimages.com/asr/27b087c0-62c2-44e5-a0ca-ee3efd318a39_1.3afcafc6d659a377dd62923d918321a5.jpeg",
            category: "haircolor",
            brand: "L'Oreal"
        },
        {
            pid: 33,
            name: "Nyx Eyeshadow Palette",
            price: 1499,
            image: "https://tse2.mm.bing.net/th/id/OIP.FfhHUhxFj6dvVCHQTt0b-wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "makeup",
            brand: "Nyx"
        },
        {
            pid: 34,
            name: "Cetaphil Moisturizing Cream",
            price: 549,
            image: "https://i5.walmartimages.com/asr/dca2c14f-ded7-40ed-bf3c-927a6c774b2f.5772d8ce546227834f1732f3b17a49bd.jpeg",
            category: "skincare",
            brand: "Cetaphil"
        }
    ],

    petitems: [
        {
            pid: 35,
            name: "Pedigree Dog Food 20kg",
            price: 1899,
            image: "https://cdn.shopify.com/s/files/1/0376/6478/4520/products/122013000041-pedigree-real-beef-dry-dog-food-20kg-1_c371d4ab-9b68-418e-8c28-92436110f126.jpg?v=1654330639",
            category: "dogfood",
            brand: "Pedigree"
        },
        {
            pid: 36,
            name: "Cat Litter 10L",
            price: 999,
            image: "https://tse1.mm.bing.net/th/id/OIP.y4vpXeDcig-hlv5lR3drKgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "catcare",
            brand: "Pawsindia"
        },
        {
            pid: 37,
            name: "Dog Leash with Collar",
            price: 499,
            image: "https://i5.walmartimages.com/seo/Gustave-Reflective-Dog-Collar-Leash-Set-Adjustable-Neoprene-Padded-Pet-Safety-Locking-Buckle-Comfortable-Handles-Small-Medium-Large-Dogs-Walking-Trai_05a49e9e-feac-468a-9829-fe7cc95e553a.de9eef1dc6b5be39e3737061bb6ee9b8.jpeg",
            category: "dogaccessories",
            brand: "PetGear"
        },
        {
            pid: 38,
            name: "Cat Scratching Post",
            price: 1299,
            image: "https://m.media-amazon.com/images/I/61H1vKrHytL._AC_.jpg",
            category: "cattoys",
            brand: "VETOCY"
        },
        {
            pid: 39,
            name: "Pet Grooming Kit",
            price: 799,
            image: "https://m.media-amazon.com/images/I/81IrezYbSFL._AC_SL1500_.jpg",
            category: "grooming",
            brand: "Goofy Tails"
        },
        {
            pid: 40,
            name: "Bird Cage Medium Size",
            price: 1499,
            image: "https://m.media-amazon.com/images/I/71jGq1gPaKL.jpg",
            category: "birdcare",
            brand: "ZIVA"
        }
    ],

    books: [
        {
            pid: 41,
            name: "Bhagavad Gita",
            price: 499,
            image: "https://m.media-amazon.com/images/I/81YNFnjZxkL.jpg",
            category: "selfhelp",
            brand: "Penguin"
        },
        {
            pid: 42,
            name: "Harry Potter Complete Set",
            price: 2999,
            image: "https://m.media-amazon.com/images/I/81q77Q39nEL.jpg",
            category: "fiction",
            brand: "Bloomsbury"
        },
        {
            pid: 43,
            name: "Classmate Notebook Set of 6",
            price: 299,
            image: "https://tse3.mm.bing.net/th/id/OIP.huBgdaDfLmuT5l7v8YgcmgHaHq?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "stationery",
            brand: "Classmate"
        },
        {
            pid: 44,
            name: "Reynolds Ball Pen Pack of 10",
            price: 99,
            image: "https://m.media-amazon.com/images/I/81tKwLmN+jL._AC_.jpg",
            category: "stationery",
            brand: "Reynolds"
        },
        {
            pid: 45,
            name: "The Psychology of Money",
            price: 299,
            image: "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg",
            category: "finance",
            brand: "Harriman"
        },
        {
            pid: 46,
            name: "Artline Sketching Pencils Set",
            price: 349,
            image: "https://m.media-amazon.com/images/I/61rZXm+fLhL._SL1000_.jpg",
            category: "art",
            brand: "Artline"
        },
        {
            pid: 47,
            name: "Oxford Dictionary",
            price: 599,
            image: "https://m.media-amazon.com/images/I/71-vmoHqEeL.jpg",
            category: "reference",
            brand: "Oxford"
        }
    ],

    clothing: [
        {
            pid: 48,
            name: "Nike Air Max Shoes",
            price: 10995,
            image: "https://tse4.mm.bing.net/th/id/OIP.HeDjcdbshWQiqQVpGYSqRwHaH9?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "footwear",
            brand: "Nike"
        },
        {
            pid: 49,
            name: "Levi's Men's Jeans",
            price: 2899,
            image: "https://tse1.mm.bing.net/th/id/OIP.lOERsV9oed6oULT18vBiUQHaIp?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "bottoms",
            brand: "Levi's"
        },
        {
            pid: 50,
            name: "Allen Solly Formal Shirt",
            price: 1299,
            image: "https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/1/1/tr:h-400,w-300,cm-pad_resize/11126caAditya-ASSFTSPFL27823_1.jpg?rnd=20200526195200",
            category: "tops",
            brand: "Allen Solly"
        },
        {
            pid: 51,
            name: "Puma T-shirt Pack of 3",
            price: 899,
            image: "https://tse1.mm.bing.net/th/id/OIP.B53aRkt6AsoToddFOxbGiwHaGN?rs=1&pid=ImgDetMain&o=7&rm=3",
            category: "tops",
            brand: "Puma"
        },
        {
            pid: 52,
            name: "Adidas Running Shoes",
            price: 3999,
            image: "https://cdn.mos.cms.futurecdn.net/hwbw5sdQeSskGknP83UVbk.jpg",
            category: "footwear",
            brand: "Adidas"
        },
        {
            pid: 53,
            name: "Zara Women's Dress",
            price: 2999,
            image: "https://i.pinimg.com/originals/5a/22/36/5a223611027e0946231d93e18f34b775.jpg",
            category: "dresses",
            brand: "Zara"
        },
        {
            pid: 54,
            name: "H&M Winter Jacket",
            price: 3499,
            image: "https://cdn.cliqueinc.com/posts/296099/hm-winter-edit-296099-1635890755871-main.700x0c.jpg",
            category: "outerwear",
            brand: "H&M"
        },
        {
            pid: 55,
            name: "Ray-Ban Aviator Sunglasses",
            price: 15999,
            image: "https://th.bing.com/th/id/OIP.JBR9EzNBCbmGwuuJeFq6jwHaJ4?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
            brand: "Ray-Ban"
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const input = document.querySelector('.search-input');
    const content = document.querySelector('.product-grid');

    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type');

    
    let currentView = 'category';

    
    loadInitial();

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            performSearch(input.value.trim());
        }
    });

    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    function loadInitial() {
        if (type && products[type]) {
            currentView = 'category';
            renderProducts(
                products[type],
                capitalize(type)
            );
        } else {
            currentView = 'featured';
            renderProducts(getFeatured(), 'Featured Products');
        }
    }

    function performSearch(term) {
        if (!term) {
            loadInitial();
            return;
        }

        currentView = 'search';
        const query = term.toLowerCase();
        const allProducts = getAllProducts();

        const results = allProducts.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );

        if (results.length === 0) {
            content.innerHTML = `
                <div class="no-results">
                    <h3>No results for "${term}"</h3>
                    <button onclick="location.reload()">← Back to Products</button>
                </div>
            `;
            return;
        }

        renderProducts(results, `Results for "${term}"`);
    }

    function renderProducts(list, title) {
        content.innerHTML = `
            <h2>${title}</h2>
            <div class="products">
                ${list.map(createProductHTML).join('')}
            </div>
        `;
    }

    function getAllProducts() {
        let all = [];
        Object.values(products).forEach(arr => {
            all = all.concat(arr);
        });
        return all;
    }

    function getFeatured() {
        return [
            ...products.electronics.slice(0, 2),
            ...products.toiletries.slice(0, 2),
            ...products.clothing.slice(0, 2),
        ];
    }

    function createProductHTML(product) {
        const cart = getCart();
        const qty = cart[product.pid] || 0;

        return `
            <div class="product-box" data-pid="${product.pid}">
                <div class="product-left">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h5>${product.name}</h5>
                        <p class="brand">${product.brand}</p>
                        <p class="price">₹${product.price.toLocaleString()}</p>
                    </div>
                </div>
                <div class="product-right">
                    ${
                        qty === 0
                        ? `<button class="add-to-cart" data-pid="${product.pid}">Add to Cart</button>`
                        : `
                            <div class="qty-control">
                                <button class="decrease" data-pid="${product.pid}">−</button>
                                <span class="qty">${qty}</span>
                                <button class="increase" data-pid="${product.pid}">+</button>
                            </div>
                        `
                    }
                </div>
            </div>
        `;
    }

   
    content.addEventListener('click', function (e) {
        const pid = e.target.dataset.pid;
        if (!pid) return;

        const cart = getCart();

        if (e.target.classList.contains('add-to-cart')) {
            cart[pid] = 1;
        }

        if (e.target.classList.contains('increase')) {
            cart[pid] = (cart[pid] || 0) + 1;
        }

        if (e.target.classList.contains('decrease')) {
            cart[pid] = (cart[pid] || 0) - 1;
            if (cart[pid] <= 0) {
                delete cart[pid];
            }
        }

        saveCart(cart);

        
        if (currentView === 'search') {
            performSearch(input.value.trim());
        } else if (currentView === 'category' && type) {
            renderProducts(products[type], capitalize(type));
        } else {
            renderProducts(getFeatured(), 'Featured Products');
        }
    });

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function getCart() {
        return JSON.parse(localStorage.getItem('cart')) || {};
    }

    function saveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }
});
