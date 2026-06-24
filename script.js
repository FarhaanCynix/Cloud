const searchInput =
    document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

let filter =
    searchInput.value.toLowerCase();

let products =
    document.querySelectorAll(".product-item");

products.forEach(function (product) {

let text =
    product.textContent.toLowerCase();

if (text.includes(filter)) {

product.style.display = "";

} 
else {

product.style.display = "none";

}

});
});