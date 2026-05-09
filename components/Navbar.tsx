import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full py-4 fixed top-4 z-30">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between bg-white/95 rounded-xl shadow-md py-3">
        <div className="text-xl font-bold tracking-tight text-slate-900">StudyTime</div>

        <div className="hidden md:flex gap-6 items-center text-sm text-slate-700">
          <Link href="#">Dashboard</Link>
          <Link href="/">Resumes</Link>
          <Link href="/">Projects</Link>
          <Link href="#">Companies</Link>
          <Link href="#">CS Fundamentals</Link>
        </div>
      </div>
    </nav>
  );
}
