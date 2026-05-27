import { useRef } from 'react';

function FormCepat() {
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    console.log('Nilai:', inputRef.current.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" ref={inputRef}
             defaultValue="CNC-01" />
      <button type="submit">Cari</button>
    </form>
  );
}
