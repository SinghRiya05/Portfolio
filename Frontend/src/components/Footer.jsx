export default function Footer() {
  return (
    <footer className="bg-[#1c2529] border-t border-white/10 py-10 text-center">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-gray-400 font-medium">
          Designed & Built with <span className="text-red-500 animate-pulse inline-block">❤️</span> by{" "}
          <span className="text-teal-400 font-bold">Riya Singh</span>
        </p>
        <p className="text-gray-600 text-sm mt-3">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
