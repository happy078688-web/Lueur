let quantity = 1;

//商品細節頁使用AI輔助
function showProduct() {
    let id = Number(location.search.split("=")[1]);
    if (id >= 1 && id <= titles.length) {
        current = id - 1;
    }

    $("detailImg").src = images[current];
    $("detailImg").alt = titles[current];
    $("detailName").innerText = titles[current];
    $("detailEnglish").innerText = english[current];
    $("detailScent").innerText = scents[current];
    $("detailDescription").innerText = descriptions[current];
}

function changeQuantity(n) {
    quantity = Math.min(10, Math.max(1, quantity + n));
    $("quantity").innerText = quantity;
    $("total").innerText = price * quantity;
}

function addCart() {
    if (cart[current] + quantity > 10) {
        alert("每款最多 10 個，購物車裡已經有 " + cart[current] + " 個");
        return;
    }

    changeQty(current, quantity);
    alert("已將「" + titles[current] + "」" + quantity + " 個加入購物車");
}

function buyNow() {
    buyProduct(current + 1, quantity);
}

showProduct();
