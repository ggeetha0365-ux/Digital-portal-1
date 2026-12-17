// UPI Guide Function

function showGuide(type) {

    let message = "";

    if (type === "gpay") {

        message =
        "Google Pay Guide: Open Google Pay. " +
        "Choose a contact or scan a QR code. " +
        "Enter the amount and check the receiver. " +
        "Enter your UPI PIN only inside the official " +
        "payment app to authorize a payment.";

    }

    else if (type === "phonepe") {

        message =
        "PhonePe Guide: Open PhonePe. " +
        "Choose Send Money or Scan QR. " +
        "Check the receiver details and amount. " +
        "Authorize the payment using your UPI PIN.";

    }

    else if (type === "paytm") {

        message =
        "Paytm Guide: Open Paytm. " +
        "Select the required payment option. " +
        "Check the details before confirming.";

    }

    document.getElementById(type).innerHTML =
    message;

}


// Read Aloud Function

function readWelcome() {

    let text =
    "Welcome to Digital Help Portal. " +
    "Learn technology easily and safely.";

    let speech = new SpeechSynthesisUtterance(text);

    speechSynthesis.speak(speech);

}


// Search Function

function searchTopic() {

    let topic =
    document.getElementById("search").value.toLowerCase();

    let result =
    document.getElementById("searchResult");

    if (topic.includes("upi") ||
        topic.includes("google pay") ||
        topic.includes("phonepe")) {

        result.innerHTML =
        "Visit our UPI Guide section to learn payments.";

    }

    else if (topic.includes("instagram") ||
             topic.includes("whatsapp") ||
             topic.includes("facebook")) {

        result.innerHTML =
        "Visit our Social Media section to learn.";

    }

    else if (topic.includes("app")) {

        result.innerHTML =
        "Visit our Mobile Apps section.";

    }

    else {

        result.innerHTML =
        "Sorry! Topic not found. Please try another topic.";

    }

}