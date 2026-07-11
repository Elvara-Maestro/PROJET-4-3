const sidebar = document.querySelector(".sidebar");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
    sidebar.classList.toggle("close");
});

document.addEventListener("keydown", (e) => {

    if (e.key === "d") {
        document.body.classList.toggle("dark");
    }

});