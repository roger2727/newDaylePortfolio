export function HeroContent() {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-stone-900 text-center ">
      <div className="w-125 transform translate-x-66 -translate-y-45 animate-fade-in opacity-0 [animation-fill-mode:forwards]">
        <h1 className="text-6xl md:text-9xl mb-4  drop-shadow-lg font-(family-name:--font-playfair)">
          Dayle Fogarty
        </h1>
        <p className="text-2xl md:text-2xl font-light text-gray-800 tracking-wide drop-shadow-sm font-(family-name:--font-playfair)">
          Weaver of Fantastical Realms
        </p>
      </div>
    </div>
  );
}
