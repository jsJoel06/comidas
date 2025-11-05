const combo = [{
  imagen: '/css/img/combo1.jpeg',
  nombre: 'Combo de Humburgesa',
  precio: '1000$'
},
{
  imagen: '/css/img/combo2.jpeg',
  nombre: 'Combo de Humburgesa , papas fritas y coca cola',
  precio: '1100$'
},
{
  imagen: '/css/img/combo3.jpeg',
  nombre: 'Combo de Humburgesa  Alas fritas',
  precio: '950$'
},
{
  imagen: '/css/img/combo4.jpeg',
  nombre: 'Deliciosas Humburgesas',
  precio: '900$'
},
{
  imagen: '/css/img/combo5.jpeg',
  nombre: 'Pizzas',
  precio: '800$'
},
{
  imagen: '/css/img/combo6.jpeg',
  nombre: 'Humburgesa',
  precio: '825$'
}
]

const Combocontainer = document.getElementById('combo-container');

combo.forEach(item => {
  const card = document.createElement('div');
  card.className = 'container-card';

  card.innerHTML = `
    <img class="container-subcomida" src="${item.imagen}" alt="${item.nombre}">
    <div class="card-texto">
      <p>${item.nombre}</p>
      <p>${item.precio}</p>
    </div>
  `;

  Combocontainer.appendChild(card);
});