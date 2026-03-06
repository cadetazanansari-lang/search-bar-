const googlesearchinput = document.getElementById("googlesearch")
const anchortag = document.getElementById("anchortag")
anchortag.onclick = function () {
    const value = googlesearchinput.value;
    anchortag.href = 'https://www.google.com/search?q=' + value
}