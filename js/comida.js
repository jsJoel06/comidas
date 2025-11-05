const comidas = [{
  imagen: '/css/img/comida.jpeg',
  nombre: 'Humburgesa',
  precio: 'Precio: 200$'
},
{
    imagen: '/css/img/Burrito.jpeg',
    nombre: 'Burrito con Quezo',
    precio: 'Precio: 300$'
},
{
    imagen: '/css/img/hotdog.jpeg',
    nombre: 'Hot Dog',
    precio: 'Precio: 250$'
},
{
    imagen: '/css/img/BurritoCarne.jpeg',
    nombre: 'Hot Dog',
    precio: 'Precio: 450$'
},
{
    imagen: '/css/img/food.jpeg',
    nombre: 'Completo',
    precio: 'Precio: 750$'
},
{
    imagen: '/css/img/BurritoCarne.jpeg',
    nombre: 'Hot Dog',
    precio: 'Precio: 450$'
},
];

const container = document.getElementById('comidas-container');

comidas.forEach(comida => { 
  const card = document.createElement('div');
  card.className = 'container-card';

  card.innerHTML = `
    <img class="container-subcomida" src="${comida.imagen}" alt="${comida.nombre}">
    <div class="card-texto">
      <p>${comida.nombre}</p>
      <p>${comida.precio}</p>
    </div>
  `;

  container.appendChild(card);
});
