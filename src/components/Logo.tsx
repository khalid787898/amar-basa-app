import Link from 'next/link';
import { Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <div className="rounded-full bg-primary p-2 text-primary-foreground">
        <Home className="h-5 w-5" />
      </div>
      <span className="text-xl font-bold text-primary">
        Amar Basa
      </span>
    </Link>
  );
}
