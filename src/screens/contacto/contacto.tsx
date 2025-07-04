import { useState } from 'react';

import MapModal from './components/mapModal/mapModal';

import styles from './styles.module.scss';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
    coordenadas: null as { lat: number; lng: number } | null,
  });

  const [showMap, setShowMap] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectCoords = (coords: { lat: number; lng: number }) => {
    setFormData((prev) => ({ ...prev, coordenadas: coords }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const link = formData.coordenadas
      ? `https://maps.google.com/?q=${formData.coordenadas.lat},${formData.coordenadas.lng}`
      : 'Ubicación no especificada';

    const mensajeFinal = `
      Nombre: ${formData.nombre}
      Email: ${formData.email}
      Teléfono: ${formData.telefono}
      Ubicación: ${link}
      Mensaje: ${formData.mensaje}
    `;

    console.log(mensajeFinal);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formulario}>
      <h4>Formulario de Contacto</h4>
      <input
        type='text'
        name='nombre'
        placeholder='Tu nombre'
        onChange={handleChange}
        required
      />
      <input
        type='email'
        name='email'
        placeholder='Tu email'
        onChange={handleChange}
        required
      />
      <input
        name='telefono'
        placeholder='Tu teléfono'
        onChange={handleChange}
      />

      <button
        type='button'
        onClick={() => setShowMap(true)}
        className={styles.boton}
      >
        Seleccionar ubicación
      </button>

      {formData.coordenadas && (
        <p className={styles.coordenadas}>
          Coordenadas: {formData.coordenadas.lat}, {formData.coordenadas.lng}
        </p>
      )}

      <textarea
        name='mensaje'
        placeholder='Escribí tu mensaje...'
        onChange={handleChange}
      />

      <button type='submit' className={styles.boton}>
        Enviar
      </button>

      {showMap && (
        <MapModal
          onClose={() => setShowMap(false)}
          onSelectLocation={handleSelectCoords}
        />
      )}
    </form>
  );
}
