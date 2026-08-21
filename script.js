const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {
        const response = await fetch("http://localhost:3000/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            contactForm.reset();
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to send message. Please try again.");
    }
});