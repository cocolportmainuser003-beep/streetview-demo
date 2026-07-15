// ==========================================
// 1. 地図・目的地検索の制御 (旧 app.js の中身)
// ==========================================

const map = L.map('map', {
  tap: false,
  trackResize: true
}).setView([35.1709, 136.8815], 13);

// 📌 1. 最初に見えているイラスト地図 (OpenStreetMap)
const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  zIndex: 1 // 手前に配置
}).addTo(map);

// 📌 2. 裏に仕込んでおく国土地理院の航空写真 (最初は見えない状態にする)
const satelliteLayer = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/ort/{z}/{x}/{y}.jpg', {
  attribution: '&copy; <a href="https://maps.gsi.go.jp/development/ichiran.html">国土地理院</a>',
  maxZoom: 18,
  opacity: 0, // 最初は完全に透明（見えない状態）
  zIndex: 2 // イラスト地図より上に重ねる準備
}).addTo(map);

// 目的地の位置情報（緯度・経度）
const destinationCoords = [35.1612, 136.9061]; // 若宮大通公園 ゲートボール場
const destinationName = "若宮大通公園 ゲートボール場";

// 吹き出し（Popup）の中身
const popupContent = `
  <div style="text-align: center; font-family: sans-serif;">
    <strong style="font-size: 14px; display: block; margin-bottom: 5px;">${destinationName}</strong>
    <button onclick="selectDestination()" style="
      padding: 4px 10px; 
      font-size: 12px; 
      cursor: pointer; 
      border: 1px solid #999; 
      border-radius: 3px; 
      background: #f0f0f0;
    ">ここを選択</button>
  </div>
`;

// 地図にピンを立てて、吹き出しを最初から開いておく
const marker = L.marker(destinationCoords).addTo(map)
  .bindPopup(popupContent)
  .openPopup();

// 目的地のテキストを表示するエリア
const placesDiv = document.getElementById('places');
if (placesDiv) {
  placesDiv.innerHTML = `<strong>目的地:</strong> ${destinationName}`;
}

// 📌 「ここを選択」または触れた時の処理
function selectDestination() {
  // 1. 吹き出しの枠を取得して、極太レインボー＆虹色シャドウをONにする（これは即座に発動）
  const popupWrapper = document.querySelector('.leaflet-popup-content-wrapper');
  if (popupWrapper) {
    popupWrapper.classList.add('active-rainbow');
  }

  // 2. 地図を目的地へふわっとズームインさせる（1.5秒かけて移動）
  map.flyTo(destinationCoords, 17, {
    animate: true,
    duration: 1.5 // 1.5秒かけて移動
  });

  // 3. ズーム完了（1.5秒）＋2秒待機（合計3.5秒後）に航空写真へフェードイン開始
  setTimeout(() => {
    let opacity = 0;
    const fadeInterval = setInterval(() => {
      opacity += 0.05;
      satelliteLayer.setOpacity(opacity);
      
      if (opacity >= 1) {
        clearInterval(fadeInterval); // 航空写真への切り替えが完了！
        // 📌【ここがご希望のポイント！】3.5秒待って元のフェードが終わったこの瞬間に、初めてGoogle航空写真レイヤーを作成して地図に追加します
        const googleLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
          attribution: '&copy; <a href="https://maps.google.com/">Google Maps</a>',
          maxZoom: 20,
          opacity: 0, // レイヤー追加の瞬間はまだ透明（見えない状態）
          zIndex: 3   // さらに上に重ねる
        }).addTo(map);

        // ここから新しく追加したGoogleレイヤーのフェードイン用アニメーションタイマーを開始
        let currentOpacity = 0;
        const googleFadeInterval = setInterval(() => {
          currentOpacity += 0.05;
          googleLayer.setOpacity(currentOpacity);
          
          if (currentOpacity >= 1) {
            clearInterval(googleFadeInterval); // Google航空写真へのフェードイン切り替えが完了！
          }
        }, 50);

        // // 📌【ここを新規追加！】航空写真に切り替わった瞬間、Googleマップへ切り替える
        // const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destinationName)}&query_place_id=ChIJW2u5Z5B2A2ARz8qX8X8z8X8`;
        // 📌 2. 【ご希望の修正】satelliteLayer にGoogleマップのURLを直接代入します
        // 📌 2. 裏に仕込んでおくGoogleの航空写真 (最初は見えない状態にする)
         
        // // スムーズに新しいタブでGoogleマップを開きます
        // window.open(googleMapsUrl, '_blank');
        // // 📌【ここを新規追加！】航空写真に切り替わった瞬間、Googleマップへ切り替える
        // const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destinationName)}&query_place_id=ChIJW2u5Z5B2A2ARz8qX8X8z8X8`;
        // 📌 2. 【ご希望の修正】satelliteLayer にGoogleマップのURLを直接代入します
        // 📌 2. 裏に仕込んでおくGoogleの航空写真 (最初は見えない状態にする)
         
         // // スムーズに新しいタブでGoogleマップを開きます
        // window.open(googleMapsUrl, '_blank');
      }
    }, 50); // 約1秒かけてフェードイン
  }, 3500); 
}

// 📌 クリック不要！乗せるだけ・触るだけで100%発動する処理
function setupHoverAction() {
  const popupWrapper = document.querySelector('.leaflet-popup-content-wrapper');
  if (popupWrapper) {
    popupWrapper.style.cursor = 'pointer';

    popupWrapper.addEventListener('mouseenter', function() {
      selectDestination();
    }, { once: true });

    popupWrapper.addEventListener('touchstart', function(e) {
      e.preventDefault();
      selectDestination();
    }, { passive: false });
  }
}

map.on('popupopen', function () {
  setTimeout(setupHoverAction, 100);
});

setTimeout(setupHoverAction, 500);

function startRoute() {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${destinationCoords[0]},${destinationCoords[1]}`;
  window.open(url, '_blank');
}