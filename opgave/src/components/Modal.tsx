import React from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modalWrapper">
      <div className="modal">
        <button className="closeButton" onClick={onClose}>
          Luk
        </button>

        {children}
      </div>
    </div>
  );
};

export default Modal;
