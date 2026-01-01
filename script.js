const btn = document.getElementById('btn');
const result = document.getElementById('result');

// ★ここに「おみくじの結果」と「コメント」のリストを作ります
const omikujiList = [
    { 
        unsei: "祝　特大うんこ　祝", 
        color: "#a0522d", // 茶色
        comment: "快便の一年" 
    },
    { 
        unsei: "バナナうんこ", 
        color: "#ff8c00", // オレンジ
        comment: "健康な一年" 
    },
    { 
        unsei: "緑うんこ", 
        color: "#2e8b57", // 緑色
        comment: "暴飲暴食に注意" 
    },
    { 
        unsei: "黒うんこ", 
        color: "#000000", // 黒
        comment: "すぐに病院に行け" 
    },    
    { 
        unsei: "下痢うんこ", 
        color: "#daa520", // 白
        comment: "アイス食べ過ぎ" 
    },
    { 
        unsei: "コロコロうんこ", 
        color: "#4b0082", // インディゴ
        comment: "水分を取れ" 
    },
　　{ 
        unsei: "出そうで出ないうんこ", 
        color: "#6495ed", // インディゴ
        comment: "焦らずゆっくり" 
    },
    { 
        unsei: "便秘", 
        color: "#800080", // 紫
        comment: "きのこを食べるべし" 
    }
];

btn.addEventListener('click', function() {
    
    // 0からリストの数までのランダムな数字を作る
    const randomNum = Math.floor(Math.random() * omikujiList.length);
    
    // 選ばれた結果（箱）を1つ取り出す
    const selected = omikujiList[randomNum];

    // 画面に表示する（HTMLタグを使って2行にする）
    // 1行目：運勢（大きく色付きで）
    // 2行目：コメント（小さく黒文字で）
    result.innerHTML = `
        <div style="font-size: 60px; color: ${selected.color}; margin-bottom: 10px;">
            ${selected.unsei}
        </div>
        <div style="font-size: 18px; color: #333;">
            ${selected.comment}
        </div>
    `;
});