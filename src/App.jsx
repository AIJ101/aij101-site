export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-lg">
            <span className="bg-neutral-900 text-white rounded-md px-2 py-1">AI</span>
            <span>AIJ-101</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#parcours" className="hover:text-neutral-600">Parcours</a>
            <a href="#offres" className="hover:text-neutral-600">Offres</a>
            <a href="#newsletters" className="hover:text-neutral-600">Newsletters</a>
            <a href="#contact" className="hover:text-neutral-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            Mettre <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 to-neutral-500">
            l’intelligence artificielle</span> au service du droit
          </h1>
          <p className="mt-6 text-lg text-neutral-700 max-w-3xl mx-auto">
            Accompagnement pragmatique pour juristes, directions juridiques et dirigeants de PME :
            veille, méthodes, outils et formations pour sécuriser, accélérer et moderniser la pratique juridique.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <a href="#offres" className="bg-neutral-900 text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-neutral-800">
              Découvrir les offres
            </a>
            <a href="#parcours" className="border border-neutral-300 px-5 py-3 rounded-xl text-sm font-semibold hover:bg-neutral-100">
              Voir le parcours
            </a>
          </div>
        </div>
      </section>

      {/* Parcours */}
      <section id="parcours" className="py-20 border-t border-neutral-200 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Mon parcours</h2>
          <p className="mb-4">
            Juriste expérimentée et directrice juridique depuis plus de vingt ans, j’ai exercé dans des secteurs variés –
            bagagerie, cosmétique, communication – qui m’ont permis d’acquérir une vision pragmatique et transversale du droit.
          </p>
          <p className="mb-4">
            Chez Delsey, en tant que Directrice Juridique Groupe, j’ai piloté la sécurisation des actifs,
            les contrats de distribution et de propriété intellectuelle, la mise en œuvre du RGPD et la stratégie RSE.
          </p>
          <p>
            Aujourd’hui, forte de ce parcours, j’ouvre un nouveau chapitre : mettre l’intelligence artificielle au service du droit !
            Convaincue que l’IA constitue un levier majeur pour sécuriser, simplifier et accélérer la pratique juridique,
            je souhaite la rendre accessible aux juristes, dirigeants de PME et fonctions support, en alliant rigueur juridique, innovation et transmission.
          </p>
        </div>
      </section>

      {/* Offres */}
      <section id="offres" className="py-20 border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-center">Offres & services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 border border-neutral-200 rounded-2xl bg-white shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Newsletter gratuite — AIJ Insights</h3>
              <p className="text-sm text-neutral-600 mb-4">
                Sélection d’actualités juridiques & IA expliquées simplement, pour rester informé sans effort.
              </p>
              <a href="#newsletters" className="text-sm font-semibold text-neutral-900 underline underline-offset-4">
                S’abonner gratuitement
              </a>
            </div>

            <div className="p-6 border border-neutral-200 rounded-2xl bg-white shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Ateliers en ligne</h3>
              <p className="text-sm text-neutral-600 mb-4">
                Sessions interactives : automatiser un contrat, utiliser un outil IA, comprendre la logique Legal Ops.
              </p>
              <span className="inline-block text-xs font-medium bg-neutral-900 text-white px-3 py-1 rounded-full">
                Sur demande
              </span>
            </div>

            <div className="p-6 border border-neutral-200 rounded-2xl bg-white shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Abonnement Legal Ops & IA</h3>
              <p className="text-sm text-neutral-600 mb-4">
                Veille ciblée + outils + accompagnement méthodologique pour transformer votre pratique juridique.
              </p>
              <span className="inline-block text-xs font-medium bg-neutral-900 text-white px-3 py-1 rounded-full">
                Sur mesure
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletters */}
      <section id="newsletters" className="py-20 border-t border-neutral-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-8">Newsletters AIJ-101</h2>
          <p className="text-neutral-600 mb-10 max-w-3xl mx-auto">
            Deux formats complémentaires : une version gratuite pour découvrir, et une version Pro pour aller à l’essentiel avec des contenus actionnables.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border border-neutral-200 rounded-2xl bg-neutral-50 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">AIJ-101 Insights (Gratuite)</h3>
              <ul className="text-sm text-neutral-600 mb-4 list-disc list-inside text-left">
                <li>Actualités juridiques & IA expliquées simplement</li>
                <li>Un “hack” tech à chaque édition</li>
                <li>Format court, pédagogique et pratique</li>
              </ul>
              <a
                href="mailto:emma@aijuridique101.com?subject=Inscription newsletter AIJ-101 Insights"
                className="inline-block bg-neutral-900 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-neutral-800"
              >
                S’abonner gratuitement
              </a>
            </div>

            <div className="p-6 border border-neutral-200 rounded-2xl bg-neutral-50 shadow-sm">
              <h3 className="font-semibold text-lg mb-2">AIJ-101 Pro (Premium)</h3>
              <ul className="text-sm text-neutral-600 mb-4 list-disc list-inside text-left">
                <li>Analyses approfondies, modèles & outils pratiques</li>
                <li>Veille exhaustive juridique & technologique</li>
                <li>Objectif : gagner du temps et anticiper les risques</li>
              </ul>
              <a
                href="mailto:emma@aijuridique101.com?subject=Abonnement AIJ-101 Pro"
                className="inline-block border border-neutral-900 text-neutral-900 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-neutral-100"
              >
                Rejoindre la liste d’attente
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 border-t border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Me contacter</h2>
          <p className="text-neutral-600 mb-8">
            Expliquez brièvement votre besoin (audit IA, formations, abonnements Legal Ops, accompagnement méthodologique).
          </p>
          <a href="mailto:emma@aijuridique101.com"
             className="inline-block bg-neutral-900 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-neutral-800">
            Écrire à Emmanuelle
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white py-8 text-center text-sm text-neutral-600">
        © {new Date().getFullYear()} — AIJ-101 — Tous droits réservés.
      </footer>
    </div>
  );
}
