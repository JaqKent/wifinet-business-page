import { useNavigate } from 'react-router-dom';

import business from '~assets/building.svg';
import animacion from '~assets/salida.webm';
import service from '~assets/services.svg';
import wifi from '~assets/wifi.svg';

import styles from './styles.module.scss';

function Services() {
  const navigate = useNavigate();

  const handleContact = () => {
    navigate('/contacto');
  };
  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <h2>Nuestros Servicios</h2>
        <h3>
          Ofrecemos soluciones de conectividad de alta calidad para hogares y
          empresas
        </h3>
      </div>
      <div className={styles.cardSector}>
        <div className={styles.cards}>
          <div>
            <img className={styles.img} src={wifi} alt='' />
          </div>
          <div>
            <h4>Internet de Alta Velocidad</h4>
            <p>
              Conexión estable y de alta velocidad con tecnología de fibra
              óptica para que disfrutes sin interrupciones.
            </p>
          </div>
        </div>
        <div className={styles.cards}>
          {' '}
          <div>
            <img className={styles.img} src={service} alt='' />
          </div>{' '}
          <div>
            <h4>Servicios Informaticos</h4>
            <p>
              Soluciones informaticas para tu negocio, Sistemas de Gestion y
              manejo. Servicio tecnico personalizado.
            </p>
          </div>
        </div>
        <div className={styles.cards}>
          {' '}
          <div>
            <img className={styles.img} src={business} alt='' />
          </div>{' '}
          <div>
            <h4>Soluciones para Empresas</h4>
            <p>
              Planes especiales para negocios con soporte técnico prioritario y
              conexiones dedicadas.
            </p>
          </div>
        </div>
      </div>
      <div>
        <video
          className={styles.videoAnimacion}
          src={animacion}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      <div>
        {' '}
        <button className={styles.boton1} type='button' onClick={handleContact}>
          Consultar disponibilidad
        </button>
      </div>
    </div>
  );
}

export default Services;
