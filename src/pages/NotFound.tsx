export default function NotFoundPage() {
    return (
      <main className="container py-20 text-center">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-2xl mb-6">Sidan kunde inte hittas</p>
        <p>Tyvärr finns inte sidan du letar efter.</p>
        <a href="/" className="mt-6 inline-block text-blue-600 hover:underline">
          Gå tillbaka till startsidan
        </a>
      </main>
    );
  }