import { AnimatePresence, motion } from "framer-motion";

const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div
      className="
        fixed
        bottom-6
        right-6
        z-[100]
        flex
        flex-col
        gap-3
      "
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{
              x: 100,
              opacity: 0,
            }}
            animate={{
              x: 0,
              opacity: 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
            }}
            className={`
              px-5
              py-4
              rounded-2xl
              shadow-2xl
              text-white
              flex
              items-center
              justify-between
              gap-5
              min-w-[320px]
              ${toast.type === "success" ? "bg-emerald-600" : "bg-red-600"}
            `}
          >
            <div className="flex items-center gap-3">
              <span>{toast.type === "success" ? "✅" : "⚠️"}</span>

              <span className="text-sm font-medium">{toast.message}</span>
            </div>

            <button onClick={() => removeToast(toast.id)} className="text-xl">
              &times;
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
