document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const mobile = document.getElementById("mobile").value;
    const agree = document.getElementById("agree").checked;

    if (!/^[6-9]\d{9}$/.test(mobile)) {
        alert("Please enter a valid 10-digit Indian mobile number.");
        return;
    }

    if (!agree) {
        alert("You must agree to the Terms and Privacy Policy.");
        return;
    }

    alert("OTP sent successfully!");
});
