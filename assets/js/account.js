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
    showReviews();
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
    orders[email] = [
        { id: "DEMO001", date: "2026/12/24", status: "準備中", items: [{ id: 1, qty: 2 }], total: 1160 }
    ];
    saveData("lueurOrders", orders);

    let reviews = getData("lueurReviews");
    reviews[email] = [
        { id: 2, rating: 5, text: "（示範資料）這是一則範例評論。", date: "2026/12/20" }
    ];
    saveData("lueurReviews", reviews);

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

function showOrders() {
    let html = "";
    for (let o of getData("lueurOrders")[email]) {
        let items = o.items.map(item =>
            `<p>${safeText(item.name ?? titles[item.id - 1])} × ${item.qty}</p>`
        ).join("");

        html += `
            <div class="order">
                <h3>訂單 ${o.id}（${o.status}）</h3>
                <p>${o.date}</p>
                ${items}
                <p>合計 NT$ ${o.total}</p>
            </div>`;
    }
    $("orderList").innerHTML = html || "<p>目前還沒有訂單。</p>";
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
