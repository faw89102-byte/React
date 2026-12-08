import { useState } from "react";

export default function App() {
  // 1. State untuk menampung input form (Key-Value)
  const initialForm = {
    namaMobil: "",
    merk: "Hot Wheels",
    skala: "1:64",
    harga: "",
  };
  const [formData, setFormData] = useState(initialForm);

  // 2. State untuk daftar koleksi (Array of Objects)
  const [koleksi, setKoleksi] = useState([
    {
      id: 1,
      namaMobil: "Nissan Skyline GT-R BCNR33",
      merk: "Hot Wheels",
      skala: "1:64",
      harga: 45000,
    },
  ]);

  // TODO 1: Buat fungsi handleChange dinamis menggunakan [e.target.name]
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // TODO 2: Buat fungsi handleSubmit untuk menyimpan formData ke state koleksi
  const handleSubmit = (e) => {
    e.preventDefault();
    // 1. Cek jika formData.namaMobil.trim() kosong, hentikan fungsi (return)
    // 2. Buat objek itemBaru dengan id unik (Date.now()) dan konversi harga ke Number(formData.harga)
    // 3. Masukkan itemBaru ke state koleksi menggunakan spread operator
    // 4. Reset formData kembali ke initialForm
    if (formData.namaMobil.trim() === "") return;

    const koleksiBaru = {
      id: Date.now(),
      namaMobil: formData.namaMobil,
      merk: formData.merk,
      skala: formData.skala,
      harga: Number(formData.harga),
    };

    setKoleksi([...koleksi, koleksiBaru]);
    setFormData(initialForm);
  };

  // TODO 3: Buat fungsi handleHapus berdasarkan idTarget menggunakan .filter()
  const handleHapus = (idTarget) => {
    const hapus = koleksi.filter((prevHapus) => prevHapus.id !== idTarget);
    setKoleksi(hapus);
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "20px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Katalog Diecast Saya</h1>

      {/* FORM INPUT */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          name="namaMobil"
          placeholder="Nama Mobil (contoh: Porsche 911 GT3 RS)"
          value={formData.namaMobil}
          onChange={handleChange}
        />

        <select name="merk" value={formData.merk} onChange={handleChange}>
          <option value="Hot Wheels">Hot Wheels</option>
          <option value="Mini GT">Mini GT</option>
          <option value="Almost Real">Almost Real</option>
        </select>

        <input
          type="text"
          name="skala"
          placeholder="Skala"
          value={formData.skala}
          onChange={handleChange}
        />

        <input
          type="number"
          name="harga"
          placeholder="Harga (Rp)"
          value={formData.harga}
          onChange={handleChange}
        />

        <button type="submit">Tambah Koleksi</button>
      </form>

      {/* DAFTAR KOLEKSI */}
      <div>
        <h2>Daftar Koleksi ({koleksi.length})</h2>

        {/* TODO 4: Render array 'koleksi' menggunakan .map() */}
        {/* Tampilkan namaMobil, merk, skala, harga, dan tombol Hapus (type="button") */}
        {koleksi.map((item) => (
          <li key={item.id}>
            {item.namaMobil} - {item.merk} ({item.skala}) - Rp{item.harga}
            <button type="button" onClick={() => handleHapus(item.id)}>
              Hapus
            </button>
          </li>
        ))}
      </div>
    </div>
  );
}
