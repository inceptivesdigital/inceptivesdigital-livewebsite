const GAME_TYPES = [
  { name: 'Adventure', icon: '/assets/mobile-game/mobile-game-sec13-img1.webp' },
  { name: 'Action', icon: '/assets/mobile-game/mobile-game-sec13-img2.webp' },
  { name: 'FPS Games', icon: '/assets/mobile-game/mobile-game-sec13-img3.webp' },
  { name: 'Puzzle Games', icon: '/assets/mobile-game/mobile-game-sec13-img4.webp' },
  { name: 'Racing Games', icon: '/assets/mobile-game/mobile-game-sec13-img5.webp' },
  { name: 'Strategy Games', icon: '/assets/mobile-game/mobile-game-sec13-img6.webp' },
  { name: 'Simulation', icon: '/assets/mobile-game/mobile-game-sec13-img7.webp' },
  { name: 'RPG Games', icon: '/assets/mobile-game/mobile-game-sec13-img8.webp' },
  { name: 'Sports Games', icon: '/assets/mobile-game/mobile-game-sec13-img9.webp' },
  { name: 'Multiplayer', icon: '/assets/mobile-game/mobile-game-sec13-img10.webp' },
]

export default function GameTypesGrid() {
  return (
    <section className="py-16 sm:py-24 bg-[#121212] text-white">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.2] mb-4">
            Types Of Games We Develop
          </h2>
          <p className="text-white/85 text-[15px] sm:text-[16px] leading-relaxed">
            Our mobile game development experts specialize in creating modern and interactive games across multiple categories, tailored to provide an unmatched experience for players of all types.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto mb-12">
          {GAME_TYPES.map((g) => (
            <div
              key={g.name}
              className="flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#1a1a1a] border border-white/15 hover:border-[#00CE44] transition-colors"
            >
              <img
                src={g.icon}
                alt={g.name}
                className="w-7 h-7 object-contain shrink-0 select-none"
                loading="lazy"
              />
              <span className="font-bold text-white text-sm sm:text-[15px]">
                {g.name}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href="#contact"
            className="getintouch inline-flex items-center justify-center px-9 py-3.5 rounded-[4px] bg-[#00CE44] hover:bg-[#00b83d] text-black font-bold text-sm sm:text-base transition-colors border-0"
          >
            Get A Call Now!
          </a>
          <button
            type="button"
            className="openpop-shedule inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-transparent text-white hover:text-[#00CE44] font-semibold text-sm sm:text-base transition-colors cursor-pointer"
          >
            Schedule A Call
          </button>
        </div>
      </div>
    </section>
  )
}
