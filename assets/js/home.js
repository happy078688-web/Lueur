function $(id) {
    return document.getElementById(id);
}

function loadData(key, empty) {
    return JSON.parse(localStorage.getItem(key)) ?? empty;
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getToday() {
    let d = new Date();
    return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate();
}

function getStars(score) {
    let n = Math.round(score);
    return "★".repeat(n) + "☆".repeat(5 - n);
}

function passwordOK(pw) {
    return pw.length >= 8 && /[a-z]/.test(pw.toLowerCase()) && /[0-9]/.test(pw);
}

let banners = [
    root + "assets/images/banner/1.webp",
    root + "assets/images/banner/2.webp",
    root + "assets/images/banner/3.webp",
    root + "assets/images/banner/4.webp",
    root + "assets/images/banner/5.webp",
    root + "assets/images/banner/6.webp"
];
let images = [
    root + "assets/images/1.webp",
    root + "assets/images/2.png",
    root + "assets/images/3.png",
    root + "assets/images/4.png",
    root + "assets/images/5.png",
    root + "assets/images/6.png"
];

let titles = [
    "月落枕邊",
    "晨光初沏",
    "雨落深林",
    "暮色玫瑰",
    "暖陽未央",
    "浮光白茶"
];

let english = [
    "Moonlit Dreams",
    "Morning Brew",
    "After the Rain",
    "Blush at Dusk",
    "Golden Afternoon",
    "Sea of Light"
];

let scents = [
    "薰衣草 × 洋甘菊",
    "柑橘 × 綠茶",
    "雪松 × 檀木",
    "玫瑰 × 白麝香",
    "香草 × 奶茶",
    "海鹽 × 白茶"
];

let descriptions = [
    "月光落在枕邊，晚風吹散白日未完的思緒。",
    "晨光穿過窗戶，茶香裡藏著一點柑橘的明亮。",
    "雨水沿著樹梢落下，空氣裡是濕潤的木頭香。",
    "黃昏將玫瑰染上暖色，靠近時，還有淡淡的餘香。",
    "午後的陽光陷進沙發，奶香慢慢填滿整個房間。",
    "水面泛起細碎的光，像海風裡飄來的一縷茶香。"
];

let current = 0;
let banner = $("bannerImg");

function showSlide(n) {
    current = n;
    banner.src = banners[n];
    banner.alt = titles[n];
    $("bannerTitle").textContent = titles[n];
    $("english").textContent = english[n];
    $("scent").textContent = scents[n];
    $("description").textContent = descriptions[n];

    let dots = document.getElementsByClassName("dot");
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = i == n ? "dot active" : "dot";
    }
}

function changeSlide(step) {
    showSlide((current + step + banners.length) % banners.length);
}

function nextSlide() {
    changeSlide(1);
}

if (banner) {
    setInterval(nextSlide, 5000);
}

let searchBox = $("search-box");
let searchInput = $("search-input");
let searchResult = $("search-result");

function openSearch() {
    if (searchBox.style.display == "block") {
        searchBox.style.display = "none";
        searchInput.value = "";
        searchResult.innerHTML = "";
    } else {
        searchBox.style.display = "block";
        searchInput.focus();
    }
}

function searchProduct() {
    let keyword = searchInput.value.trim().toLowerCase();
    searchResult.innerHTML = "";
    if (keyword == "") return;

    let result = "";
    for (let i = 0; i < titles.length; i++) {
        let id = i + 1;
        let name = english[i].toLowerCase();
        if (titles[i].includes(keyword) || name.includes(keyword) || scents[i].includes(keyword)) {
            result += `
                <div class="search-row">
                    <a class="search-item" href="${root}pages/product.html?id=${id}">
                        <img src="${images[i]}" alt="${titles[i]}">
                        <div>
                            <h3>${titles[i]}</h3>
                            <p>${scents[i]}</p>
                        </div>
                        <span>NT$ 580</span>
                    </a>
                    <button class="save" value="${id}" onclick="favorite(${id})">♡</button>
                </div>`;
        }
    }

    searchResult.innerHTML = result || '<p class="no-result">找不到符合的商品</p>';
    updateHearts();
}

let list = [];

function loadFavorites() {
    list = loadData("favorites", []);
    showFavorites();
}

function favorite(id) {
    let index = list.indexOf(id);
    if (index == -1) {
        list.push(id);
    } else {
        list.splice(index, 1);
    }
    saveData("favorites", list);
    showFavorites();
}

function updateHearts() {
    for (let btn of document.querySelectorAll(".heart, .save")) {
        let id = Number(btn.value);
        let saved = list.includes(id);
        btn.textContent = saved ? "♥" : "♡";
        btn.style.color = saved ? "#ac4848" : "#795438";
        btn.setAttribute("aria-label", (saved ? "取消收藏" : "收藏") + titles[id - 1]);
    }
}

function showFavorites() {
    let area = $("saved");
    if (!area) {
        updateHearts();
        return;
    }

    $("count").textContent = "共 " + list.length + " 件商品";
    $("empty").hidden = list.length > 0;

    let html = "";
    for (let id of list) {
        let n = id - 1;
        html += `
            <article class="product-card">
                <div class="product-image">
                    <a href="${root}pages/product.html?id=${id}">
                        <img src="${images[n]}" alt="${titles[n]}">
                    </a>
                    <button class="heart" value="${id}" onclick="favorite(${id})" title="取消收藏">♥</button>
                </div>
                <div class="product-info">
                    <h3>${titles[n]}</h3>
                    <span>NT$ 580</span>
                </div>
                <p class="product-english">${english[n]}</p>
                <p class="product-scent">${scents[n]}</p>
            </article>`;
    }
    area.innerHTML = html;
    updateHearts();
}

window.onpageshow = loadFavorites;
window.onstorage = loadFavorites;

function updateMemberLink() {
    $("member-link").href = root + (localStorage.getItem("lueurUser") ? "pages/account.html" : "pages/login.html");
}

updateMemberLink();
window.addEventListener("pageshow", updateMemberLink);
