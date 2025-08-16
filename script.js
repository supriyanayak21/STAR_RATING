
let stars = document.getElementsByClassName("star");
let output = document.getElementById("output");
function rating(n) {
    remove();
    for (let i = 0; i < n; i++) {
        if (n == 1) text = "one";
        else if (n == 2) text = "two";
        else if (n == 3) text = "three";
        else if (n == 4) text = "four";
        else if (n == 5) text = "five";
        stars[i].className = "star " + text;
        console.log(stars[i].className);
    }
    output.innerText = "Rating is: " + n + "/5";
}
function remove() {
    let i = 0;
    while (i < 5) {
        stars[i].className = "star";
        i++;
    }
}