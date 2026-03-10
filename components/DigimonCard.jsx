import { useEffect, useState } from "react";

export const Card = () => {

  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  
useEffect(() => {
    fetch("https://digi-api.com/api/v1/digimon?pageSize=10")
      .then((res) => res.json())
      .then((res) => setData(res.content));
  }, []);

  
const addDigimon = () => {

    if (name === "" || image === "") {
      setError("Pone el nombre y la iamgen url pues");
      return;
    }

    const newDigimon = {
      id: Date.now(),
      name: name,
      image: image
    };

    setData([...data, newDigimon]);

    setName("");
    setImage("");
    setError("");
  };






console.log('SI?')
const deleteDigimon = (id) => {
  const newList = data.filter((d) => d.id !== id);
  setData(newList);
  };
 console.log('No funciona la URL hijueputa')
  return (
    <>

      <h2>Agregar Digimon</h2>

      <input
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="URL de imagen"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button onClick={addDigimon}>agrega el digimo</button>

      {error && <p>{error}</p>}

      <hr />

      <h2>La ILsta</h2>

      {data.map((digimon, index) => (
        <div key={digimon.id || index}>

          <h3>{digimon.name}</h3>

          <img src={digimon.image} />

          <br />

          <button onClick={() => deleteDigimon(digimon.id)}>
            Elimina este digimon
          </button>

          <hr />

        </div>
      ))}

    </>
  );
};
console.log('Vamos a ver si funcione porfavorrr')