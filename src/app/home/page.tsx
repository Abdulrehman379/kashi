// app/home/page.tsx

export default function HomePage() {
  return (
    <div style={styles.container}>
      <div style={styles.imageWrapper}>
        <img src="/me.jpg" alt="Profile" style={styles.image} />
      </div>
      <h1 style={styles.name}>Abdul Rehman</h1>
      <h3 style={styles.name}>Son of Muhammad Usman</h3>
      <p>Welcome to my personal website! I'm a web developer and designer based in Pakistan.</p>
      <p>Explore my services and feel free to get in touch!</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center' as const,
    marginTop: '3rem',
  },
  imageWrapper: {
    display: 'flex',
    justifyContent: 'center',
  },
  image: {
    width: '100px',           // 👈 Image size reduced
    height: '100px',
    borderRadius: '50%',
    objectFit: 'cover' as const,
    border: '3px solid #0070f3',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
  name: {
    marginTop: '1rem',
    fontSize: '2rem',
    color: '#0070f3',
    fontWeight: 'bold',
  },
};
