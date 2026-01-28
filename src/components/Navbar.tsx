export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-opacity-50 text-rose-700 flex items-center justify-between px-6 py-3 pr-28">
      <div className="font-bold text-lg"><img className="w-10" src='/images/daylelogo.png'></img></div>
      <ul className="flex space-x-6">
        <li><a href="#about" className="hover:underline">About</a></li>
        <li><a href="#contact" className="hover:underline">Contact</a></li>
      </ul>
    </nav>
  );
}
