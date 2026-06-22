import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#022016] pt-20 pb-10 px-6 md:px-12 lg:px-24 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-6 inline-flex">
            <img src="/logo-white.png" alt="Amanaa Invest Logo" className="h-8 w-auto" />
            <span className="font-bold text-xl tracking-tight">Amanaa Invest</span>
          </Link>
          <p className="text-gray-400 mb-8 max-w-sm text-sm">
            Bâtissons l'avenir grâce à des opportunités d'investissement éthiques et souveraines dans le monde entier.
          </p>
          <div className="flex gap-4">
            <a href="/communaute" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="/communaute" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
            <a href="/communaute" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-secondary">Investissement</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="/projets" className="hover:text-white transition-colors">Parcourir les projets</Link></li>
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Évaluation des risques</Link></li>
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Directives éthiques</Link></li>
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Calculateur de rendement</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-secondary">Plateforme</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Comment ça marche</Link></li>
            <li><Link href="/communaute" className="hover:text-white transition-colors">Communauté</Link></li>
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Centre d'aide</Link></li>
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-secondary">Légal</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Politique de confidentialité</Link></li>
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Conditions d'utilisation</Link></li>
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Conformité</Link></li>
            <li><Link href="/centre-aide" className="hover:text-white transition-colors">Termes financiers transparents</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2026 Amanaa Invest. Tous droits réservés.</p>
        <p className="flex items-center gap-2">
          Sécurité de la plateforme : <span className="text-secondary font-bold">CHIFFREMENT SSL 256 BITS</span>
        </p>
      </div>
    </footer>
  );
}
