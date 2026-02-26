import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from './Title.module.css';

interface TitleProps extends ComponentPropsWithoutRef<'h1'> {
    as?: 'h1' | 'h2' | 'h3';
    variant?: 'orange' | 'white';
    children: ReactNode;
}

export const Title = ({
    as: Component = 'h1',
    variant = 'orange',
    children,
    className = '',
    ...props
}: TitleProps) => {
    const combinedClass = `${styles.base} ${styles[variant]} ${className}`.trim();

    return <Component className={combinedClass} {...props}>{children}</Component>
}
