const main_body = document.querySelector('body');
let colors = [
    "lightblue",
    "lightgreen",
    "lightyellow",
    "lightpink",
    "lavender",
    "peachpuff",
    "mintcream",
    "honeydew",
    "aliceblue",
    "beige"
];

function effect(e) {
    console.log(e.clientX, e.clientY);

    let newElement = document.createElement('div');
    newElement.id = 'circle';
    newElement.style.top = `${e.clientY - 20}px`;
    newElement.style.left = `${e.clientX - 20}px`;
    newElement.style.backgroundColor = colors[Math.floor(Math.random() * 10)];
    newElement.innerText = "Hi";

    main_body.append(newElement);

    setTimeout(() => {
        newElement.remove()
    }, 5000)
};

let isRunning = false;

main_body.addEventListener("click", (e) => {
    if (isRunning) return;

    isRunning = true;
    effect(e);
    count = 2;
    let interval = setInterval(() => {
        effect(e);
        count++;

        if (count === 5) {
            clearInterval(interval); // stop after 5 times
            isRunning = false;
        }
    }, 250);
})