const qrContainer = document.getElementById("qrContainer");

const qrCode = new QRCodeStyling({
    width: 1024,
    height: 1024,
    data: "",
    image: "",
    dotsOptions: {
        color: "#000",
        type: "square"
    },
    cornersSquareOptions: {
        type: "square"
    },
    backgroundOptions: {
        color: "#fff"
    },
    imageOptions: {
        crossOrigin: "anonymous",
        margin: 5,
        imageSize: 0.5
    },
    qrOptions: {
        errorCorrectionLevel: "H"
    }
});

qrCode.append(qrContainer);

document.getElementById("generateBtn").addEventListener("click", () => {
    const url = document.getElementById("urlInput").value;
    const dotsStyle = document.getElementById("dotsStyle").value;
    const cornersStyle = document.getElementById("cornersStyle").value;
    const logoInput = document.getElementById("logoInput");

    if (!url) {
        alert("Ingresa una URL");
        return;
    }

    let logoUrl = "";
    if (logoInput.files.length > 0) {
        logoUrl = URL.createObjectURL(logoInput.files[0]);
    }

    qrCode.update({
        data: url,
        image: logoUrl,
        dotsOptions: {
            type: dotsStyle
        },
        cornersSquareOptions: {
            type: cornersStyle
        }
    });
});

document.getElementById("downloadPng").addEventListener("click", () => {
    qrCode.download({ name: "qr", extension: "png" });
});

document.getElementById("downloadSvg").addEventListener("click", () => {
    qrCode.download({ name: "qr", extension: "svg" });
});
