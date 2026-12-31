let sampleReviews = [
    [
        { name: "裕蓉", score: 5, text: "睡前點薰衣草的味道很放鬆。" },
        { name: "羽絨", score: 4, text: "香味溫和，希望可以再濃一點。" }
    ],
    [
        { name: "宥均", score: 5, text: "柑橘和綠茶很清爽，適合早上看書時點。" },
        { name: "右腳", score: 5, text: "味道乾淨不甜膩，很喜歡。" }
    ],
    [
        { name: "瑢瑄", score: 4, text: "木質香很沉穩，像下雨後的森林。" },
        { name: "亮盈", score: 3, text: "喜歡包裝，但木頭味對我來說有點重。" }
    ],
    [
        { name: "Nina", score: 5, text: "玫瑰香很自然，拿來送禮很適合。" },
        { name: "小劉", score: 4, text: "房間聞起來很舒服，花香偏明顯。" }
    ],
    [
        { name: "小陳", score: 4, text: "奶茶香很溫暖，冬天點剛剛好。" },
        { name: "Eric", score: 3, text: "甜味比我想像中多一些。" }
    ],
    [
        { name: "Sunny", score: 5, text: "海鹽白茶很清新，夏天也不會悶。" },
        { name: "小林", score: 4, text: "淡淡的很耐聞，大房間會稍微不夠香。" }
    ]
];

function getAverage(list) {
    let sum = 0;
    for (let r of list) sum += r.score;
    return (sum / list.length).toFixed(1);
}

//以下部分有使用AI工具輔助
function showReviews() {
    let list = sampleReviews[current];
    let avg = getAverage(list);

    $("averageStars").innerText = getStars(avg);
    $("averageText").innerText = avg + " / 5（" + list.length + " 則評論）";

    let box = $("reviewList");
    box.innerHTML = "";

    for (let r of list) {
        let item = document.createElement("div");
        item.className = "review";

        let title = document.createElement("h4");
        title.innerText = r.name + "　" + getStars(r.score);

        let text = document.createElement("p");
        text.innerText = r.text;

        item.append(title, text);
        box.appendChild(item);
    }
}

function addReview() {
    let name = $("reviewName").value.trim();
    let score = Number($("reviewScore").value);
    let text = $("reviewText").value.trim();

    if (!name || !score || !text) {
        alert("請填寫暱稱、評分和評論內容");
        return;
    }

    sampleReviews[current].push({ name, score, text });
    saveReview(name, score, text);

    $("reviewName").value = "";
    $("reviewScore").value = "";
    $("reviewText").value = "";

    showReviews();
}

function loadMemberReviews() {
    let data = loadData("lueurReviews", {});

    for (let m of loadData("lueurMembers", [])) {
        for (let r of (data[m.email] ?? []).reverse()) {
            sampleReviews[r.id - 1].push({ name: r.name ?? m.name, score: r.rating, text: r.text });
        }
    }
}

function saveReview(name, rating, text) {
    let email = localStorage.getItem("lueurUser");
    if (!email) return;

    let data = loadData("lueurReviews", {});
    data[email] ??= [];
    data[email].unshift({ id: current + 1, name, rating, text, date: getToday() });
    saveData("lueurReviews", data);
}

loadMemberReviews();

if ($("reviewList")) {
    showReviews();
} else {
    sampleReviews.forEach((list, i) => {
        let avg = getAverage(list);
        $("score" + (i + 1)).innerText = getStars(avg) + " " + avg + "（" + list.length + "）";
    });
}
