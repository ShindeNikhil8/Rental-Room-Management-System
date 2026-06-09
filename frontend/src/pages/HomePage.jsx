const HomePage = () => {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-8 shadow-md">
        <h1 className="text-3xl font-semibold text-slate-900">Welcome to Rental Management</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          This admin panel is designed for enterprise-grade rental property operations with owner and tenant workflows,
          multi-property support, financial modules, and secure access control.
        </p>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {['Properties', 'Rooms', 'Tenants', 'Reports'].map((item) => (
          <div key={item} className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg">
            <h2 className="text-xl font-semibold">{item}</h2>
            <p className="mt-2 text-slate-300">Enterprise-grade overview and quick access.</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;
