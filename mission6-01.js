//const API_KEY =  →削除済み

// 感情ごとの一言と検索ワード
const emotionMap = {
  "楽しみ": {
    msg: "その気持ち大事に！",
    get query() {
      const queries = [
        "happy upbeat music",
        "cheerful instrumental",
        "enjoyable music"

      ];
      return queries[Math.floor(Math.random() * queries.length)];
    }
  },
  "嫌気": {
    msg: "無理しないでね",
    get query() {
      const queries = [
        "relaxing lo-fi music",
        "soft lo-fi beats",
        "lofi chill beats",
        "chill music to relax",
        "calm music for burnout"
      ];
      return queries[Math.floor(Math.random() * queries.length)];
    }
  },
  "悲しみ": {
    msg: "お疲れ様です",
    get query() {
      const queries = [
        "healing piano music",
        "emotional instrumental music",
        "comforting music for sadness",
      ];
      return queries[Math.floor(Math.random() * queries.length)];
    }
  },
  "怒り": {
    msg: "深呼吸して落ち着こう",
    get query() {
      const queries = [
        "calm music for anger management",
        "relaxing meditation music",
        "breathing exercise background music",
        "deep ambient chill music"
      ];
      return queries[Math.floor(Math.random() * queries.length)];
    }
  },
  "恐れ": {
    msg: "きっと乗り越えられるよ",
    get query() {
      const queries = [
        "peaceful music for anxiety",
        "anxiety relief background music",
        "kind music",
        "calming ambient sleep music"
      ];
      return queries[Math.floor(Math.random() * queries.length)];
    }
  }
};


//癒しの画像リスト
const healingImage = [
  "images/iyasi1.jpg",
  "images/iyasi2.jpg",
  "images/iyasi3.jpg",
  "images/iyasi4.jpg",
  "images/iyasi5.jpg",
  "images/iyasi6.jpg"
];

//キャラクター名言リスト
const quotes = [
  "人生とは、自分を見つけることではない。人生とは、自分を創ることである。",
  "なりたかった自分になるのに遅すぎるということはない",
  "虹を見たければ、ちょっとやそっとの雨は我慢しなくちゃ",
  "人生は公平ではない。そのことに慣れよう",
  "幸せになることに躊躇してはいけない。",
  "あなたの人生を代わりに生きてくれる人はいないわ。",
  "速度を上げるばかりが、人生ではない",
  "人間はその人の思考の産物にすぎない。人は思っている通りになる。",
  "自分の生きる人生を愛せ。自分の愛する人生を生きろ。"
];

// ボタンクリック時の処理
window.handleEmotion = function(emotion) {
  const data = emotionMap[emotion];
   const query = data.query;

  // 一言メッセージを表示（DOM追加）
  document.getElementById("message").textContent = data.msg;

  // ランダムな名言を表示
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quote").textContent = quote;

  //背景画像をランダムに表示
  const img = healingImage[Math.floor(Math.random() * healingImage.length)];
  document.body.style.backgroundImage = `url(${img})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";

  // Cookieに保存（1日有効）
  document.cookie = `lastEmotion=${emotion}; max-age=86400; path=/`;

  // YouTube API呼び出し
const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&videoEmbeddable=true&maxResults=1&key=${API_KEY}`;




  fetch(url)
    .then(res => res.json())
    .then(json => {
      console.log(json);
      const resultsDiv = document.getElementById("results");
      resultsDiv.innerHTML = ""; // 前の結果を削除（DOM削除）

      json.items.forEach(item => {
        const videoId = item.id.videoId;
        const iframe = document.createElement("iframe");
        iframe.width = "300";
        iframe.height = "200";
        iframe.src = `https://www.youtube.com/embed/${videoId}`;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.setAttribute("allowfullscreen", ""); // 全画面許可も追加推奨
        resultsDiv.appendChild(iframe);
      });
    })
    .catch(err => {
      console.error("YouTube API error:", err);
    });
}

// ページ読み込み時にCookieを確認して前回の感情を再表示
window.onload = () => {
  const match = document.cookie.match(/lastEmotion=([^;]+)/);
  if (match) {
    handleEmotion(match[1]);
  }
};
