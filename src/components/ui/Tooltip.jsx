const Tooltip = ({ children, content, position = "top", className = "" }) => {
  const positions = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <div className={`relative inline-flex group ${className}`}>
      {children}

      <span
        role="tooltip"
        className={`
          absolute z-50
          ${positions[position] || positions.top}
          whitespace-nowrap rounded-md
          bg-gray-900 px-3 py-2
          text-xs font-medium text-white
          opacity-0 invisible
          transition-all duration-200
          group-hover:opacity-100
          group-hover:visible
          group-focus-within:opacity-100
          group-focus-within:visible
        `}
      >
        {content}
      </span>
    </div>
  );
};

export default Tooltip;
