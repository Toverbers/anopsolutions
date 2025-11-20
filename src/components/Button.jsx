import React from 'react'

const Button = ({ children, asChild, variant = "default", size = "md", className = "", ...props }) => {

    function cn(...classes) {
    return classes.filter(Boolean).join(" ");
    } 
    const base = "inline-flex items-center justify-center rounded-2xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
      const variants = {
        default: "bg-primary text-primary-foreground hover:opacity-90",
        outline: "border border-input bg-transparent hover:bg-muted",
      };
      const sizes = { sm: "h-9 px-4 text-sm", md: "h-10 px-5", lg: "h-11 px-6 text-base" };
      const cls = cn(base, variants[variant], sizes[size], className);
      if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children, { className: cn(children.props.className || "", cls) });
      }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}

export default Button