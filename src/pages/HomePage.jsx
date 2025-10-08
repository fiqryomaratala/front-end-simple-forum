import PostCard from '../components/PostCard.jsx';

// Data sementara, nanti ini akan diganti dari API
const mockPosts = [
  {
    id: 1,
    author: { name: 'Fikri Alamsyah', profilePic: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    date: 'Oct 8, 2025',
    title: 'Bagaimana Pendapat Kalian Tentang React Server Components?',
    text: 'Akhir-akhir ini banyak sekali perbincangan tentang React Server Components. Ada yang sudah coba implementasi di project production? Bagaimana impresinya sejauh ini?',
    likes: 120,
    comments: 45,
    views: 1800,
  },
  {
    id: 2,
    author: { name: 'Budi Santoso', profilePic: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' },
    date: 'Oct 7, 2025',
    title: 'Tailwind CSS vs. Styled Components: Mana Pilihanmu?',
    text: 'Tim kami sedang debat untuk styling di proyek baru. Saya pribadi suka pendekatan utility-first Tailwind, tapi yang lain lebih suka scoped-styles dari Styled Components. Apa plus minusnya menurut kalian?',
    likes: 250,
    comments: 89,
    views: 3200,
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#121212] text-white min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Kolom Kiri - Navigasi Samping (bisa ditambahkan nanti) */}
          <aside className="col-span-3 hidden lg:block">
            <div className="bg-[#2D2424] rounded-lg p-4 sticky top-24">
              <h3 className="font-bold text-lg mb-4">Menu</h3>
              {/* Tambahkan link navigasi di sini */}
            </div>
          </aside>

          {/* Kolom Tengah - Feed Utama */}
          <main className="col-span-12 lg:col-span-6">
            <div className="bg-[#2D2424] rounded-lg p-4 mb-6">
              <textarea
                className="w-full bg-[#121212] border border-gray-700 rounded py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Apa yang kamu pikirkan?"
              ></textarea>
              <button className="mt-2 w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200">
                Posting
              </button>
            </div>
            {mockPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </main>

          {/* Kolom Kanan - Info Pengguna (bisa ditambahkan nanti) */}
          <aside className="col-span-3 hidden lg:block">
            <div className="bg-[#2D2424] rounded-lg p-4 sticky top-24">
              <h3 className="font-bold text-lg mb-4">Profil Saya</h3>
              {/* Tambahkan info profil singkat di sini */}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}