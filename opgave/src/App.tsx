import { useState } from "react";
import "./App.css";
import Modal from "./components/Modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <>
      <button onClick={() => setIsModalOpen(true)}>
        Åbn modal
      </button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <h2>Dette er en modal</h2>
        <p>Indholdet kommer via children.</p>
      </Modal>
    </>
  );
}

export default App;
