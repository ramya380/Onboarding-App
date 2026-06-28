import { useState } from "react";

function VoiceOnboarding() {
  const [transcript, setTranscript] = useState("");

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onstart = () => {
      console.log("Listening...");
    };

    // recognition.onresult = (event) => {
    //   const text = event.results[0][0].transcript;
    //   setTranscript(text);
    // };
    recognition.onresult = (event) => {
  console.log(event);

  const text = event.results[0][0].transcript;

  console.log("Recognized:", text);

  setTranscript(text);
};
recognition.onend = () => {
  console.log("Recognition ended");
};

recognition.onerror = (event) => {
  console.log("Error:", event.error);
};

    // recognition.onerror = (event) => {
    //   console.log(event.error);
    // };
  };

  return (
    <div style={styles.container}>
      <h1>AI Voice Onboarding</h1>

      <button onClick={startListening} style={styles.button}>
        🎤 Start Speaking
      </button>

      <div style={styles.result}>
        <h3>Your Speech:</h3>
        <p>{transcript}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },

  button: {
    padding: "12px 25px",
    fontSize: "18px",
    cursor: "pointer",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
  },

  result: {
    marginTop: "30px",
    fontSize: "20px",
  },
};

export default VoiceOnboarding;