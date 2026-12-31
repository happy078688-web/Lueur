let price = 580;
let freeShip = 1500;

let cart = [];
let customList = [];

function loadCart() {
    cart = loadData("lueurQty", [0, 0, 0, 0, 0, 0]);
    customList = loadData("lueurCustom", []);
}

function saveCart() {
    saveData("lueurQty", cart);
    saveData("lueurCustom", customList);
    showCount();
}

function safeText(text) {
    return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function showCount() {
    let count = customList.length;
    for (let n of cart) count += n;
    $("cart-count").innerText = count;
}

function getSubtotal() {
    let sum = 0;
    for (let n of cart) sum += n * price;
    for (let c of customList) sum += c.price;
    return sum;
}

function addToCart(id) {
    changeQty(id - 1, 1);
}

function changeQty(i, n) {
    cart[i] = Math.min(10, Math.max(1, cart[i] + n));
    saveCart();
    showCart();
}

function removeItem(i) {
    if (confirm("要移除「" + titles[i] + "」嗎？")) {
        cart[i] = 0;
        saveCart();
        showCart();
    }
}

function addCustom(item) {
    customList.push(item);
    saveCart();
}

function removeCustom(i) {
    if (confirm("要移除這個客製蠟燭嗎？")) {
        customList.splice(i, 1);
        saveCart();
        showCart();
    }
}

function showCart() {
    if (!$("cart-list")) return;

    let html = "";
    let more = "";
    let moreCount = 0;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i] > 0) {
            html += `
                <div class="cart-item">
                    <img src="${images[i]}" alt="${titles[i]}">
                    <div class="item-info">
                        <h3>${titles[i]}</h3>
                        <p class="product-english">${english[i]}</p>
                        <p class="product-scent">${scents[i]}</p>
                    </div>
                    <div class="qty">
                        <button onclick="changeQty(${i}, -1)">−</button>
                        <span>${cart[i]}</span>
                        <button onclick="changeQty(${i}, 1)">＋</button>
                    </div>
                    <p>NT$ ${cart[i] * price}</p>
                    <button class="remove" onclick="removeItem(${i})">移除</button>
                </div>`;
        } else if (moreCount < 3) {
            more += `
                <div class="more-card">
                    <div class="product-image">
                        <img src="${images[i]}" alt="${titles[i]}">
                    </div>
                    <h3>${titles[i]}</h3>
                    <p>NT$ ${price}</p>
                    <button class="btn green" onclick="addToCart(${i + 1})">加入購物車</button>
                </div>`;
            moreCount++;
        }
    }

    customList.forEach((c, i) => {
        html += `
            <div class="cart-item">
                <img src="${c.image}" alt="客製蠟燭">
                <div class="item-info">
                    <h3>客製蠟燭</h3>
                    <p class="product-scent">${safeText(c.detail)}</p>
                </div>
                <p>NT$ ${c.price}</p>
                <button class="remove" onclick="removeCustom(${i})">移除</button>
            </div>`;
    });

    $("cart-list").innerHTML = html;
    $("more-list").innerHTML = more;
    $("cart-area").style.display = html ? "flex" : "none";
    $("empty-area").style.display = html ? "none" : "block";

    let subtotal = getSubtotal();
    $("subtotal").innerText = "NT$ " + subtotal;

    if (subtotal >= freeShip) {
        $("free-text").innerText = "已達免運門檻！";
        $("bar-fill").style.width = "100%";
    } else {
        $("free-text").innerText = "再買 NT$ " + (freeShip - subtotal) + " 就免運費";
        $("bar-fill").style.width = subtotal / freeShip * 100 + "%";
    }
}

function refreshCart() {
    loadCart();
    showCount();
    showCart();
}

refreshCart();

window.addEventListener("pageshow", refreshCart);
window.addEventListener("storage", refreshCart);
