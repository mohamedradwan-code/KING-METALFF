import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold mb-4">KING METAL</h1>
        <p className="text-lg text-gray-300">
          ملوك الألوميتال في مصر
        </p>
      </motion.div>
    </div>
  );
}
