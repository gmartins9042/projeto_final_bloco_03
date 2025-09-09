import axios from "axios";
import type Categoria from "../assets/model/Categoria";

const api = axios.create({
  baseURL: "http://localhost:4000",
});

export const buscar = async (url: string, setDados: (dados: any) => void) => {
  try {
    const resposta = await api.get(url);
    setDados(resposta.data);
  } catch (error) {
    console.error("Erro ao buscar:", error);
  }
};

export const cadastrar = async (
  url: string,
  dados: Categoria,
  setDados: (dados: Categoria) => void
) => {
  const resposta = await api.post(url, dados);
  setDados(resposta.data);
};

export const atualizar = async (
  url: string,
  dados: Categoria,
  setDados: (dados: Categoria) => void
) => {
  const resposta = await api.put(url, dados);
  setDados(resposta.data);
};

export const deletar = async (url: string) => {
  await api.delete(url);
};
