const API = "http://localhost:3000";


// REGISTER
async function register(){

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    const response = await fetch(
        `${API}/register`,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        }
    );

    const result = await response.json();

    alert("Registered Successfully");

    window.location.href = "login.html";
}


// LOGIN
async function login(){

    const data = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    const response = await fetch(
        `${API}/login`,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        }
    );

    const result = await response.json();

    if(result.success){

        localStorage.setItem(
            "user",
            JSON.stringify(result.user)
        );

        window.location.href = "home.html";
    }
    else{
        alert("Invalid Credentials");
    }

}


// LOAD PRODUCTS
async function loadProducts(){

    const container =
    document.getElementById("products");

    if(!container) return;

    const response =
    await fetch(`${API}/products`);

    const products =
    await response.json();

    container.innerHTML =
    products.map(product=>`

        <div style="
            border:1px solid black;
            padding:10px;
            margin:10px;
            width:250px;
        ">

            <img
            src="${product.image}"
            width="200">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <h4>$${product.price}</h4>

            <button
            onclick='addToCart(${JSON.stringify(product)})'>
            Add To Cart
            </button>

        </div>

    `).join("");

}


// ADD CART
function addToCart(product){

    let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Added To Cart");
}


// LOAD CART
function loadCart(){

    const cartDiv =
    document.getElementById("cart");

    if(!cartDiv) return;

    let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    let total = 0;

    cartDiv.innerHTML =
    cart.map((item,index)=>{

        total += item.price;

        return `
            <div
            style="
            border:1px solid black;
            margin:10px;
            padding:10px;
            ">
                <h3>${item.name}</h3>

                <p>$${item.price}</p>

                <button
                onclick="removeCart(${index})">
                Remove
                </button>
            </div>
        `;

    }).join("");

    const totalElement =
    document.getElementById("total");

    if(totalElement){
        totalElement.innerText =
        "Total: $" + total;
    }

}


// REMOVE ITEM
function removeCart(index){

    let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();
}


loadProducts();
loadCart();