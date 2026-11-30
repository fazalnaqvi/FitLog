// IIFE - runs when the page loads, same as in class
(function () {
    function Start() {
        console.log("FitLog started....");

        // finds all the red delete buttons
        let deleteButtons = document.querySelectorAll('.btn-danger');
        for (let button of deleteButtons) {
            // asks before deleting, if they press cancel the link doesnt go through
            button.addEventListener('click', (event) => {
                if (!confirm("Are you sure you want to delete this workout?")) {
                    event.preventDefault();
                }
            });
        }
    }
    window.addEventListener("load", Start);
})();
