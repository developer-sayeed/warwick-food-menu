import heroImg from "@/assets/hero-food.jpg";

const HeroBanner = () => (
  <div className="relative h-64 md:h-80 overflow-hidden">
    <img src={heroImg} alt="Gourmet cuisine" className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
      <div className="text-center space-y-2">
        <p className="text-gold tracking-[0.4em] font-body text-sm uppercase">Explore Our</p>
        <h2 className="font-display text-4xl md:text-5xl text-cream">Food Menu</h2>
        <div className="w-16 h-px bg-gold mx-auto mt-2" />
      </div>
    </div>
  </div>
);

export default HeroBanner;
