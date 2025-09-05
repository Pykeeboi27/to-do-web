// Show error alert at the top, auto-dismiss after 2.5s, mobile-friendly
function showError(message) {
        var alertHtml = `
        <div class="alert alert-danger d-flex align-items-center position-fixed w-100 top-0 start-0 z-3" style="max-width: 100vw; border-radius: 0; padding: 1rem 1.5rem; font-size: 1.1rem; box-shadow: 0 2px 8px rgba(0,0,0,0.12);" role="alert">
            <svg class="bi flex-shrink-0 me-2" role="img" aria-label="Danger:" style="width: 1.5em; height: 1.5em;">
                <use xlink:href="#exclamation-triangle-fill"/>
            </svg>
            <div class="flex-grow-1 text-center" style="word-break: break-word;">${message}</div>
        </div>
        `;
        $(".alert-danger").remove();
        $("body").prepend(alertHtml);
        setTimeout(function() {
                $(".alert-danger").fadeOut(400, function() { $(this).remove(); });
        }, 2500);
}

$("#submit").on("click", function(){
    var inputValue = $('#taskInput').val();

    if (inputValue.trim() === ""){
        showError("Task cannot be empty.");
    }
    else{
        $("#taskContainer").append(
            `
            <div id="task" class="card my-2">
                <div class="row align-items-center px-3 py-2">
                    <div class="col">
                        <p class="m-0">`+ inputValue +`</p>
                    </div>
                    <div class="col-auto">
                        <button id="done" type="button" class="btn btn-primary">Done</button>
                    </div>
                </div>
            <div>
            `

        );
        $('#taskInput').val("");
    }
});

$(document).on("click", "#done", function() {
    $(this).closest(".card").remove();
});

$(function() {
    $('#themeToggle').on('click', function() {
        var html = document.documentElement;
        var currentTheme = html.getAttribute('data-bs-theme');
        var newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-bs-theme', newTheme);
    });
});




