import { Link } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav className="w-full bg-red-500  text-white p-4 flex justify-between">
            <h1 className="font-bold text-xl">Farmácia Martins</h1>
            <ul className="flex gap-4">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/categorias">Categorias</Link></li>
            </ul>
        </nav>
    )
}


