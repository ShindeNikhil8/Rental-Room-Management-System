import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Search', path: '/search' },
  { label: 'History', path: '/history' },
  { label: 'Properties', path: '/properties' },
  { label: 'Tenants', path: '/tenants' },
  { label: 'Rents', path: '/rents' },
  { label: 'Deposits', path: '/deposits' },
  { label: 'Electricity', path: '/electricity' },
  { label: 'Documents', path: '/documents' },
  { label: 'Vehicles', path: '/vehicles' },
  { label: 'Expenses', path: '/expenses' },
  { label: 'Maintenance', path: '/maintenance' },
  { label: 'Visitors', path: '/visitors' },
  { label: 'Complaints', path: '/complaints' }
];

const Sidebar = () => {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white px-6 py-8 lg:block">
      <div className="mb-8 text-xl font-semibold text-slate-900">Owner Panel</div>
      <nav className="space-y-3">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
