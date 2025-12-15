const Button = ({ children, type = "button", disabled = false, onClick }) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="w-full py-2 rounded-md bg-indigo-500 text-white text-sm font-medium disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer transition-all duration-200 hover:bg-indigo-600 hover:scale-[1.01]"
    >
      {children}
    </button>
  );
};

export default Button;
