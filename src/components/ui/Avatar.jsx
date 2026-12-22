const Avatar = ({ src, name = "User", size = "md", className = "" }) => {
  const sizes = {
    xs: "h-6 w-6 text-xs",
    sm: "h-8 w-8 text-sm",
    md: "h-10 w-10 text-base",
    lg: "h-12 w-12 text-lg",
    xl: "h-16 w-16 text-xl",
    "2xl": "h-20 w-20 text-2xl",
  };

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`
        ${sizes[size] || sizes.md}
        flex items-center justify-center
        overflow-hidden rounded-full
        bg-orange-100 text-orange-600
        font-semibold shrink-0
        ${className}
      `}
      title={name}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.parentElement.textContent = initials;
          }}
        />
      ) : (
        initials
      )}
    </div>
  );
};

export default Avatar;
