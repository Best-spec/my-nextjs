export default function Header({name, surname}: {name?: string, surname?: string}) {
  return (
    <div className="w-full h-16 bg-gray-800 text-white flex items-center justify-center">
      <h1 className="text-xl font-bold">My Header</h1>
      <h1 className="text-xl font-bold">{name}</h1>
      <h1 className="text-xl font-bold">{surname}</h1>
    </div>
  );
}

export function Renderitems() {
    const items = ['home', 'about', 'feedback', 'other'];
    return (
        items.map((item) => (
            <Header key={item} name={item} surname={item}/>
        ))
    );
}