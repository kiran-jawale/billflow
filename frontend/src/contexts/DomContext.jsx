import { createContext, useContext, useState } from "react";

import ToastContainer from "../components/ToastContainer";
import ModalContainer from "../components/ModalContainer";

const DomContext = createContext();

export const DomProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);

  const addToast = (message, type = "success") => {
    const id = Date.now();

    setToasts((prev) => [
      ...prev,
      {
        id,
        message,
        type,
      },
    ]);

    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <DomContext.Provider value={{ addToast, modal, setModal }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <ModalContainer isOpen={!!modal} onClose={() => setModal(null)}>
        {modal}
      </ModalContainer>
    </DomContext.Provider>
  );
};

export const useDom = () => useContext(DomContext);
