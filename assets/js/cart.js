let price = 580;
// 優惠活動（只適用現成商品），要改價格改這裡就好
let promoTwo = 1100;   // 任兩件
let promoThree = 1500; // 任三件
let freeCount = 3;     // 滿三件免運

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

function getSubtotal(qty = cart, customs = customList) {
    let sum = 0;
    for (let n of qty) sum += n * price;
    for (let c of customs) sum += c.price;
    return sum;
}

// 全部有幾件（現成商品 + 客製蠟燭）
function getCount(qty = cart, customs = customList) {
    let count = customs.length;
    for (let n of qty) count += n;
    return count;
}

// 折扣：每 3 件算 1500，剩 2 件算 1100，剩 1 件照原價
function getDiscount(qty = cart) {
    let n = 0;
    for (let q of qty) n += q;

    let sale = Math.floor(n / 3) * promoThree;
    if (n % 3 == 2) sale += promoTwo;
    if (n % 3 == 1) sale += price;

    return n * price - sale;
}

function addToCart(id) {
    changeQty(id - 1, 1);
}

// 直接結帳：只結這次選的商品，不會動到購物車
function goCheckout(qty, customs) {
    sessionStorage.setItem("lueurBuyNow", JSON.stringify({ qty, customs }));
    location.href = "checkout.html?buy=now";
}

function buyProduct(id, n) {
    let qty = [0, 0, 0, 0, 0, 0];
    qty[id - 1] = n;
    goCheckout(qty, []);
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
                    <div class="buy-row">
                        <button class="btn green" onclick="addToCart(${i + 1})">加入購物車</button>
                        <button class="btn dark" onclick="buyProduct(${i + 1}, 1)">直接結帳</button>
                    </div>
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
    let discount = getDiscount();
    let count = getCount();

    $("subtotal").innerText = "NT$ " + subtotal;
    $("discount").innerText = "－NT$ " + discount;
    $("after").innerText = "NT$ " + (subtotal - discount);

    if (count >= freeCount) {
        $("free-text").innerText = "已達三件免運！";
        $("bar-fill").style.width = "100%";
    } else {
        $("free-text").innerText = "再買 " + (freeCount - count) + " 件就免運費";
        $("bar-fill").style.width = count / freeCount * 100 + "%";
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
