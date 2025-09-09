import { Link } from 'react-router-dom';
import type Categoria from '../../../model/Categoria';


interface Props {
  categoria: Categoria;
}

function CardCategoria({ categoria }: Props) {
  return (
    <div className='border flex flex-col rounded-2xl overflow-hidden justify-between'>
      <header className='py-2 px-6 bg-indigo-800 text-white font-bold text-2xl'><h1>Categoria</h1></header>
      
      <div className="p-8 text-3xl bg-slate-200 h-full">
        <h2 className='text-blue-700 text-3xl font-bold'>{categoria.name}</h2>
        <p className='text-lg'>{categoria.description}</p>
        <p className='text-lg'>
          Prescrição obrigatória: {categoria.requiresPrescription ? 'Sim ✅' : 'Não ❌'}
        </p>
        <p className='text-lg'>Status: {categoria.active ? 'Ativo ✅' : 'Inativo ❌'}</p>
        <p className='text-lg'>Unidades em estoque: {categoria.unit}</p>
      </div>

      <div className='flex'>
        <Link
          to={`/editarcategoria/${categoria.id}`}
          className='w-full text-slate-100 bg-indigo-400 hover:bg-indigo-800 flex items-center justify-center py-2'
        >
          <button>Editar</button>
        </Link>
        <Link
          to={`/deletarcategoria/${categoria.id}`}
          className='text-slate-100 bg-red-400 hover:bg-red-700 w-full flex items-center justify-center'
        >
          <button>Deletar</button>
        </Link>
      </div>
    </div>
  );
}

export default CardCategoria;
