const menuIcon = document.querySelector(".menu-icon");
const closeIcon = document.querySelector(".close-icon");
const ulContainer = document.querySelector(".ul-container");

menuIcon.addEventListener("click", (e) => {
    closeIcon.classList.replace("hide", "show");
    menuIcon.classList.add("hide")

    ulContainer.classList.add("active-flex")
});

closeIcon.addEventListener("click", (e) => {
    menuIcon.classList.replace("hide", "show");
    closeIcon.classList.add("hide")

    ulContainer.classList.remove("active-flex")
});

function errorMsg() {
    const goBtn = document.querySelector(".go-btn");
    const input = document.querySelector("#input");
    const errorMsg = document.querySelector(".error");

    goBtn.addEventListener("click", (e) => {
        e.preventDefault();

        if (input.value === "" || input.value.includes("@") === false) {
            errorMsg.classList.replace("hide", "show");
            errorMsg.classList.add("orange")
        }
    })
}

errorMsg()