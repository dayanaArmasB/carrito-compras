/* existen varios elementos con esta clase por ende se usa queryselectorAll*/
const botonesAgregar = document.querySelectorAll('.agregar-carrito');
/* existe solo un elemento con este id por ende se usa getElementByID*/
const listaCarrito = document.getElementById('lista-carrito');
/* existe solo un elemento con este id por ende se usa getElementByID*/
const totalTexto = document.getElementById('total');

/*Inicializa un arreglo vacío que almacenará los productos agregados al carrito.*/
let carrito = [];


/* “Recorre todos los botones de ‘Agregar al carrito’ y les asigna un evento click. */
botonesAgregar.forEach(boton => {
  /* Define la lógica a ejecutar cuando se hace clic en el botón. */
  boton.addEventListener('click', () => {
    /* “Obtiene el contenedor padre del botón, que representa el producto */
    const producto = boton.parentElement;
    /* “Obtiene el nombre y el precio del producto desde sus atributos data-*, convirtiendo el precio a número.” */
    const nombre = producto.dataset.nombre;
    const precio = Number(producto.dataset.precio);

    /* Verifica si el producto ya está en el carrito */
    const existente = carrito.find(item => item.nombre === nombre);

    /* Si el producto ya existe, incrementa su cantidad; de lo contrario, lo agrega al carrito con cantidad 1 */
    if (existente) {
      existente.cantidad++;
    } else {
      carrito.push({ nombre, precio, cantidad: 1 });
    }
    /* Actualiza la visualización del carrito (actualiza la interfaz y el total) */
    actualizarCarrito();
  });
});

/* Función para actualizar la visualización del carrito */
function actualizarCarrito() {
/* Limpia la lista actual del carrito */
  listaCarrito.innerHTML = '';
/* Recorre los elementos del carrito y crea un elemento de lista para cada uno */
  carrito.forEach(item => {
    /* Crea un elemento de lista y establece su contenido */
    const li = document.createElement('li');
    /* Establece el texto del elemento de lista con el nombre, cantidad y precio total del producto */
    li.textContent = `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;
    /* Agrega el elemento de lista a la lista del carrito en el DOM */
    listaCarrito.appendChild(li);
  });

  /* Calcula el total del carrito sumando el precio de cada producto multiplicado por su cantidad */
  const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
  /* Actualiza el texto del total en el DOM */
  /*“Crea un nuevo nodo <li> en el DOM y agrégalo dentro del <ul id="lista-carrito">.”*/
  totalTexto.textContent = `Total: $${total}`;
}
