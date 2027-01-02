// 商品選購頁：大圖 / 小格瀏覽
let shopList = document.getElementById("shopList");

function changeView(isSmall) {
    let buttons = document.getElementsByClassName("view-btn");
    buttons[0].className = isSmall ? "view-btn" : "view-btn active";
    buttons[1].className = isSmall ? "view-btn active" : "view-btn";

    shopList.classList.toggle("small", isSmall);
    document.getElementById("pager").classList.toggle("small", isSmall);
    showPageNumber(1);

    // 捲到商品區，一個畫面就能看完
    if (isSmall) document.querySelector(".view-bar").scrollIntoView();
}

// 手機的小格瀏覽一頁放 4 件（電腦版一次顯示 6 件）
function showPageNumber(page) {
    let cards = shopList.getElementsByClassName("product-card");

    for (let i = 0; i < cards.length; i++) {
        let cardPage = i < 4 ? 1 : 2;
        cards[i].classList.toggle("other-page", cardPage != page);
    }

    document.getElementById("pageText").innerText = page + " / 2";
}
