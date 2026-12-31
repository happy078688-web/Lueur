let members = loadData("lueurMembers", []);

function findMember(email) {
    return members.find(m => m.email == email);
}

function switchTab(isLogin, img, title, en, text) {
    $("loginForm").style.display = isLogin ? "block" : "none";
    $("registerForm").style.display = isLogin ? "none" : "block";
    $("loginTab").className = isLogin ? "tab active" : "tab";
    $("registerTab").className = isLogin ? "tab" : "tab active";

    $("memberImg").src = img;
    $("photoTitle").innerText = title;
    $("photoEnglish").innerText = en;
    $("photoText").innerText = text;
    $("message").innerText = "";
}

function showLogin() {
    switchTab(true, "../assets/images/5.png", "歡迎回來", "Welcome Home", "點一盞燭光，回到熟悉的香氣裡。");
}

function showRegister() {
    switchTab(false, "../assets/images/2.png", "初次相遇", "Nice to Meet You", "留下你的名字，讓微光記得你喜歡的味道。");
}

function togglePassword(id, btn) {
    let input = $(id);
    let hidden = input.type == "password";
    input.type = hidden ? "text" : "password";
    btn.innerText = hidden ? "隱藏" : "顯示";
}

function register() {
    let name = $("name").value.trim();
    let email = $("email").value.trim().toLowerCase();
    let phone = $("phone").value.trim();
    let password = $("password").value;
    let msg = $("message");

    if (!name) {
        msg.innerText = "請輸入姓名";
    } else if (email.indexOf("@") < 1 || !email.includes(".")) {
        msg.innerText = "請輸入正確的電子信箱";
    } else if (findMember(email)) {
        msg.innerText = "這個信箱已經註冊過，請直接登入";
    } else if (!/^09\d{8}$/.test(phone)) {
        msg.innerText = "請輸入 09 開頭的 10 碼手機號碼";
    } else if (!passwordOK(password)) {
        msg.innerText = "密碼至少 8 個字元，需含英文與數字";
    } else if (password != $("confirm").value) {
        msg.innerText = "兩次輸入的密碼不一致";
    } else {
        members.push({ name, email, phone, password, news: $("news").checked });
        saveData("lueurMembers", members);

        showLogin();
        $("loginEmail").value = email;
        msg.innerText = "帳號建立完成，請輸入密碼登入。";
    }
}

function login() {
    let email = $("loginEmail").value.trim().toLowerCase();
    let member = findMember(email);

    if (!member || member.password != $("loginPassword").value) {
        $("message").innerText = "信箱或密碼錯誤，請再試一次";
        return;
    }

    if ($("remember").checked) {
        localStorage.setItem("lueurRemember", email);
    } else {
        localStorage.removeItem("lueurRemember");
    }

    localStorage.setItem("lueurUser", email);
    location.href = "account.html";
}

function showWelcome(member) {
    $("loginForm").style.display = "none";
    $("registerForm").style.display = "none";
    $("tabs").style.display = "none";
    $("welcome").style.display = "block";
    $("message").innerText = "";

    $("welcomeName").innerText = member.name + "，歡迎回來";
    $("welcomeEmail").innerText = member.email;
}

function logout() {
    localStorage.removeItem("lueurUser");
    location.href = "login.html";
}

if (location.hash == "#register") showRegister();

let remembered = localStorage.getItem("lueurRemember");
if (remembered) {
    $("loginEmail").value = remembered;
    $("remember").checked = true;
}

let user = findMember(localStorage.getItem("lueurUser"));
if (user) showWelcome(user);
