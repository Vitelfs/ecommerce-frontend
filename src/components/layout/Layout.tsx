import Logo from "../logo";


interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="w-full h-screen flex flex-col gap-4">
            <header className="p-4 bg-primary">
                <Logo height="12" width="20" />
            </header>
            <main>
                {children}
            </main>
            <footer>
                footer
            </footer>
        </div>
    );
}