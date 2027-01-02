// 訂單進度的四個步驟
let steps = ["訂單成立", "準備中", "運送中", "訂單完成"];
let orderStatus = "全部";

let members = loadData("lueurMembers", []);
let user = members.find(m => m.email == localStorage.getItem("lueurUser"));
let email = user ? user.email : "";

if (user) {
    showCenter();
} else if (location.hash == "#preview") {
    preview();
} else {
    $("guest").style.display = "block";
}

function showCenter() {
    $("guest").style.display = "none";
    $("center").style.display = "block";

    $("hello").innerText = user.name + "，歡迎回來";
    $("name").value = user.name;
    $("email").value = user.email;
    $("phone").value = user.phone;
    if (user.address != undefined) $("address").value = user.address;

    $("reviewProduct").innerHTML +=
        titles.map((t, i) => `<option value="${i + 1}">${t}</option>`).join("");

    showOrders();
    showMyFavorites();
    claimWorks();
    showWorks();
    showReviews();

    if (location.hash == "#works") showPage(3);
}

function getData(key) {
    let data = loadData(key, {});
    data[email] ??= [];
    return data;
}

function preview() {
    user = { name: "示範會員", email: "demo@example.com", phone: "0912345678", password: "demo1234" };
    email = user.email;

    let orders = getData("lueurOrders");
    // 示範訂單
    let info = { name: "示範會員", phone: "0912345678", email: "demo@example.com",
        delivery: "宅配到府", address: "示範路 1 號", payment: "信用卡" };
    orders[email] = [
        { ...info, id: "DEMO003", date: "2026/12/30", status: "準備中",
            items: [{ id: 1, qty: 2, price: 580 }],
            subtotal: 1160, discount: 60, shipping: 100, total: 1200, note: "請幫我包裝成禮物" },
        { ...info, id: "DEMO002", date: "2026/12/27", status: "運送中",
            items: [{ id: 2, qty: 1, price: 580 }, { id: 3, qty: 1, price: 580 }, { id: 6, qty: 1, price: 580 }],
            subtotal: 1740, discount: 240, shipping: 0, total: 1500, note: "" },
        { ...info, id: "DEMO001", date: "2026/12/24", status: "訂單完成",
            items: [{ id: 4, qty: 1, price: 580 }],
            subtotal: 580, discount: 0, shipping: 60, total: 640, delivery: "超商取貨",
            address: "示範超商門市", payment: "貨到／取貨付款", note: "" }
    ];
    saveData("lueurOrders", orders);

    let reviews = getData("lueurReviews");
    reviews[email] = [
        { id: 2, rating: 5, text: "（示範資料）這是一則範例評論。", date: "2026/12/20" }
    ];
    saveData("lueurReviews", reviews);

    let works = getData("lueurWorks");
    works[email] = [...(works.guest ?? []), {
        image: "../assets/images/amber.png",
        cup: "琥珀玻璃",
        text: "For You",
        textSize: 3.2,
        font: "斜體",
        scent: "木質調",
        match: "雪松",
        size: "150g",
        price: 1020,
        date: "2026/12/22"
    }];
    saveData("lueurWorks", works);

    showCenter();
}

function showPage(n) {
    let pages = document.getElementsByClassName("page");
    let tabs = document.getElementsByClassName("tab");

    for (let i = 0; i < pages.length; i++) {
        pages[i].style.display = i == n ? "block" : "none";
        tabs[i].className = i == n ? "tab active" : "tab";
    }
}

function saveProfile() {
    let name = $("name").value.trim();
    let phone = $("phone").value.trim();
    let msg = $("profileMessage");

    if (!name) {
        msg.innerText = "請輸入姓名";
    } else if (phone.length != 10) {
        msg.innerText = "手機號碼應為 10 碼";
    } else {
        user.name = name;
        user.phone = phone;
        user.address = $("address").value.trim();
        saveData("lueurMembers", members);

        $("hello").innerText = name + "，歡迎回來";
        msg.innerText = "資料已儲存";
    }
}

function filterOrders(button, status) {
    document.querySelector(".filter.active").className = "filter";
    button.className = "filter active";
    orderStatus = status;
    showOrders();
}

// 畫出進度線，走過的步驟加上 done
function getProgress(status) {
    let now = steps.indexOf(status);
    let html = "";

    for (let i = 0; i < steps.length; i++) {
        html += `<li class="${i <= now ? "done" : ""}">${steps[i]}</li>`;
    }

    return `<ol class="progress">${html}</ol>`;
}

// 舊訂單沒有的資料顯示「未紀錄」
function showValue(value) {
    if (value === undefined) return "未紀錄";
    return safeText(String(value)) || "無";
}

function showMoney(value) {
    if (value === undefined) return "未紀錄";
    return "NT$ " + value;
}

function getOrderItems(items) {
    let html = "";

    for (let item of items) {
        let image = item.id ? `<img src="${images[item.id - 1]}" alt="">` : "";
        let name = item.name ?? titles[item.id - 1];
        let money = item.price === undefined ? "" : "NT$ " + item.price * item.qty;

        html += `
            <div class="order-item">
                ${image}
                <p>${safeText(name)} × ${item.qty}</p>
                <span>${money}</span>
            </div>`;
    }

    return html;
}

function showOrders() {
    let orders = getData("lueurOrders")[email];
    let html = "";

    for (let i = 0; i < orders.length; i++) {
        let o = orders[i];
        if (orderStatus != "全部" && o.status != orderStatus) continue;

        let next = o.status == "訂單完成" ? "" :
            `<button class="text-button" onclick="nextStatus(${i})">示範：更新到下一個狀態</button>`;

        html += `
            <div class="order">
                <h3>訂單 ${o.id}<span class="badge">${o.status}</span></h3>
                <p>${o.date}　實付 NT$ ${o.total}</p>
                ${getProgress(o.status)}

                <details>
                    <summary>查看明細</summary>
                    ${getOrderItems(o.items)}
                    <p class="row">商品小計<span>${showMoney(o.subtotal)}</span></p>
                    <p class="row">折扣<span>${o.discount === undefined ? "未紀錄" : "－NT$ " + o.discount}</span></p>
                    <p class="row">運費<span>${showMoney(o.shipping)}</span></p>
                    <p class="row pay">實付金額<span>NT$ ${o.total}</span></p>
                    <p class="row">收件人<span>${showValue(o.name)}</span></p>
                    <p class="row">手機<span>${showValue(o.phone)}</span></p>
                    <p class="row">Email<span>${showValue(o.email)}</span></p>
                    <p class="row">配送<span>${showValue(o.delivery)}</span></p>
                    <p class="row">地址／門市<span>${showValue(o.address)}</span></p>
                    <p class="row">付款<span>${showValue(o.payment)}</span></p>
                    <p class="row">備註<span>${showValue(o.note)}</span></p>
                </details>
                ${next}
            </div>`;
    }

    $("orderList").innerHTML = html || "<p>這個分類目前沒有訂單。</p>";
}

// 課堂示範用：真正的網站要由商家後台更新狀態
function nextStatus(n) {
    let data = getData("lueurOrders");
    let order = data[email][n];
    order.status = steps[steps.indexOf(order.status) + 1];
    saveData("lueurOrders", data);
    showOrders();
}

function showMyFavorites() {
    loadFavorites();

    let html = "";
    for (let id of list) {
        let n = id - 1;
        html += `
            <div class="favorite">
                <a href="product.html?id=${id}"><img src="${images[n]}" alt="${titles[n]}"></a>
                <h3>${titles[n]}</h3>
                <p>NT$ 580</p>
                <button class="text-button" onclick="removeFavorite(${id})">取消收藏</button>
            </div>`;
    }
    $("favoriteList").innerHTML = html || "<p>還沒有收藏的商品。</p>";
}

function removeFavorite(id) {
    favorite(id);
    showMyFavorites();
}

window.addEventListener("pageshow", showMyFavorites);

// 未登入時儲存的作品，登入後歸到這位會員名下
function claimWorks() {
    if (email != localStorage.getItem("lueurUser")) return;

    let data = getData("lueurWorks");
    if (!data.guest) return;

    data[email] = [...data.guest, ...data[email]];
    delete data.guest;
    saveData("lueurWorks", data);
}

function showWorks() {
    let html = "";
    getData("lueurWorks")[email].forEach((w, i) => {
        let family = w.font == "打字機" ? "monospace" : "Georgia, serif";
        let style = w.font == "斜體" ? "italic" : "normal";

        html += `
            <div class="work">
                <div class="work-image">
                    <img src="${w.image}" alt="${w.cup}客製蠟燭">
                    <span style="font-family: ${family}; font-style: ${style}; font-size: ${w.textSize}cqw">${safeText(w.text)}</span>
                </div>
                <h3>${w.scent} × ${w.match}</h3>
                <p>${w.cup}／${w.size}</p>
                <p>標籤：${safeText(w.text.trim() || "無")}（${w.font}）</p>
                <p>NT$ ${w.price}</p>
                <p class="work-date">${w.date} 儲存</p>
                <button class="text-button" onclick="removeWork(${i})">刪除</button>
            </div>`;
    });
    $("workList").innerHTML = html ||
        `<p>還沒有儲存的作品。<a href="custom.html" class="text-button">去客製一款蠟燭</a></p>`;
}

function removeWork(n) {
    if (!confirm("要刪除這個作品嗎？")) return;

    let data = getData("lueurWorks");
    data[email].splice(n, 1);
    saveData("lueurWorks", data);
    showWorks();
}

window.addEventListener("pageshow", showWorks);

function showReviews() {
    let reviews = getData("lueurReviews")[email];
    let html = "";
    let total = 0;

    reviews.forEach((r, i) => {
        total += r.rating;
        html += `
            <div class="order">
                <h3>${titles[r.id - 1]}</h3>
                <p class="stars">${getStars(r.rating)}</p>
                <p class="review-text">${safeText(r.text).replaceAll("\n", "<br>")}</p>
                <p>${r.date}</p>
                <button class="text-button" onclick="removeReview(${i})">刪除</button>
            </div>`;
    });

    if (html) {
        let avg = (total / reviews.length).toFixed(1);
        html = `<p>共 ${reviews.length} 則評價，平均 ${avg} 顆星</p>` + html;
    }
    $("reviewList").innerHTML = html || "<p>還沒有評價紀錄。</p>";
}

function addReview() {
    let text = $("reviewText").value.trim();
    let msg = $("reviewMessage");

    if (!text) {
        msg.innerText = "請輸入評論內容";
        return;
    }

    let data = getData("lueurReviews");
    data[email].unshift({
        id: Number($("reviewProduct").value),
        rating: Number($("reviewRating").value),
        text,
        date: getToday()
    });
    saveData("lueurReviews", data);

    $("reviewText").value = "";
    msg.innerText = "評價已送出";
    showReviews();
}

function removeReview(n) {
    let data = getData("lueurReviews");
    data[email].splice(n, 1);
    saveData("lueurReviews", data);

    $("reviewMessage").innerText = "評價已刪除";
    showReviews();
}

function changePassword() {
    let newPw = $("newPassword").value;
    let msg = $("passwordMessage");

    if ($("oldPassword").value != user.password) {
        msg.innerText = "目前密碼不正確";
    } else if (!passwordOK(newPw)) {
        msg.innerText = "新密碼至少 8 個字元，需含英文與數字";
    } else if (newPw != $("checkPassword").value) {
        msg.innerText = "兩次輸入的密碼不一致";
    } else {
        user.password = newPw;
        saveData("lueurMembers", members);
        msg.innerText = "密碼已更新";
    }
}

function logout() {
    localStorage.removeItem("lueurUser");
    location.href = "login.html";
}
