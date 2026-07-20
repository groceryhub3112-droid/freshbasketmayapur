alert("START")
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD3D9lw265jdYe0Go_3iUK9kJb533Sw5vT0",
  authDomain: "fresh-basket-mayapur.firebaseapp.com",
  projectId: "fresh-basket-mayapur",
  storageBucket: "fresh-basket-mayapur.firebasestorage.app",
  messagingSenderId: "440818978491",
  appId: "1:440818978491:web:2e7a8f74b951e85a62239e"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function loadProducts() {
  const productsDiv = document.getElementById("products");
  productsDiv.innerHTML = "";

  try {
    const querySnapshot = await getDocs(collection(db, "products"));

    alert("Products: " + querySnapshot.size);

    querySnapshot.forEach((doc) => {
      const product = doc.data();
const stock = product.stock || 0;
      productsDiv.innerHTML += `
        <div class="product" data-category="${product.category}">
          <img src="${product.image}" width="150">
          <h3>${product.name}</h3>
          <p>₹${product.price}/kg</p>
         ${stock > 0
? `<button onclick="addToCart('${doc.id}')">Add to Cart</button>`
: `<button disabled style="background:red;color:white;">Out of Stock</button>`
}
        </div>
      `;
    });

  } catch (error) {
    alert(error.message);
    console.error(error);
  }
}

loadProducts();
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartCount = cart.length;
function addToCart(id) {
    const product = {
    id: id,
    name: document.querySelectorAll(".product h3")[Array.from(document.querySelectorAll("button")).indexOf(event.target)].innerText,
    price: parseInt(document.querySelectorAll(".product p")[Array.from(document.querySelectorAll("button")).indexOf(event.target)].innerText.replace(/[^\d]/g, "")),
    qty: 1
};
const existing = cart.find(item => item.id === id);

if (existing) {
    existing.qty = (existing.qty || 1) + 1;
} else {
    cart.push(product);
}
    

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("cart-count").innerText = cart.length;

    alert(product.name + " added to cart");
}

window.addToCart = addToCart;
const search = document.getElementById("search");

search.addEventListener("keyup", () => {
    const value = search.value.toLowerCase();

    document.querySelectorAll(".product").forEach(product => {
        const name = product.querySelector("h3").innerText.toLowerCase();

        if (name.includes(value)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});
function filterCategory(category) {

    document.querySelectorAll(".product").forEach(product => {

        const productCategory = product.dataset.category;

        if (category === "all" || productCategory === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}

window.filterCategory = filterCategory;