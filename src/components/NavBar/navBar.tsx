/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import { useNavigate } from 'react-router-dom';

import logo from '~assets/logoUniColor.png';

import styles from './styles.module.scss';

function NavBar() {
  const navigate = useNavigate();

  const handleContact = () => {
    navigate('/contacto');
  };
  const handleHome = () => {
    navigate('/');
  };
  return (
    <div className={styles.container}>
      <div onClick={handleHome}>
        <img className={styles.logo} src={logo} alt='' />
      </div>
      <div className={styles.links}>
        <button className={styles.button} type='button'>
          Internet
        </button>
        <button onClick={handleContact} className={styles.button} type='button'>
          Contacto
        </button>
        <button className={styles.button} type='button'>
          Login
        </button>
      </div>
    </div>
  );
}

export default NavBar;
