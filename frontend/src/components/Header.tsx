import styles from '../styles/Header.module.css';

const Header = () => (
  <header className={styles.header}>
    <h1>Pattern & Probability Control Room</h1>
    <p className={styles.subtitle}>See the engine working in real time</p>
  </header>
);

export default Header;
