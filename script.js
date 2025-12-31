let input = document.getElementById("itemInput");
let list = document.getElementById("itemList");

input.addEventListener("keyup", function (e) {
    if (e.key === "Enter" && input.value !== "") {
        let li = document.createElement("li");
        li.innerHTML = input.value;
        list.appendChild(li);
        input.value = "";
    }
});
