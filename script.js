const messages = [
    "นา แน่ใจเอออออออออ",
    "เอาดีดีดีดีดีดีดีดีีดีดีด",
    "ให้คิดใหม่ๆๆๆๆๆๆ",
    "นาาาาาาาาาาาาาาาาาาาา",
    "งอนนะเอ่าๆๆๆๆๆๆๆๆๆๆ",
    "ยังอีกกกกกกกกนาาาาาาาาาาาาคิดดีๆๆๆๆๆๆๆ",
    "เสียใจน๊ะเอ่าาาาาา",
    "นาค้าบบบบบบโฟคจาเสียใจน๊ะ",
    "ก้ดัยย",
    "หึี้ยยยยยยยยยยนาาาาาาาาาาาาาาาาาาาาาาา"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}