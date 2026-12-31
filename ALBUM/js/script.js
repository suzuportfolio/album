/*ページ移動処理*/

/*すべての次へボタンを取得*/
const nextButtons = document.querySelectorAll(".next-btn");
/*各ボタンにクリックイベント設定*/
nextButtons.forEach((button) => {
    button.addEventListener("click", () => {
        /*htmlのdata-nextに書かれた移動先ID取得*/
        const nextPageId = button.dataset.next;
        /*移動先ページ取得*/
        const nextPage = document.getElementById(nextPageId);
        /*移動先が存在するときだけスクロール*/
        if (nextPage) {
            /*指定したページの先頭まで移動*/
            nextPage.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});    
/*写真拡大*/
const photos = document.querySelectorAll(".photo");
/*拡大表示用の要素を取得*/
const photoModal = document.getElementById("photomodal");
const modalImage = document.getElementById("modalImage");
const closeButton = document.querySelector(".close-btn");
/*各写真クリックイベント設定*/
photos.forEach((photo) => {
    photo.addEventListener("click", () => {
        /*タッチされた写真を取得*/
        const image = photo.querySelector("img");
        /*画像ある場合だけ拡大*/
        if (image) {
            /*拡大表示用の画像に同じ写真を設定*/
            modalImage.src = image.src;
            /*モーダル表示*/
            photoModal.hidden = false;
        }
    });
});
/*閉じるボタン押したら元の画面*/
closeButton.addEventListener("click", () => {
    photoModal.hidden = true;
});