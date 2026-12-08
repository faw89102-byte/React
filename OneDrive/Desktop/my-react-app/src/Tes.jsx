import { useState } from "react";

function Tes() {
  const [koleksi, setkoleksi] = useState([
    {
      id: 1,
      nama: "Porsche",
    },
    {
      id: 2,
      nama: "Lambo",
    },
  ]);

  const [tambah, settambah] = useState("");

  const handleTambah = (e) => {
    e.preventDefault();
    if (tambah.trim() === "") return;

    const koleksiBaru = {
      id: Date.now(),
      nama: tambah,
    };

    setkoleksi([...koleksi, koleksiBaru]);
    settambah("");
  };

  const handlehapus = (target) => {
    const cekHapus = koleksi.filter((prevhapus) => prevhapus.id !== target);
    setkoleksi(cekHapus);
  };

  return (
    <>
      <div>
        {/* ISI ARRAY */}
        <ul>
          {koleksi.map((item) => (
            <li key={item.id}>
              {item.nama}

              <button type="button" onClick={() => handlehapus(item.id)}>
                Hapus
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleTambah}>
          <input
            type="text"
            required
            placeholder="Masukkan"
            value={tambah}
            onChange={(e) => settambah(e.target.value)}
          />

          <button type="submit">kirim</button>
        </form>
      </div>
    </>
  );
}

export default Tes;
