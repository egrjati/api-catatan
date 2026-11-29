// LAYER KOKI
import prisma from "../../lib/prisma.js";

function rapikanTanggal(catatan) {
  return {
    ...catatan,
    tanggal: catatan.tanggal.toISOString().slice(0, 10),
  };
}

// where = saringan (kayak WHERE di SQL)
// ?kategoriId=abc → WHERE kategoriId = 'abc' (cuma kategori itu)
// tanpa query     → kategoriId undefined → Prisma abaikan → semua data
export async function ambilSemua(kategoriId) {
  // findMany() === SELECT * FROM pengeluaran
  const semuaCatatan = await prisma.pengeluaran.findMany({
    where: { kategoriId },
    // diurutkan desc/asc
    orderBy: [{ tanggal: "desc" }, { createdAt: "desc" }],
    // include data kategori (nama, warna)
    include: { kategori: true },
  });
  // rapikanTanggal untuk setiap catatan
  return semuaCatatan.map((catatan) => {
    return rapikanTanggal(catatan);
  });
}

// Tambah Data
export async function tambahData(data) {
  const catatanBaru = await prisma.pengeluaran.create({
    data: {
      nama: data.nama,
      harga: data.harga,
      tanggal: new Date(data.tanggal),
      kategoriId: data.kategoriId,
    },
    // sertakan data kategori (nama, warna)
    include: { kategori: true },
  });
  return rapikanTanggal(catatanBaru);
}

// Hapus Data
export async function hapusData(id) {
  const catatanDihapus = await prisma.pengeluaran.delete({ where: { id } });
  return rapikanTanggal(catatanDihapus);
}

// Edit Data
export async function editData(id, data) {
  const catatanDiEdit = await prisma.pengeluaran.update({
    where: { id },
    data: {
      nama: data.nama,
      harga: data.harga,
      tanggal: new Date(data.tanggal),
      kategoriId: data.kategoriId,
    },
    // sertakan data kategori (nama, warna) untuk ditampilkan di frontend
    include: { kategori: true },
  });
  return rapikanTanggal(catatanDiEdit);
}
