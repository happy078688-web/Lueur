// 優惠活動彈窗（首頁、商品選購、商品細節頁使用）
// data-root 是回到網站根目錄的路徑
let popupRoot = document.currentScript.dataset.root;

document.body.insertAdjacentHTML("beforeend", `
    <div class="popup" id="popup">
        <div class="popup-box">
            <button class="popup-close" onclick="closePopup()" aria-label="關閉">✕</button>
            <img src="${popupRoot}assets/images/巴黎左岸晨光中的 Lueur 香氛蠟燭.png" alt="巴黎左岸晨光中的 Lueur 香氛蠟燭">
            <h2>限定優惠活動</h2>
            <p>現成商品任選 <strong>兩件 NT$ 1100</strong></p>
            <p>任選 <strong>三件 NT$ 1500</strong></p>
            <p><strong>三件即享免運</strong></p>
            <a href="${popupRoot}pages/products.html" class="btn brown" onclick="closePopup()">立即選購</a>
        </div>
    </div>
`);

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
