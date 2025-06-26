

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-6 mt-10">
      <div className="container mx-auto text-center">
        <div className="flex justify-center items-center gap-2 mb-2">
          <span className="font-semibold text-sm tracking-wide">Cinefy</span>
        </div>
        <p className="text-sm">
          © {new Date().getFullYear()} Cinefy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}