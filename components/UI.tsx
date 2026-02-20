import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge tailwind classes
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface SectionProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    containerClassName?: string;
}

export function Section({ children, className, id, containerClassName }: SectionProps) {
    return (
        <section id={id} className={cn("py-16 md:py-24", className)}>
            <div className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", containerClassName)}>
                {children}
            </div>
        </section>
    );
}

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    subtitle?: string;
    icon?: React.ReactNode;
    footer?: React.ReactNode;
}

export function Card({ children, className, title, subtitle, icon, footer }: CardProps) {
    return (
        <div className={cn(
            "bg-white rounded-2xl p-6 shadow-sm border border-secondary/10 hover:shadow-md transition-all duration-300 flex flex-col h-full",
            className
        )}>
            {(icon || title || subtitle) && (
                <div className="mb-4">
                    {icon && <div className="text-primary mb-3">{icon}</div>}
                    {title && <h3 className="text-lg font-bold text-foreground">{title}</h3>}
                    {subtitle && <p className="text-sm text-muted font-medium mt-1">{subtitle}</p>}
                </div>
            )}
            <div className="flex-grow text-muted text-sm leading-relaxed">
                {children}
            </div>
            {footer && (
                <div className="mt-6 pt-4 border-t border-secondary/10 text-xs text-muted/80">
                    {footer}
                </div>
            )}
        </div>
    );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
}

export function Button({
    variant = "primary",
    size = "md",
    className,
    children,
    ...props
}: ButtonProps) {
    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-sm",
        secondary: "bg-secondary text-primary hover:bg-secondary/80",
        outline: "border-2 border-primary text-primary hover:bg-primary/5",
        ghost: "text-primary hover:bg-primary/5",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg font-semibold",
    };

    return (
        <button
            className={cn(
                "rounded-full font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
