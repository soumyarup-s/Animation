const main_body = document.querySelector('body');
let colors = [
  "#7bcfec", 
  "#82dde9", 
  "#86e9e9", 
  "#8bedbb", 
  "#7ff273", 
  "#F0F8FF", 
  "#7c7cf3", 
  "#f5a0f5", 
  "#f4f488", 
  "#eeca5f", 
  "#eec79d", 
  "#FFFACD", 
  "#f9b07c", 
  "#FDF5E6", 
  "#78e8b0", 
  "#a2f1a2", 
  "#cdcdf4", 
  "#ffc0d5", 
  "#ee9c93", 
  "#fa9999e9", 
  "#FFC0CB", 
  "#FFDAB9", 
  "#f6d297", 
  "#FFE4B5", 
  "#FFF8DC", 
  "#FAEBD7",  
  "#FFEBCD",  
  "#ebebdc", 
  "#fbe7a2",  
  "#8cccfa"  
];
function effect(e) {
    console.log(e.clientX, e.clientY);

    let newElement = document.createElement('div');
    newElement.id = 'circle';
    newElement.style.top = `${e.clientY - 20}px`;
    newElement.style.left = `${e.clientX - 20}px`;
    newElement.style.backgroundColor = colors[Math.floor(Math.random() * 30)];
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