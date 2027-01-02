let cupImages = ["../assets/images/frosted.png", "../assets/images/amber.png", "../assets/images/ceramic.png"];
let cupNames = ["霧面玻璃", "琥珀玻璃", "陶瓷杯"];

let cup = $("cup");
let words = $("words");
let message = $("message");
let hint = $("hint");

function getSelected(group) {
    return document.querySelector("#" + group + " .selected");
}

function selectOption(btn) {
    getSelected(btn.parentElement.id).className = "option-btn";
    btn.className = "option-btn selected";
    resetInfo(btn);
    updatePrice();
}

function showInfo(btn) {
    let box = $(btn.parentElement.id + "Info");
    if (box) box.innerText = btn.dataset.info;
}

function resetInfo(btn) {
    showInfo(getSelected(btn.parentElement.id));
}

function updatePrice() {
    let scent = getSelected("group2");
    let glass = getSelected("group3");
    let size = getSelected("group5");

    $("totalPrice").innerText =
        Number(size.dataset.price) + Number(glass.dataset.price) + Number(scent.dataset.price);

    $("summary").innerText = [
        getSelected("group1").innerText,
        scent.innerText,
        glass.innerText.split(" (")[0],
        size.innerText
    ].join("／");
}

function saveWork() {
    if (hint.textContent) {
        alert("請先修正標籤文字");
        return;
    }

    // 有登入就存到會員名下，沒登入先存在 guest，登入後會自動移過去
    let email = localStorage.getItem("lueurUser");
    let owner = email || "guest";

    let works = loadData("lueurWorks", {});
    works[owner] ??= [];
    works[owner].unshift({
        image: cup.getAttribute("src"),
        cup: cup.alt,
        text: words.textContent,
        // 文字大小佔圖片寬度的百分比，會員中心才能照比例顯示
        textSize: parseFloat(words.style.fontSize) / cup.width * 100,
        font: getSelected("fontGroup").innerText,
        scent: getSelected("group1").innerText,
        match: getSelected("group2").innerText,
        size: getSelected("group5").innerText,
        price: Number($("totalPrice").innerText),
        date: getToday()
    });
    saveData("lueurWorks", works);

    if (email) {
        if (confirm("作品已儲存！要前往「我的作品」查看嗎？")) location.href = "account.html#works";
    } else {
        if (confirm("作品已儲存！登入後就能在會員中心的「我的作品」查看，要前往登入嗎？")) location.href = "login.html";
    }
}

function getCustomItem() {
    return {
        detail: $("summary").innerText +
            "／標籤：" + (words.textContent.trim() || "無") +
            "／字體：" + getSelected("fontGroup").innerText,
        image: cup.getAttribute("src"),
        price: Number($("totalPrice").innerText)
    };
}

function addCart() {
    if (hint.textContent) {
        alert("請先修正標籤文字");
        return;
    }

    addCustom(getCustomItem());
    alert("已將客製蠟燭加入購物車");
}

function buyNow() {
    if (hint.textContent) {
        alert("請先修正標籤文字");
        return;
    }

    goCheckout([0, 0, 0, 0, 0, 0], [getCustomItem()]);
}

function changeCup(n) {
    cup.src = cupImages[n];
    cup.alt = cupNames[n];
}

function changeFont(n) {
    words.style.fontFamily = n == 1 ? "monospace" : "Georgia, serif";
    words.style.fontStyle = n == 2 ? "italic" : "normal";
    fitText();
}

function showText() {
    let text = message.value;
    $("letterCount").textContent = text.length + " / 14";

    if (/[^ -~]/.test(text)) {
        hint.textContent = "請使用英文、數字或半形標點。";
        words.textContent = "";
        return;
    }

    hint.textContent = "";
    words.textContent = text;
    fitText();
}

function fitText() {
    let size = cup.width * 0.032;
    let limit = cup.width * 0.20;
    words.style.fontSize = size + "px";

    if (words.offsetWidth > limit) {
        words.style.fontSize = size * limit / words.offsetWidth + "px";
    }
}

window.addEventListener("resize", fitText);
cup.addEventListener("load", fitText);

showText();
updatePrice();
showInfo(getSelected("group1"));
showInfo(getSelected("group2"));
