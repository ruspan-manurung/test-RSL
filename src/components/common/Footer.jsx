export default function Footer() {
  return (
    <footer className="bg-[#1a1f4b] text-white py-12 border-t-4 border-yellow-400">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-[#fdd835] font-bold mb-8">
          Contact Member Service Center:{" "}
          <a
            href="mailto:lionssupport@lionsclubs.org"
            className="text-white hover:underline"
          >
            Lionssupport@lionsclubs.org
          </a>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm mb-12">
          <div>
            <h4 className="text-[#fdd835] font-bold mb-2">
              Headquarters - USA
            </h4>
            <p>Phone: (+1) 630-468-6900</p>
            <p className="opacity-70 text-xs">Hours: 8:00 AM - 4:30 PM (CST)</p>
          </div>
          <div>
            <h4 className="text-[#fdd835] font-bold mb-2">
              ISAME Regional Office - India
            </h4>
            <p>Phone: (+91) 22-61217900</p>
            <p className="opacity-70 text-xs">Hours: 9:00 AM - 5:30 PM (IST)</p>
          </div>
          <div>
            <h4 className="text-[#fdd835] font-bold mb-2">
              OSEAL Regional Office - Japan
            </h4>
            <p>Phone: (+81) 50-1791-5820</p>
            <p className="opacity-70 text-xs">Hours: 9:00 AM - 5:30 PM (JST)</p>
          </div>
          <div>
            <h4 className="text-[#fdd835] font-bold mb-2">
              Korea Regional Office - Korea
            </h4>
            <p>Phone: (+82) 2-720-3322</p>
            <p className="opacity-70 text-xs">Hours: 9:00 AM - 5:30 PM (KST)</p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex justify-center gap-6 text-sm opacity-60">
          <a href="#" className="hover:opacity-100">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="#" className="hover:opacity-100">
            Terms of Use
          </a>
        </div>
      </div>
    </footer>
  );
}
