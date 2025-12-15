import { motion } from 'framer-motion';

export default function Item({ children, color = "gray" }) {
  const colors = {
    gray: "bg-neutral-800",
    purple: "bg-purple-900/40 border border-purple-500/30", // Đổi indigo -> purple
    emerald: "bg-emerald-900/40 border border-emerald-500/30",
    red: "bg-red-900/40 border border-red-500/30",
    amber: "bg-amber-900/40 border border-amber-500/30"
  };

  return (
    // Thêm `whileHover` để tăng tính tương tác
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      whileHover={{ scale: 1.01 }} 
      className={`text-sm p-3 rounded-xl transition-transform ${colors[color]}`}
    >
      {children}
    </motion.div>
  );
}