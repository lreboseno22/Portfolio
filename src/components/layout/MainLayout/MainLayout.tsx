import type { ReactNode } from "react";
import styles from './MainLayout.module.css'

interface MainLayoutProps {
    children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
    return (
        <div className={styles.surface}>
            <main className={styles.contentBox}>
                {children}
            </main>
        </div>
    )
}