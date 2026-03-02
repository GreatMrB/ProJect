export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20 bg-black/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-xl font-bold text-white">SITE NAME</div>

        
        <nav className="flex gap-8 text-gray-400 text-sm">
          <a href="#" className="hover:text-white transition">Services</a>
          <a href="#" className="hover:text-white transition">Roadmap</a>
          <a href="#" className="hover:text-white transition">Whitepaper</a>
        </nav>

       
        <div className="text-right">
          <p className="text-gray-400 text-sm">Contact us:</p>
          <a href="mailto:hello@site.com" className="text-purple-400 hover:underline">SUi@site.com</a>
        </div>
      </div>
      
      <div className="text-center py-6 text-xs text-gray-600 border-t border-white/5">
        © 2024 SITE NAME. All rights reserved.
      </div>
    </footer>
  );
}