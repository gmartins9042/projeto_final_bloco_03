import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { buscar, deletar } from '../../../services/Service'
import type Categoria from '../../../model/Categoria'

function DeleteCategoria() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [categoria, setCategoria] = useState<Categoria>()

  async function buscarPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria)
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id)
    }
  }, [id])

  async function deletarCategoria() {
    await deletar(`/categorias/${id}`)
    alert('Categoria apagada com sucesso!')
    retornar()
  }

  function retornar() {
    navigate('/categorias')
  }

  return (
    <div className="container mx-auto p-4 flex flex-col items-center gap-6">
      <h2 className="text-2xl font-bold text-center text-red-600">
        Deletar Categoria
      </h2>
      <p>Tem certeza que deseja apagar a categoria?</p>
      <p className="font-semibold">{categoria?.name}</p>

      <div className="flex gap-4">
        <button
          onClick={retornar}
          className="px-4 py-2 bg-gray-400 hover:bg-gray-600 text-white rounded"
        >
          Cancelar
        </button>
        <button
          onClick={deletarCategoria}
          className="px-4 py-2 bg-red-500 hover:bg-red-700 text-white rounded"
        >
          Deletar
        </button>
      </div>
    </div>
  )
}

export default DeleteCategoria
