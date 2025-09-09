import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { atualizar, buscar, cadastrar } from '../../../services/Service';
import ClipLoader from 'react-spinners/ClipLoader';
import type Categoria from '../../../model/Categoria';

function FormCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    name: '',
    description: '',
    requiresPrescription: false,
    active: true,
    unit: 0,
  });

  // Buscar categoria por id quando for edição
  async function buscarPorId(id: string) {
    await buscar(`/categorias/${id}`, setCategoria);
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  // Atualizar estado
  function atualizarEstado(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value, type } = e.target;
    setCategoria({
      ...categoria,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  }

  // Salvar categoria (POST ou PUT)
  async function salvarCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (id !== undefined) {
        await atualizar('/categorias', categoria, setCategoria);
        alert('Categoria atualizada com sucesso!');
      } else {
        await cadastrar('/categorias', categoria, setCategoria);
        alert('Categoria cadastrada com sucesso!');
      }
      retornar();
    } catch (error) {
      alert('Erro ao salvar a categoria');
    }

    setIsLoading(false);
  }

  function retornar() {
    navigate('/categorias');
  }

  return (
    <section className="grid place-items-center h-screen font-bold">
      <form
        className="flex flex-col gap-3 w-2/3 max-w-lg"
        onSubmit={salvarCategoria}
      >
        <h2 className="text-slate-900 text-3xl text-center">
          {id !== undefined ? 'Editar Categoria' : 'Cadastrar Categoria'}
        </h2>

        <div className="flex flex-col">
          <label htmlFor="name">Nome</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Nome"
            className="border-2 border-slate-700 rounded p-2"
            value={categoria.name}
            onChange={atualizarEstado}
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="description">Descrição</label>
          <textarea
            id="description"
            name="description"
            placeholder="Descrição"
            className="border-2 border-slate-700 rounded p-2"
            value={categoria.description}
            onChange={atualizarEstado}
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="requiresPrescription"
            name="requiresPrescription"
            checked={categoria.requiresPrescription}
            onChange={atualizarEstado}
          />
          <label htmlFor="requiresPrescription">Requer Prescrição</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="active"
            name="active"
            checked={categoria.active}
            onChange={atualizarEstado}
          />
          <label htmlFor="active">Ativo</label>
        </div>

        <div className="flex flex-col">
          <label htmlFor="unit">Unidades em estoque</label>
          <input
            type="number"
            id="unit"
            name="unit"
            placeholder="0"
            className="border-2 border-slate-700 rounded p-2"
            value={categoria.unit}
            onChange={atualizarEstado}
          />
        </div>

        <div className="flex justify-around gap-8 mt-4">
          <button
            type="button"
            onClick={retornar}
            className="rounded text-white bg-red-400 hover:bg-red-700 w-1/2 py-2"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded text-white bg-indigo-400 hover:bg-indigo-900 w-1/2 py-2 flex justify-center"
          >
            {isLoading ? <ClipLoader color="#ffffff" size={24} /> : 'Salvar'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default FormCategoria;