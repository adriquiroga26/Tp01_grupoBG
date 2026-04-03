// //CONSIGNA 1
 const fs = require('fs');
const url = 'https://thronesapi.com/api/v2/Characters';

//CONSIGNA 1-a
async function personajesCompleto() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const characters = await response.json();
    console.log('Personajes recuperados:', characters);
    return characters;
  } catch (error) {
    console.error('Error al recuperar personajes:', error);
    throw error;
  }
}
personajesCompleto();


//CONSIGNA 1-b (SIMULADA)
async function agregarPersonaje(personaje) {
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(personaje)
    });

    if (!resp.ok) {
      return personaje;
    }

    const data = await resp.json();
    return data;

  } catch (error) {
    return personaje; 
  }
}

// Nuevo personaje
const nuevo = {
  id: 53,
  firstName: "Luwin",
  lastName: "Maester",
  fullName: "Maester Luwin",
  title: "Maester of Winterfell",
  family: "House Stark",
  image: "maester-luwin.jpg",
  imageUrl: "https://thronesapi.com/assets/images/maester-luwin.jpg"
};


async function mostrarNuevo() {
  const agregado = await agregarPersonaje(nuevo);

  console.log('Personaje agregado en simulación');

  console.log(agregado);
}

mostrarNuevo();


//CONSIGNA 1-c - Buscar un personaje por ID
async function buscarPersonaje(id) {
  try {
    const response = await fetch(`${url}/${id}`, {
        method: 'GET'
    });

    if (!response.ok) {
      throw new Error(`Personaje no encontrado (ID: ${id})`);
    }

    const personaje = await response.json();
    console.log('Personaje encontrado:', personaje);
    return personaje;

  } catch (error) {
    console.log(`Error: ${error.message}`);
  }
}
// Ejemplo
buscarPersonaje(2);

//CONSIGNA 1-d - Persistir los datos de la primer consulta en un 
//archivo local JSON.

async function persistirDatos() {
  try {
    const characters = await personajesCompleto();

    // Guardar en archivo JSON
    fs.writeFileSync(
      'personajes.json',
      JSON.stringify(characters, null, 2)
    );

    console.log('Datos guardados en personajes.json');

  } catch (error) {
    console.error('Error al persistir los datos:', error);
  }
}
persistirDatos();

// ******************************************************************** //

//CONSIGNA 2-a - Agregar personaje al final del archivo JSON  

const nuevoPersonaje = {
  id: 54,
  firstName: "Jory",
  lastName: "Cassel",
  fullName: "Jory Cassel",
  title: "Captain of the Stark Household Guard",
  family: "House Stark",
  image: "jory-cassel.jpg",
  imageUrl: "https://thronesapi.com/assets/images/jory-cassel.jpg"
};

function agregarPersonajeJson() {
  try {
    const data = fs.readFileSync('personajes.json', 'utf-8');
    const personajes = JSON.parse(data);

    personajes.push(nuevoPersonaje);

    fs.writeFileSync(
      'personajes.json',
      JSON.stringify(personajes, null, 2),
      'utf-8'
    );

    console.log('Personaje agregado al archivo correctamente');

    console.log('Registro agregado:');
    console.log(nuevoPersonaje);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

agregarPersonajeJson();


//CONSIGNA 2-b - Agregar dos personajes al inicio del archivo JSON  

const personaje1 = {
  id: 55,
  firstName: "Osha",
  lastName: "",
  fullName: "Osha",
  title: "Wildling",
  family: "",
  image: "osha.jpg",
  imageUrl: "https://thronesapi.com/assets/images/osha.jpg"
};

const personaje2 = {
  id: 56,
  firstName: "Rodrik",
  lastName: "Cassel",
  fullName: "Ser Rodrik Cassel",
  title: "Master-at-arms of Winterfell",
  family: "House Stark",
  image: "rodrik-cassel.jpg",
  imageUrl: "https://thronesapi.com/assets/images/rodrik-cassel.jpg"
};

function agregarAlInicio() {
  try {
    const data = fs.readFileSync('personajes.json', 'utf-8');
    const personajes = JSON.parse(data);

    personajes.unshift(personaje1, personaje2);

    fs.writeFileSync(
      'personajes.json',
      JSON.stringify(personajes, null, 2),
      'utf-8'
    );

    console.log('Dos personajes agregados al inicio');

    console.log('Primeros registros del archivo:');
    console.log(personajes[0]);
    console.log(personajes[1]);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

agregarAlInicio();


// 2-c - Eliminar el primer personaje del archivo JSON y mostrarlo
function eliminarPrimero() {
  try {
    const data = fs.readFileSync('personajes.json', 'utf-8');
    const personajes = JSON.parse(data);

    const eliminado = personajes.shift();

    fs.writeFileSync(
      'personajes.json',
      JSON.stringify(personajes, null, 2),
      'utf-8'
    );

    console.log('Primer personaje eliminado');
    console.log('Elemento eliminado:');
    console.log(eliminado);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

eliminarPrimero();


// 2-d - Crear un nuevo archivo con ID y nombre solamente.
function nuevoArchivo() {
  try {
    const data = fs.readFileSync('personajes.json', 'utf-8');
    const personajes = JSON.parse(data);

    const nuevo_archivo = personajes.map(({ id, firstName, lastName }) => ({ id, firstName, lastName }));

    fs.writeFileSync(
      'nuevo_archivo.json',
      JSON.stringify(nuevo_archivo, null, 2),
      'utf-8'
    );

    console.log('Nuevo archivo creado con éxito');

  } catch (error) {
    console.error('Error:', error.message);
  }
}

nuevoArchivo();


//2-e - Ordenar por nombre y en forma decreciente, mostrarlo en consola
//Dos opciones, ordenar y reescribir el archivo u ordenar en memoria y solo mostrar en consola.

//Ordeno, muestro y reescribo:
function nuevoArchivo() {
  try {
    const data = fs.readFileSync('personajes.json', 'utf-8');
    const personajes = JSON.parse(data);

    const nuevo_archivo = personajes.map(({ id, firstName, lastName }) => ({
      id,
      firstName,
      lastName
    }));

    nuevo_archivo.sort((a, b) => b.firstName.localeCompare(a.firstName));

    console.log('Listado ordenado (descendente por nombre):');
    console.log(nuevo_archivo);

    fs.writeFileSync(
      'nuevo_archivo.json',
      JSON.stringify(nuevo_archivo, null, 2),
      'utf-8'
    );

    console.log('Nuevo archivo creado con éxito');

  } catch (error) {
    console.error('Error:', error.message);
  }
}

nuevoArchivo();


//Ordeno en memoria, muestro pero no reescribo el archivo:

function ordenoEnMemoria() {
  try {
    const data = fs.readFileSync('personajes.json', 'utf-8');
    const personajes = JSON.parse(data);

    const nuevo_archivo = personajes.map(({ id, firstName, lastName }) => ({
      id,
      firstName,
      lastName
    }));

    nuevo_archivo.sort((a, b) => b.firstName.localeCompare(a.firstName));

    console.log('Listado ordenado (descendente por nombre):');
    console.log(nuevo_archivo);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

ordenoEnMemoria();