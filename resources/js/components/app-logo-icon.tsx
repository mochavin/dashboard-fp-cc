export default function AppLogoIcon({ className }: { className?: string }) {
    return (
        <div className={`flex aspect-square size-8 items-center justify-center rounded-md ${className}`}>
            <img src="/logo.png" alt="n8n PaaS" className="size-6 rounded-sm" />
        </div>
    );
}
