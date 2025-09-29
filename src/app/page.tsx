export default function KnowledgeHub() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white text-gray-800">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-green-600">KnowledgeHub</h1>
          <nav className="space-x-4 text-sm font-medium">
            <a href="#" className="hover:text-green-500">Home</a>
            <a href="#" className="hover:text-green-500">Articles</a>
            <a href="#" className="hover:text-green-500">Contact</a>
          </nav>
        </div>
      </header>

      {/* Banner (Pic 1) */}
      <section className="relative">
        <img
          src="pic.jpg"
          alt="Knowledge Banner"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow">
            Expand Your Mind, Learn Every Day
          </h2>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-8 space-y-8">
        <section>
          <h3 className="text-2xl font-bold mb-4 text-green-600">Featured Article</h3>
          <p className="text-gray-700 leading-relaxed">
            In today’s world, knowledge is the greatest power. At KnowledgeHub, we bring 
            you insightful articles, study tips, and educational resources that help you 
            stay ahead. Whether you’re a student, a professional, or just a curious learner, 
            our goal is to provide content that fuels your growth and inspires creativity.
          </p>
        </section>

        {/* Content with Pic 2 */}
        <section className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-green-600">Why Knowledge Matters</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Knowledge shapes how we see the world, make decisions, and solve problems. 
              By learning new things every day, you improve not only your academic and 
              professional life but also your personal growth.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Continuous learning keeps your mind sharp and makes you adaptable in a 
              fast-changing society. Reading articles, practicing skills, and sharing 
              ideas are the keys to building a better future.
            </p>
          </div>
          <img
            src="img.jpg"
            alt="Knowledge Illustration"
            className="w-full h-64 object-cover rounded-lg shadow"
          />
        </section>

        <div className="bg-green-100 rounded-lg p-6 shadow-lg">
          <h4 className="text-lg font-semibold mb-2 text-green-700">Daily Motivation</h4>
          <p className="text-gray-700 leading-relaxed">
            “The beautiful thing about learning is that nobody can take it away from you.”  
            <br /> – B.B. King
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto p-4 text-center text-sm text-gray-500">
          © 2025 KnowledgeHub. Learn. Grow. Inspire.
        </div>
      </footer>
    </div>
  );
}
