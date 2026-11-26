// check for applicationCache
if (window.applicationCache) {
    window.applicationCache.addEventListener("progress", cache_progress, false);
    window.applicationCache.oncached = function (e) { finished_caching(); };
    window.applicationCache.onupdateready = function (e) { finished_caching(); };
} else {
    console.warn("This browser does not support applicationCache!");
}

function cache_progress(e) {
    var Percent = (Math.round(e.loaded / e.total * 100));
    document.title = "Caching " + " " + Percent + "%";
}
function finished_caching() {
    // display checkmark
    document.title = "\u2713";
    setTimeout(function () {
        location.reload();
    }, 2000);
}