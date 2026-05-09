export default function loadHome() {
    const content = document.getElementById("content")
    
    const homeWrapper = document.createElement('div');
    homeWrapper.classList.add('home-container');

    const heading = document.createElement('h1');
    heading.textContent = "Welcome to Restaurant";
    homeWrapper.appendChild(heading);

    const image = document.createElement('img');
    image.src ='';
    image.alt ='';
    image.style.width = '100%';
    homeWrapper.appendChild(image);

    const des = document.createElement('p');
    des.textContent = "We serve the finest food";
    homeWrapper.appendChild(des)

    content.appendChild(homeWrapper);




}


