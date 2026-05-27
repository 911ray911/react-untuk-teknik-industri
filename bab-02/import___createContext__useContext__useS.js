import { createContext, useContext, useState }
  from 'react';

const TemaContext = createContext();

function PenyediaTema({ children }) {
  const [gelap, setGelap] = useState(false);
  return (
    <TemaContext.Provider value={{ gelap, setGelap }}>
      {children}
    </TemaContext.Provider>
  );
}

function useTema() {
  return useContext(TemaContext);
}
