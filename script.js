const input = document.getElementById("qrText");
const button = document.getElementById("generateBtn");
const qrCode = document.getElementById("qrCode");

button.addEventListener("click", function () {

    const text = input.value;

    qrCode.innerHTML = "";

    new QRCode(qrCode, {
        text: text,
        width: 200,
        height: 200
    });

});