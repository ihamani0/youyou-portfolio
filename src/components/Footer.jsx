import data from "../data/portfolio.json";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-dark py-8 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-white/30 font-dm-sans text-xs md:text-sm">
            © {year} {data.personal.name}. All rights reserved.
          </p>
          <p className="text-white/10 font-dm-sans text-[10px] uppercase tracking-widest">
            Handcrafted with precision
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-1 text-center md:text-right">
          <p className="text-white/25 font-dm-sans text-xs md:text-sm font-medium">
            Dental CAD Designer ✦ Digital Prosthetics Specialist
          </p>
          <p className="text-white/10 font-dm-sans text-[10px] uppercase tracking-widest">
            {data.personal.role}
          </p>
        </div>
      </div>
    </footer>
  );
}
