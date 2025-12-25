interface HeaderProps {
  title: string;
  description: string;
}

function Header({ title, description }: HeaderProps) {
  return (
    <header className="bg-gray-800 text-white px-6 py-6 border-b border-gray-700 flex flex-col gap-1">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-gray-300 text-sm">{description}</p>
    </header>
  );
}

export default Header;
