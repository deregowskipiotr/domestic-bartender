// src/components/UI/AnimatedButton.jsx
import { motion as Motion } from "framer-motion";

const AnimatedButton = ({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
  ...props
}) => {
  const baseStyles =
    "px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2";

  const variants = {
    primary:
      "bg-amber-500 text-white hover:bg-amber-600 shadow-lg hover:shadow-amber-500/25",
    secondary: "bg-gray-600 text-white hover:bg-gray-700",
    success: "bg-green-500 text-white hover:bg-green-600",
    danger: "bg-red-500 text-white hover:bg-red-600",
    ghost: "bg-white bg-opacity-10 text-white hover:bg-opacity-20",
  };

  return (
    <Motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </Motion.button>
  );
};

export default AnimatedButton;
