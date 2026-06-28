import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={styles.container}>
      <h1>AI Onboarding</h1>

      <p>Select an onboarding method</p>

      <div style={styles.buttons}>
        <Link to="/manual">
          <button style={styles.button}>
            Manual Onboarding
          </button>
        </Link>

        <Link to="/voice">
          <button style={styles.button}>
            AI Voice Onboarding
          </button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f4f4",
  },

  buttons: {
    marginTop: "20px",
    display: "flex",
    gap: "20px",
  },

  button: {
    padding: "12px 25px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "8px",
    border: "none",
    background: "#007bff",
    color: "white",
  },
};

export default Home;