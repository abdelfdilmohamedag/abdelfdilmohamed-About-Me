function toggleDropdown() {
    document.getElementById("myDropdown").classList.toggle("show");
}

// إخفاء القائمة إذا ضغطت في أي مكان خارجها أو على أي عنصر داخلها
window.onclick = function (event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (let i = 0; i < dropdowns.length; i++) {
            dropdowns[i].classList.remove('show');
        }
    }
};

// إخفاء القائمة عند الضغط على أي عنصر داخلها
document.addEventListener('DOMContentLoaded', function () {
    var dropdownItems = document.querySelectorAll('.dropdown-content a');
    dropdownItems.forEach(function(item) {
        item.addEventListener('click', function() {
            document.getElementById("myDropdown").classList.remove("show");
        });
    });
});