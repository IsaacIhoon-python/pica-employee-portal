export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left side (Hero) */}
      <div
        className="hidden lg:flex bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      >
        <div className="w-full h-full bg-pica-blue/70 flex items-center justify-center p-12">
          <div className="text-white text-center">

            <h1 className="text-4xl font-bold mb-3">
              PICA Employee Portal
            </h1>

            <p className="text-blue-100">
              Manage vouchers and approvals seamlessly
            </p>

          </div>
        </div>
      </div>

      {/* Right side (Form area) */}
      <div className="flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
          {children}
        </div>
      </div>

    </div>
  );
}