import { AnimatePresence, motion } from "framer-motion";

const ModalContainer = ({ isOpen, onClose, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="
              w-full
              max-w-4xl
              rounded-3xl
              bg-white
              dark:bg-zinc-900
              shadow-2xl
              overflow-hidden
              relative
            "
          >
            <button
              onClick={onClose}
              className="
                absolute
                top-4
                right-4
                text-3xl
                text-zinc-400
                hover:text-red-500
              "
            >
              &times;
            </button>

            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ModalContainer;
