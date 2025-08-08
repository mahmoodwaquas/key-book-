document.addEventListener("DOMContentLoaded", function () {
    // Selection popup box, overlay, and add-popup button
    var popupoverlay = document.querySelector(".popup-overlay");
    var popupbox = document.querySelector(".popup-box");
    var addpopupbutton = document.getElementById("add-popup-button");

    // Show popup when Add button is clicked
    if (addpopupbutton) {
        addpopupbutton.addEventListener("click", function () {
            popupoverlay.style.display = "block";
            popupbox.style.display = "block";
        });
    }

    // Cancel button
    var cancelpopup = document.getElementById("cancel-popup");
    if (cancelpopup) {
        cancelpopup.addEventListener("click", function (event) {
            event.preventDefault();
            popupoverlay.style.display = "none";
            popupbox.style.display = "none";
        });
    } else {
        console.error("❌ cancel-popup button not found.");
    }

    // Add Book
    var addbook = document.getElementById("add-book");
    var container = document.querySelector(".container");
    var booktitleinput = document.getElementById("book-title-input");
    var bookauthorinput = document.getElementById("book-author-input");
    var bookdescriptioninput = document.getElementById("book-description-input");

    if (addbook) {
        addbook.addEventListener("click", function (event) {
            event.preventDefault();

            var div = document.createElement("div");
            div.setAttribute("class", "book-container");

            div.innerHTML = `
                <h1>${booktitleinput.value}</h1>
                <h3>${bookauthorinput.value}</h3>
                <p>${bookdescriptioninput.value}</p>
                          <button onclick="Deletebook(event)">Delete</button>
`;

            container.append(div);

            // Clear input fields
            booktitleinput.value = "";
            bookauthorinput.value = "";
            bookdescriptioninput.value = "";

            // Hide popup
            popupoverlay.style.display = "none";
            popupbox.style.display = "none";
        });
    } else {
        console.error("❌ add-book button not found.");
    }
})

function Deletebook(event) {
    event.target.parentElement.remove();
}

