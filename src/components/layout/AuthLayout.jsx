export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left side (Hero) */}
      <div
        className="hidden lg:flex bg-cover bg-center relative"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-pica-dark/85 via-pica-blue/75 to-pica-dark/80 backdrop-blur-[1px] flex flex-col items-center justify-center p-12">
          <div className="max-w-md text-white text-center">
            <img
              src="/logo.png"
              alt="PICA logo"
              className="w-16 h-16 object-contain mx-auto mb-6 rounded-xl bg-white/95 p-2 shadow-lg"
            />
            <h1 className="text-4xl font-bold tracking-tight mb-3 drop-shadow">
              PICA Employee Portal
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              Manage expense vouchers, departmental requests, and approval workflows seamlessly.
            </p>
          </div>
        </div>
      </div>

      {/* Right side (Form area) */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-8 bg-gray-50">
        <div className="lg:hidden flex items-center gap-3 mb-6">
          <img src="/logo.png" alt="PICA logo" className="w-9 h-9 object-contain" />
          <span className="text-xl font-bold text-pica-dark">PICA Employee Portal</span>
        </div>
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl border border-gray-100 p-8">
          {children}
        </div>
      </div>
    </div>
  );
}