import { useState } from "react";

function KartuProfil() {
  const [koleksi, setkoleksi] = useState([
    {
      id: 1,
      mobil: "Nissan Skyline GT-R R33",
    },
    {
      id: 2,
      mobil: "Porsche 911 GT3 R",
    },
  ]);
  const [data, setkirim] = useState("");

  const HandleTambah = (e) => {
    e.preventDeafult();
    if (kirim.trim === "") return;

    const newdata = {
      id: Date.now(),
      mobil: data,
    };

    setkoleksi([...koleksi, newdata]);
    setkirim("");
  };

  const Handlefungsihapus = (idTarget) => {
    const hapus = koleksi.filter((item) => item.id !== idTarget);
    setkoleksi(hapus);
  };

  return (
    <>
      <div>
        <ul>
          {koleksi.map((item) => (
            <li key={item.id}>
              {" "}
              {item.mobil}
              <button type="button" onClick={() => Handlefungsihapus(item.id)}>
                Hapus
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={HandleTambah}>
          <input
            onChange={(e) => setkirim(e.target.value)}
            type="text"
            placeholder="Masukkan daftar diecast terbaru"
            required
            value={data}
          />

          <button type="submit">Kirim</button>
        </form>
      </div>
    </>
  );
}

export default KartuProfil;
