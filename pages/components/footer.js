// 每個頁面共用的頁尾
document.currentScript.insertAdjacentHTML("beforebegin", `
    <footer id="contact">
        <div class="footer-content">
            <h2>聯絡我們</h2>
            <div>
                <h3>客服信箱</h3>
                <p>hello@lueur.example</p>
            </div>
            <div>
                <h3>客服專線</h3>
                <p>03-265-0520</p>
            </div>
            <div>
                <h3>人工客服時間</h3>
                <p>週一至週五 10:00－18:00</p>
                <p>例假日及國定假日休息</p>
            </div>
            <a href="#top">回到頂部 ↑</a>
        </div>
        <p class="copyright">
            Copyright © 2026 Lueur 微光 All Rights Reserved.
        </p>
    </footer>
`);
