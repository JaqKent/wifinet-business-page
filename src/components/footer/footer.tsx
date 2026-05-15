/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
import React from 'react';
import { useNavigate } from 'react-router-dom';

import styles from './styles.module.scss';

function Footer() {
  const navigate = useNavigate();

  const handleContact = () => {
    navigate('/contacto');
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <div className={styles.footer}>
        <div className={styles.wifinet}>
          <h2>Wifinet</h2>{' '}
          <p>
            Wifinet es una empresa proveedora de internet por banda ancha y
            servicios informaticos.
          </p>
        </div>{' '}
        <div className={styles.nav}>
          <h3>Navegacion</h3>
          <div className={styles.divider} />
          <p onClick={handleContact} onKeyDown={handleHome}>
            Inicio
          </p>
          <p>Internet</p>
          <p onClick={handleContact} onKeyDown={handleContact}>
            Contacto
          </p>
          <p>Login</p>
        </div>
        <div className={styles.contacto}>
          <h3>Contacto</h3>
          <div className={styles.divider} />
          <p>Telefono</p>
          <p>WhatsApp</p>
          <p>Email</p>
        </div>
      </div>
      <div className={styles.divider} />
      <div className={styles.sign}>
        &copy; 2025 WIFINET. Todos los derechos reservados.
      </div>
    </div>
  );
}

export default Footer;
