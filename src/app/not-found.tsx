import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center pt-16 px-4">
            <div className="text-center max-w-md">
                <div className="text-8xl mb-6">404</div>
                <h1 className="text-3xl font-bold mb-3 gradient-text">Page Not Found</h1>
                <p className="text-muted-foreground mb-8">
                    The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on track.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/">
                        <button className="px-6 py-3 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-medium rounded-xl hover:opacity-90 transition-opacity">
                            Go Home
                        </button>
                    </Link>
                    <Link href="/topics">
                        <button className="px-6 py-3 border border-border rounded-xl hover:bg-accent transition-colors font-medium">
                            Browse Topics
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
