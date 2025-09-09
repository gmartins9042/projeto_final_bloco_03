import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { buscar } from '../../../services/Service'
import CardCategoria from '../cardcartegoria/CardCategoria'
import type Categoria from '../../../model/Categoria'



function ListarCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([])

  async function listarCategorias() {
    await buscar('/categorias', setCategorias)
  }

  useEffect(() => {
    listarCategorias()
  }, [])

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-end mb-4">
        <Link 
          to="/cadastrocategoria"
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-700 font-bold"
        >
          Cadastrar Categoria
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categorias.map((categoria) => (
          <CardCategoria key={categoria.id} categoria={categoria} />
        ))}
      </div>
    </div>
  )
}

export default ListarCategorias