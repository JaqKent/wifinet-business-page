import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';

import newlogo from '~assets/worker.png';

import styles from './styles.module.scss';

const velocidades = ['10mb', '20mb', '50mb', '100mb', '500mb', '1000mb'];

function Banner() {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 3, delay: 0.5 });

    velocidades.forEach((vel, i) => {
      tl.to(spanRef.current, {
        duration: 0.15,
        opacity: 0,
        scale: 0.9,
        y: -10,
        onComplete: () => {
          if (spanRef.current) spanRef.current.textContent = vel;
        },
      });
      tl.to(spanRef.current, {
        duration: 0.2,
        opacity: 1,
        scale: i === velocidades.length - 1 ? 1.25 : 1,
        y: 0,
        ease: 'power3.out',
      });
    });
  }, []);
  const navigate = useNavigate();

  const handleContact = () => {
    navigate('/contacto');
  };

  return (
    <div className={styles.banner}>
      <div className={styles.bannerLogo}>
        <img className={styles.logo} src={newlogo} alt='Logo' />
      </div>
      <div className={styles.bannerInfo}>
        <div className={styles.planes}>
          <h4>Los Mejores planes en Fibra Óptica</h4>
          <div className={styles.velocidadContainer}>
            <p>Velocidades de : </p>{' '}
            <span ref={spanRef} className={styles.velocidadFlash}>
              {velocidades[0]}
            </span>
          </div>
          <h5>Nos adaptamos a tus necesidades</h5>
        </div>
        <div className={styles.botones}>
          <button
            className={styles.boton1}
            type='button'
            onClick={handleContact}
          >
            Contactanos
          </button>
          <button className={styles.boton2} type='button'>
            Ver Planes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Banner;
