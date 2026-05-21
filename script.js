// Smooth Scroll Navigation

document.addEventListener("click", function(e){

    if(e.target.tagName === "A"){

        e.preventDefault();

        const target = document.querySelector(
            e.target.getAttribute("href")
        );

        target.scrollIntoView({
            behavior:"smooth"
        });
    }
});

// Contact Form Message

const form = document.querySelector(".contact-form");

if(form){

    form.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Message Sent Successfully!");

        form.reset();
    });
}