// Cake animation is handled entirely by CSS.
// Show "Happy Birthday" text shortly after the cake plate appears (4.2s).
// The cake then rises at 5.8s carrying the text with it.

window.onload = function () {
    setTimeout(function () {
        var hbLabel = document.getElementById('hbLabel');
        if (hbLabel) hbLabel.classList.add('visible');
    }, 4200);
};
