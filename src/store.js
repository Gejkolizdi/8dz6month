import { create } from "zustand";

const useCharactersStore = create((set) => ({
  characters: [],
  getCharacters: async () => {
    try {
      const res = await fetch("https://rickandmortyapi.com/api/character");
      const data = await res.json();
      set({ characters: data.results }); 
    } catch (err) {
      console.error(err);
    }
  },
}));

export default useCharactersStore;
