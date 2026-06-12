import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-[120px] md:text-[200px] font-bold text-gradient leading-none tracking-[-5px]">404</div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-[-1px] mb-4">Page Not Found</h1>
        <p className="text-[#94a3b8] mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-xs font-semibold tracking-[1px] hover:bg-[#3b82f6] hover:text-white transition-all duration-300"
        >
          <ArrowLeft size={14} />
          BACK TO HOME
        </Link>
      </div>
    </div>
  );
}
