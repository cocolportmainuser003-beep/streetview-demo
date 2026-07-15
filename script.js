document.addEventListener("DOMContentLoaded", () => {
  const pressArea = document.getElementById("long-press-area");
  const navBtn = document.getElementById("navigation-btn");
  const indicator = document.getElementById("press-indicator");
  
  let pressTimer = null;
  const requireTime = 750; // 長押しと判定する時間（750ミリ秒 = 0.75秒）

  // 長押し開始時の処理
  const startPress = (e) => {
    // すでにボタンが表示されている場合は何もしない
    if (navBtn.classList.contains("show")) return;

    // 視覚的エフェクト（インジケーター）を起動
    indicator.classList.add("active");

    // タイマーをセット
    pressTimer = setTimeout(() => {
      // 規定時間押し続けたらボタンを表示
      navBtn.classList.add("show");
      indicator.classList.remove("active");
    }, requireTime);
  };

  // 途中で指やマウスが離れた・動いた場合のキャンセル処理
  const cancelPress = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
    indicator.classList.remove("active");
  };

  // --- イベントの登録 (スマホ & PC両対応) ---

  // スマートフォン（タッチパネル）対応
  pressArea.addEventListener("touchstart", startPress, { passive: true });
  pressArea.addEventListener("touchend", cancelPress);
  pressArea.addEventListener("touchmove", cancelPress); // 指がスライドした時もキャンセル

  // PC（マウス操作）対応
  pressArea.addEventListener("mousedown", startPress);
  pressArea.addEventListener("mouseup", cancelPress);
  pressArea.addEventListener("mouseleave", cancelPress); // マウスがエリア外に出たとき

  // ボタンがタップされたらその後の伝播を防ぐ
  navBtn.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // 画面のどこかを普通に一瞬タップすると、浮かび上がったボタンが閉じる仕様
  document.addEventListener("click", () => {
    if (navBtn.classList.contains("show")) {
      navBtn.classList.remove("show");
    }
  });
});