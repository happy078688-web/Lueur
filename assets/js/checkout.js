let shipping = 0;

function showSummary() {
    let html = "";
    for (let i = 0; i < cart.length; i++) {
        if (cart[i] > 0) {
            html += `<p class="row">${titles[i]} × ${cart[i]}<span>NT$ ${cart[i] * price}</span></p>`;
        }
    }
    for (let c of customList) {
        html += `<p class="row">客製蠟燭 × 1<span>NT$ ${c.price}</span></p>`;
    }

    let subtotal = getSubtotal();
    if (subtotal >= freeShip) {
        shipping = 0;
    } else {
        shipping = $("home").checked ? 100 : 60;
    }

    $("summary-list").innerHTML = html;
    $("subtotal").innerText = "NT$ " + subtotal;
    $("shipping").innerText = "NT$ " + shipping;
    $("total").innerText = "NT$ " + (subtotal + shipping);
}

function changeOption() {
    $("address-label").innerText = $("home").checked ? "收件地址" : "超商名稱及門市（例如：7-ELEVEN 中正門市）";
    $("card-area").style.display = $("card").checked ? "block" : "none";
    showSummary();
}

function getValue(id) {
    return $(id).value.trim();
}

function saveOrder() {
    let email = localStorage.getItem("lueurUser");
    if (!email) return;

    let items = [];
    for (let i = 0; i < cart.length; i++) {
        if (cart[i] > 0) items.push({ id: i + 1, qty: cart[i] });
    }
    for (let c of customList) {
        items.push({ name: "客製蠟燭（" + c.detail + "）", qty: 1 });
    }

    let orders = loadData("lueurOrders", {});
    orders[email] ??= [];
    orders[email].unshift({
        id: "LU" + String(orders[email].length + 1).padStart(3, "0"),
        date: getToday(),
        status: "準備中",
        items,
        total: getSubtotal() + shipping
    });
    saveData("lueurOrders", orders);
}

function checkForm() {
    if (!getValue("name")) return "請輸入姓名";
    if (!/^09\d{8}$/.test(getValue("phone"))) return "請輸入 09 開頭的 10 碼手機號碼";
    if (!getValue("email").includes("@")) return "請輸入正確的 Email";
    if (!getValue("address")) return "請輸入收件地址或取貨門市";

    if ($("card").checked) {
        if (!/^\d{16}$/.test(getValue("card-number"))) return "請輸入 16 碼卡號";
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(getValue("card-date"))) return "有效期限格式為 MM/YY";
        if (!/^\d{3}$/.test(getValue("card-code"))) return "請輸入 3 碼安全碼";
    }
    return "";
}

function submitOrder() {
    let error = checkForm();
    if (error) {
        alert(error);
        return;
    }

    $("done-text").innerText =
        getValue("name") + "，謝謝你的訂購！訂單金額 NT$ " + (getSubtotal() + shipping);
    saveOrder();

    cart = [0, 0, 0, 0, 0, 0];
    customList = [];
    saveCart();

    $("checkout-area").style.display = "none";
    $("done-area").style.display = "block";
    window.scrollTo(0, 0);
}

function openCheckout() {
    if ($("done-area").style.display == "block") return;

    let empty = getSubtotal() == 0;
    $("checkout-area").style.display = empty ? "none" : "flex";
    $("empty-area").style.display = empty ? "block" : "none";
    if (!empty) changeOption();
}

openCheckout();
window.addEventListener("pageshow", openCheckout);
window.addEventListener("storage", openCheckout);
