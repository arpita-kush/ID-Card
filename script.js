
// ======================================
// 1. LIVE ID CARD PREVIEW
// ======================================

const fields = [
    ["name", "previewName", "YOUR NAME"],
    ["idNumber", "previewId", "STU2026001"],
    ["college", "previewCollege", "YOUR INSTITUTION"],
    ["course", "previewCourse", "B.Tech CSE"],
    ["email", "previewEmail", "example@gmail.com"]
];

fields.forEach(([inputId, previewId, fallback]) => {

    document.getElementById(inputId).addEventListener("input", function() {

        document.getElementById(previewId).textContent =
            this.value.trim() || fallback;

    });

});


// ======================================
// 2. DATE PREVIEW
// ======================================

document.getElementById("validity").addEventListener("input", function() {

    const date = this.value;

    document.getElementById("previewValidity").textContent =
        date
        ? new Date(date + "T00:00:00").toLocaleDateString("en-GB")
        : "DD/MM/YYYY";

});


// ======================================
// 3. UPLOAD PROFILE PHOTO
// ======================================

document.getElementById("photo").addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image!");
        this.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image must be smaller than 5 MB!");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        document.getElementById("previewPhoto").src =
            event.target.result;

    };

    reader.readAsDataURL(file);

});


// ======================================
// 4. CHANGE ID CARD THEME
// ======================================

document.getElementById("theme").addEventListener("change", function() {

    const card = document.getElementById("idCard");

    card.classList.remove("pink", "blue", "dark");

    if (this.value !== "lavender") {
        card.classList.add(this.value);
    }

});


// ======================================
// 5. RESET ID CARD
// ======================================

document.getElementById("resetBtn").addEventListener("click", function() {

    document.getElementById("idForm").reset();

    fields.forEach(([inputId, previewId, fallback]) => {

        document.getElementById(previewId).textContent = fallback;

    });

    document.getElementById("previewValidity").textContent =
        "DD/MM/YYYY";

    document.getElementById("previewPhoto").src =
        "https://placehold.co/120x120?text=PHOTO";

    document.getElementById("idCard").classList.remove(
        "pink", "blue", "dark"
    );

});


// ======================================
// 6. DOWNLOAD ID CARD AS PNG
// ======================================

document.getElementById("downloadBtn").addEventListener("click", async function() {

    const card = document.getElementById("idCard");

    const button = this;

    // Check download library
    if (typeof window.html2canvas !== "function") {

        alert(
            "Download library could not load. Please check your internet connection and refresh the page."
        );

        return;
    }

    try {

        button.disabled = true;
        button.textContent = "Generating ID Card...";

        // Wait for uploaded photo to load
        const photo = document.getElementById("previewPhoto");

        if (!photo.complete || photo.naturalWidth === 0) {
            await new Promise((resolve, reject) => {
                photo.onload = resolve;
                photo.onerror = reject;
            });
        }

        // Convert ID card into image
        const canvas = await window.html2canvas(card, {

            scale: 3,
            useCORS: true,
            backgroundColor: null,
            logging: false

        });

        // Create download link
        const link = document.createElement("a");

        link.download = "My-ID-Card.png";

        link.href = canvas.toDataURL("image/png");

        document.body.appendChild(link);

        link.click();

        link.remove();

        button.textContent = "Downloaded Successfully! ✓";

    }

    catch (error) {

        console.error("Download Error:", error);

        alert("Unable to download ID card. Please try again.");

        button.textContent = "⬇ Download ID Card";

    }

    finally {

        button.disabled = false;

        setTimeout(() => {
            button.textContent = "⬇ Download ID Card";
        }, 2500);

    }

});
