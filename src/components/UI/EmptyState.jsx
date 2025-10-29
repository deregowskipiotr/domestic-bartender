// src/components/UI/EmptyState.jsx
import { motion as Motion } from "framer-motion";

const EmptyState = ({
  icon = "📝",
  title = "Nothing here yet",
  description = "Get started by exploring our features",
  action = null,
}) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-12 max-w-md mx-auto"
    >
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-amber-100 mb-6">{description}</p>
      {action && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {action}
        </Motion.div>
      )}
    </Motion.div>
  );
};

export default EmptyState;
