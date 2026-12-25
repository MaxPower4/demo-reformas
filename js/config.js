// Lo que cambia de un cliente a otro.
const CONFIG = {
  // Pega aquí la dirección de tu formulario de Formspree, p. ej. 'https://formspree.io/f/xxxx'.
  // Vacía: la web funciona en modo demo y no envía nada.
  formulario: '',

  // Precios por m² (inventados), metros del control y plazo en semanas.
  precios: {
    bano:   { nombre: 'el baño',      min: 1100, max: 1600, m2: [3, 12, 5],     semanas: [2, 3] },
    cocina: { nombre: 'la cocina',    min: 900,  max: 1400, m2: [5, 25, 10],    semanas: [3, 5] },
    piso:   { nombre: 'todo el piso', min: 600,  max: 950,  m2: [35, 160, 75],  semanas: [10, 16] }
  }
};
