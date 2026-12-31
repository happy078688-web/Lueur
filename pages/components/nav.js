// 每個頁面共用的導覽列與搜尋框
// root：回到網站根目錄的路徑（index.html 為空字串，pages 內的頁面為 "../"）
let navScript = document.currentScript;
let root = navScript.dataset.root;

navScript.insertAdjacentHTML("beforebegin", `
    <header>
        <a href="${root}index.html">
            <img class="logo" src="${root}assets/images/logo.webp" alt="微光">
        </a>
        <nav>
            <a href="${root}pages/products.html">現成商品<span>Products</span></a>
            <a href="${root}pages/custom.html">客製蠟燭<span>Customize</span></a>
            <a href="${root}pages/quiz.html">香氛測驗<span>Scent Quiz</span></a>
            <a href="${root}index.html#about">關於我們<span>About Us</span></a>
            <a href="#contact">聯絡我們<span>Contact</span></a>
        </nav>
        <div class="nav-right">
            <button class="search-btn" onclick="openSearch()">搜尋</button>
            <a href="${root}pages/login.html" id="member-link">會員</a>
            <a href="${root}pages/favorite.html">收藏</a>
            <a href="${root}pages/cart.html">購物車 <span id="cart-count">0</span></a>
        </div>
    </header>

    <div id="search-box">
        <div class="search-area">
            <input type="text"
                   id="search-input"
                   placeholder="請輸入商品名稱或香調"
                   oninput="searchProduct()">
            <button onclick="searchProduct()">搜尋</button>
            <button onclick="openSearch()">✕</button>
        </div>
        <div id="search-result"></div>
    </div>
`);

// 標示目前所在的選單項目
if (navScript.dataset.current) {
    document.querySelector(`header a[href$="/${navScript.dataset.current}"]`).setAttribute("aria-current", "page");
}
