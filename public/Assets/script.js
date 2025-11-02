document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formulario');
  const tbody = document.querySelector('#tabla-canciones tbody');

  let editando = false;
  let idEditando = null;

  const cargarCanciones = async () => {
    const res = await fetch('/canciones');
    const canciones = await res.json();
    tbody.innerHTML = '';

    canciones.forEach(c => {
      tbody.innerHTML += `
        <tr>
          <td>${c.titulo}</td>
          <td>${c.artista}</td>
          <td>${c.genero}</td>
          <td class="acciones">
            <button onclick="editarCancion(${c.id}, '${c.titulo}', '${c.artista}', '${c.genero}')">✏️</button>
            <button onclick="eliminarCancion(${c.id})">🗑️</button>
          </td>
        </tr>`;
    });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const datos = Object.fromEntries(formData.entries());

    if (!datos.titulo || !datos.artista || !datos.genero) return;

    if (editando) {
      await fetch(`/canciones/${idEditando}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });
      editando = false;
      idEditando = null;
      form.querySelector('button').textContent = 'Agregar';
    } else {
      await fetch('/canciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });
    }

    form.reset();
    cargarCanciones();
  });

  window.eliminarCancion = async (id) => {
    await fetch(`/canciones/${id}`, {
      method: 'DELETE'
    });
    cargarCanciones();
  };

  window.editarCancion = (id, titulo, artista, genero) => {
    document.querySelector('input[name="titulo"]').value = titulo;
    document.querySelector('input[name="artista"]').value = artista;
    document.querySelector('select[name="genero"]').value = genero;

    editando = true;
    idEditando = id;
    form.querySelector('button').textContent = 'Guardar Cambios';
  };

  cargarCanciones();
});
