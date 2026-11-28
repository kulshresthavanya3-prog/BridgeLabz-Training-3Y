
// 1. Hide specific banners
$("#hideBtn").click(function() {
    $("#banner1").hide();
});

// 2. Show hidden banners
$("#showBtn").click(function() {
    $(".banner").show();
});

// 3. Slide Up
$("#upBtn").click(function() {
    $(".banner:visible").slideUp();
});

// 4. Slide Down
$("#downBtn").click(function() {
    $(".banner").slideDown();
});

// 5. Fade Out
$("#fadeOutBtn").click(function() {
    $(".banner:visible").fadeOut();
});

// 6. Fade In
$("#fadeInBtn").click(function() {
    $(".banner:hidden").fadeIn();
});

// 7. Automatically rotate banners every 5 seconds
let current = 0;

let banners = $(".banner");

banners.hide();
banners.eq(current).fadeIn();

setInterval(function() {

    banners.eq(current).fadeOut(500);

    current = (current + 1) % banners.length;

    banners.eq(current).fadeIn(500);

}, 5000);
