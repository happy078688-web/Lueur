const tags = [
    "睡前放鬆・柔和寧靜",
    "讀書工作・清新明亮",
    "雨天獨處・沉穩自然",
    "浪漫約會・溫柔浪漫",
    "居家休息・溫暖舒適",
    "沐浴時光・乾淨清爽"
];

const questions = [
    {
        title: "你最想在什麼時候點起蠟燭？",
        options: [
            [0, "睡前", "讓一天慢慢收尾"],
            [1, "讀書或工作時", "需要專心的時刻"],
            [2, "下雨天獨處", "只想和自己待著"],
            [3, "約會的夜晚", "想留下一點心動"],
            [4, "在家休息時", "窩著什麼都不做"],
            [5, "沐浴時光", "把疲憊沖洗乾淨"]
        ]
    },
    {
        title: "哪一幅風景最吸引你？",
        options: [
            [2, "雨後的森林", "樹梢還滴著水"],
            [4, "灑進客廳的午後陽光", "沙發曬得暖暖的"],
            [0, "窗邊的月光", "夜風輕輕吹過"],
            [5, "波光粼粼的海面", "海風迎面而來"],
            [1, "清晨的窗台", "第一道光剛照進來"],
            [3, "黃昏的晚霞", "天空染成粉橘色"]
        ]
    },
    {
        title: "此刻的你，最需要哪一種感覺？",
        options: [
            [4, "溫暖舒適", "像被毛毯包住"],
            [3, "溫柔浪漫", "心裡有點甜"],
            [5, "乾淨清爽", "整個人煥然一新"],
            [1, "清新明亮", "打起精神出發"],
            [0, "柔和寧靜", "讓思緒停下來"],
            [2, "沉穩自然", "找回內心的安定"]
        ]
    },
    {
        title: "挑一杯陪伴你的飲品吧",
        options: [
            [1, "檸檬綠茶", "清爽帶一點酸"],
            [0, "洋甘菊花草茶", "淡淡的花香"],
            [3, "玫瑰氣泡飲", "粉紅色的小浪漫"],
            [2, "焙火烏龍", "沉穩回甘"],
            [5, "冷泡白茶", "清透解渴"],
            [4, "熱奶茶", "香甜濃郁"]
        ]
    },
    {
        title: "你希望房間裡飄著什麼味道？",
        options: [
            [5, "海風與茶香", "像剛洗好的白毛巾"],
            [2, "木質香", "像走進一座森林"],
            [4, "香草甜香", "像剛出爐的點心"],
            [0, "舒緩草本香", "像薰衣草花田"],
            [3, "花香與麝香", "像一束剛收到的花"],
            [1, "柑橘果香", "像剛剝開的橘子"]
        ]
    }
];

const related = [2, 5, 1, 4, 3, 0];

let index = 0;
let answers = [];

function showScreen(name) {
    $("startScreen").hidden = true;
    $("questionScreen").hidden = true;
    $("resultScreen").hidden = true;
    $(name).hidden = false;
}

function startQuiz() {
    index = 0;
    answers = [];
    showScreen("questionScreen");
    showQuestion();
}

function showQuestion() {
    let q = questions[index];

    $("questionNumber").textContent = "QUESTION " + (index + 1) + " / " + questions.length;
    $("progressBar").style.width = (index + 1) * 20 + "%";
    $("questionTitle").textContent = q.title;

    let html = "";
    for (let [id, text, note] of q.options) {
        html += `<button class="option" onclick="chooseOption(${id})">${text}<small>${note}</small></button>`;
    }
    $("optionList").innerHTML = html;
    $("backButton").hidden = index == 0;
}

function chooseOption(n) {
    answers[index] = n;
    index++;

    if (index < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function lastQuestion() {
    index--;
    showQuestion();
}

function showResult() {
    let score = [0, 0, 0, 0, 0, 0];
    for (let n of answers) {
        score[n] += 2;
        score[related[n]] += 1;
    }

    let best = answers[4];
    for (let i = 0; i < score.length; i++) {
        if (score[i] > score[best]) best = i;
    }

    $("resultImage").src = images[best];
    $("resultImage").alt = titles[best];
    $("resultTitle").textContent = titles[best];
    $("resultEnglish").textContent = english[best];
    $("resultScent").textContent = scents[best];
    $("resultDescription").textContent = descriptions[best];
    $("resultTags").textContent = tags[best];
    $("productLink").href = "product.html?id=" + (best + 1);

    showScreen("resultScreen");
}
