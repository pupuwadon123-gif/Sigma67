const NavItem = ({ text }) => {
  return (
    <a href="#" className="block p-3 mb-2 text-gray-700 bg-gray-50 hover:bg-blue-100 hover:text-blue-700 rounded-md transition-colors font-medium">
      {text}
    </a>
  );
};

export default NavItem;