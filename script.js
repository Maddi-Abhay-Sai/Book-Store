const API = "http://localhost:5000/api";

let cart = [];

// Add Book
async function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const price = parseInt(document.getElementById("price").value);

    await fetch(`${API}/books`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author, price })
    });

    loadBooks();
}

// Load Books
async function loadBooks() {
    const res = await fetch(`${API}/books`);
    const books = await res.json();

    const list = document.getElementById("bookList");
    list.innerHTML = "";

    books.forEach(book => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${book.title} - ${book.author} - ₹${book.price}
            <br>
            <button onclick="addToCart('${book._id}', '${book.title}', ${book.price})">Add to Cart</button>
            <button onclick="deleteBook('${book._id}')">Delete</button>
        `;

        list.appendChild(li);
    });
}

// Delete Book
async function deleteBook(id) {
    console.log("Deleting:", id);

    const res = await fetch(`${API}/books/${id}`, {
        method: "DELETE"
    });

    const data = await res.json();
    alert(data.message || "Deleted");

    loadBooks();
}

// Add to Cart
function addToCart(id, title, price) {
    cart.push({ id, title, price });
    updateCart();
}

// Update Cart
function updateCart() {
    const cartList = document.getElementById("cartList");
    const totalEl = document.getElementById("total");

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.title} - ₹${item.price}
            <button onclick="removeFromCart(${index})">Remove</button>
        `;

        cartList.appendChild(li);
    });

    totalEl.innerText = total;
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Buy Now
function buyNow() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully 🎉");

    cart = [];
    updateCart();
}

// Load books ONCE
window.onload = loadBooks;