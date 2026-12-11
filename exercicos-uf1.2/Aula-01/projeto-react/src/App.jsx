import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css';
import { LogoIcon } from "./assets/icons/logo.jsx"    

function App() {
  const [count, setCount] = useState(0)

  const menu = [
  {
    id: 1,
    name: "Capuccino",
    description: "Café cremoso com leite",
    price: 10.99, 
  },
{
  id: 2,
  name: "Café expresso",
  description: "Café forte e arómatico",
  price: 5.99,
},
{
  id: 3,
  name: "Bolo de cenoura",
  description: "Bolo fofinho com cobertura de chocolate",
  price: 8.99,
},
];


  return (
    <>
   <header className="w-full bg-amber-950 flex items-center p-5 gap-5">
    <LogoIcon className="text-white w-16 h-16"/>
    <div className="flex flex-col gap-1 text-white items-start">
      <span className="font-bold text-xl">Café Morabeza</span>
      <span className="italic text-sm">Porque tudo combina com um cafezinho.</span>
    </div>
   </header>
   <main>
    <div>
      <ul className= "items-center bg-pink">
        {menu.map((item) => {
          return<li className="text-black w-20 h-20 items-center bg-pink">{`${item.id} : ${item.name} - ${item.price}`}</li>
        })}
      </ul>
    </div>
   </main>
    </>
  );
}

export default App;
