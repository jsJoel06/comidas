const nav = [{
    imagen: '/css/img/com.jpeg'
},
{
    imagen: '/css/img/images.jpeg'
}]

const  navContainer = document.getElementById('container-nav');


const imgElement = document.createElement('img');
imgElement.className = 'nav-img';
imgElement.src = nav[0].imagen;
navContainer.appendChild(imgElement);

let index = 0;

setInterval(() => {
    index = (index + 1) % nav.length;
    imgElement.src = nav[index].imagen;
}, 3000);
