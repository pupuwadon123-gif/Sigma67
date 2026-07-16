import NavItem from './NavItem';

const SidebarNav = () => {
  return (
    <aside className="w-40 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Menu</h2>
      <nav>
        <NavItem text="Dashboard" />
        <NavItem text="Projects" />
        <NavItem text="Reports" />
        <NavItem text="Settings" />
      </nav>
    </aside>
  );
};

export default SidebarNav;