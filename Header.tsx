// TODO (Step 3): Build the Header component
// It should display the app title as a large centered heading.

const Header = () => {
  return (
    <div className="text-6xl text-amber-100 font-lexend text-center">
      ASAYEL Ramadan Board
      <div className="text-xl text-amber-200 mt-4 opacity-80">
    {new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
</div>
<div className="mt-2 text-amber-300 font-bold bg-white/10 py-1 px-4 rounded-full inline-block">
    🌙 خمسة مهام بانتظارك اليوم
</div>
    </div>
    
  );
};

export default Header;