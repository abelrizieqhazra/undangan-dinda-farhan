/**
 * KONFIGURASI UNDANGAN DIGITAL ADAT MINANGKABAU
 * ------------------------------------------------------------------
 * Cukup ubah data di bawah ini untuk menyesuaikan nama mempelai,
 * orang tua, tanggal, lokasi, rekening, galeri, dan musik latar.
 */
window.INVITATION_DATA = {
  meta: {
    brandTitle: "Undangan Pernikahan — Dinda & Farhan",
    hashtag: "#DindaFarhanBaralek",
    monogram: "D & F",
    shortDate: "15 . 05 . 2027",
    displayDate: "Sabtu, 15 Mei 2027",
    city: "Bukittinggi, Sumatera Barat",
    // Nomor WhatsApp tujuan konfirmasi RSVP (format internasional tanpa + atau 0)
    whatsappNumber: "6281234567890",
    // Opsional: isi path file MP3 (mis. "assets/musik.mp3") jika ingin memakai lagu sendiri.
    // Jika dikosongkan "", sistem otomatis memainkan alunan ambient pentatonik bernuansa
    // Saluang & Talempong Minangkabau melalui Web Audio API.
    audioUrl: "",
    // Opsional: path gambar QRIS (mis. "assets/qris.png"). Jika "", akan menampilkan kartu QR ilustratif.
    qrisImageUrl: "",
    heroImage: "assets/hero-rumah-gadang.jpg",
  },

  couple: {
    bride: {
      nickname: "Dinda",
      fullName: "Dinda Maharani, S.Ars.",
      roleTitle: "Anak Daro",
      childOrder: "Putri kedua dari",
      father: "Bapak H. Darwis Sutan Rajo Endah",
      mother: "Ibu Hj. Rahmawati",
      clan: "Suku Koto · Bukittinggi",
      instagram: "https://instagram.com/",
      instagramHandle: "@dindamaharani",
      photo: "assets/bride-anak-daro.jpg",
    },
    groom: {
      nickname: "Farhan",
      fullName: "Farhan Maulana, S.T.",
      roleTitle: "Marapulai",
      childOrder: "Putra sulung dari",
      father: "Bapak H. Syahrul Datuk Rajo Mangkuto",
      mother: "Ibu Hj. Nurhayati",
      clan: "Suku Caniago · Padang Panjang",
      instagram: "https://instagram.com/",
      instagramHandle: "@farhanmaulana",
      photo: "assets/groom-marapulai.jpg",
    },
    couplePhoto: "assets/couple-minang.jpg",
  },

  opening: {
    salam: "Assalamu’alaikum Warahmatullahi Wabarakatuh",
    pasambahanQuote:
      "Siriah sakapua dalam carano, pinang sagatok panyambung raso. Duduak basamo bapaham satu, mananti langkah ka pelaminan.",
    pasambahanTranslation:
      "Dengan penuh rasa hormat dan kerendahan hati, kami bermohon doa restu Bapak/Ibu/Saudara/i.",
    invitationIntro:
      "Maha Suci Allah SWT yang telah menciptakan makhluk-Nya berpasang-pasangan. Dengan memohon rahmat dan ridho-Nya, kami bermaksud menyelenggarakan prosesi adat dan pernikahan putra-putri kami:",
    quranVerse:
      "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
    quranSource: "QS. Ar-Rum : 21",
  },

  events: [
    {
      id: "malam-bainai",
      label: "Prosesi Adat",
      title: "Malam Bainai",
      dateText: "Jumat, 14 Mei 2027",
      timeText: "19.30 – 22.00 WIB",
      venueName: "Rumah Gadang Keluarga",
      venueAddress: "Jl. Veteran No. 18, Guguak Panjang, Bukittinggi, Sumatera Barat",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Guguak+Panjang+Bukittinggi+Sumatera+Barat",
      calendarStart: "2027-05-14T19:30:00+07:00",
      calendarEnd: "2027-05-14T22:00:00+07:00",
      note: "Malam doa restu dan pemasangan inai bagi Anak Daro bersama keluarga besar.",
    },
    {
      id: "akad-nikah",
      label: "Ijab Kabul",
      title: "Akad Nikah",
      dateText: "Sabtu, 15 Mei 2027",
      timeText: "08.00 – 10.00 WIB",
      venueName: "Balai Adat Istano Bundo",
      venueAddress: "Jl. Jenderal Sudirman No. 48, Bukittinggi, Sumatera Barat",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bukittinggi+Sumatera+Barat",
      calendarStart: "2027-05-15T08:00:00+07:00",
      calendarEnd: "2027-05-15T10:00:00+07:00",
      note: "Dimohon hadir 15 menit sebelum prosesi akad berlangsung.",
      isCountdownTarget: true,
    },
    {
      id: "baralek-gadang",
      label: "Resepsi & Manjapuik Marapulai",
      title: "Baralek Gadang",
      dateText: "Sabtu, 15 Mei 2027",
      timeText: "11.00 – 16.00 WIB",
      venueName: "Balairung Utama Istano Bundo",
      venueAddress: "Jl. Jenderal Sudirman No. 48, Bukittinggi, Sumatera Barat",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jam+Gadang+Bukittinggi+Sumatera+Barat",
      calendarStart: "2027-05-15T11:00:00+07:00",
      calendarEnd: "2027-05-15T16:00:00+07:00",
      note: "Santap bersama hidangan adat Minangkabau serta ramah tamah keluarga.",
    },
  ],

  dressCode: {
    title: "Nuansa Busana & Adat",
    description:
      "Kehadiran Anda dengan busana sopan bernuansa Marawa — merah marun, emas songket, hitam legam, atau gading hangat — akan semakin memuliakan suasana alek kami.",
    swatches: [
      { name: "Marun", hex: "#5C111E" },
      { name: "Emas", hex: "#D8AE5E" },
      { name: "Hitam", hex: "#1B1213" },
      { name: "Gading", hex: "#EFE4CC" },
    ],
  },

  loveStory: [
    {
      date: "Agustus 2023",
      title: "Pertemuan di Tanah Ranah",
      text: "Pertama kali bersua dalam sebuah pameran arsitektur Rumah Gadang di Bukittinggi. Percakapan singkat tentang filosofi gonjong dan ukiran pucuak rabuang menjadi awal langkah yang tak terduga.",
    },
    {
      date: "Desember 2024",
      title: "Saling Mengenal & Menguatkan",
      text: "Waktu mempertemukan kedua cara pandang kami dalam kehangatan keluarga. Jarak antara Bandung dan Bukittinggi justru mengajarkan arti sabar, doa, dan pulang.",
    },
    {
      date: "Oktober 2026",
      title: "Batimbang Tando",
      text: "Di hadapan niniak mamak, bundo kanduang, serta sanak saudara dari kedua pihak, kedua keluarga bertukar tanda sebagai ikatan adat menuju gerbang rumah tangga.",
    },
    {
      date: "Mei 2027",
      title: "Langkah Menuju Pelaminan",
      text: "InsyaAllah, dengan restu orang tua dan doa seluruh handai taulan, kami menyatukan janji suci dalam bingkai adat basandi syarak, syarak basandi Kitabullah.",
    },
  ],

  gallery: [
    {
      src: "assets/couple-minang.jpg",
      caption: "Dinda & Farhan — Serambi Rumah Gadang",
      aspect: "tall",
    },
    {
      src: "assets/pelaminan-minang.jpg",
      caption: "Pelaminan berhiaskan tabir merah marun dan benang emas",
      aspect: "wide",
    },
    {
      src: "assets/songket-still-life.jpg",
      caption: "Suntiang Gadang, Songket Pandai Sikek, dan melati putih",
      aspect: "wide",
    },
    {
      src: "assets/highland-minang.jpg",
      caption: "Fajar berkabut di lembah Ranah Minang",
      aspect: "wide",
    },
    {
      src: "assets/bride-anak-daro.jpg",
      caption: "Anak Daro dalam balutan Baju Kurung Basiba & Suntiang",
      aspect: "portrait",
    },
    {
      src: "assets/groom-marapulai.jpg",
      caption: "Marapulai dengan Deta Saluak dan Songket Pandai Sikek",
      aspect: "portrait",
    },
  ],

  gifts: {
    intro:
      "Doa restu Bapak/Ibu/Saudara/i adalah karunia paling berharga bagi kami. Namun apabila bermaksud memberikan tanda kasih, dapat disampaikan melalui jalur berikut:",
    accounts: [
      {
        bank: "Bank Nagari",
        code: "118",
        number: "21000215849201",
        holder: "Dinda Maharani",
        accent: "maroon",
      },
      {
        bank: "Bank Syariah Indonesia (BSI)",
        code: "451",
        number: "7194826350",
        holder: "Farhan Maulana",
        accent: "ebony",
      },
    ],
    qrisLabel: "Dinda & Farhan — Baralek",
    qrisNmid: "ID1027150520270001",
    physicalAddress: {
      recipient: "Dinda Maharani & Farhan Maulana",
      phone: "0812-3456-7890",
      address: "Jl. Veteran No. 18, Guguak Panjang, Kota Bukittinggi, Sumatera Barat 26113",
    },
  },

  turutMengundang: [
    "Kel. Besar H. Mansyur Datuk Bandaro (Bukittinggi)",
    "Kel. Besar H. Zainal Sutan Marajo (Padang Panjang)",
    "Kel. Besar Hj. Aminah Bundo Kanduang (Payakumbuh)",
    "Niniak Mamak, Alim Ulama & Cadiak Pandai Suku Koto & Caniago",
  ],

  closing: {
    pantun:
      "Ka parak mambali lado, singgah sabanta ka pasa bawah.\nKok salah kami bapaham badoa, tarimo kasih sarato salam hormat kami sampaikan.",
    thankYou:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.",
    salamPenutup: "Wassalamu’alaikum Warahmatullahi Wabarakatuh",
  },

  initialWishes: [
    {
      name: "Dr. Irwan Datuk Bagindo & Kel.",
      attendance: "Hadir",
      guests: 2,
      message:
        "Salamaik menempuh hidup baru untuk Dinda jo Farhan. Semoga menjadi keluarga sakinah, mawaddah, warahmah, rukun sampai ka anak cucu.",
      time: "2 jam yang lalu",
      likes: 8,
    },
    {
      name: "Aulia Rahma",
      attendance: "Hadir",
      guests: 2,
      message:
        "MasyaAllah tabarakallah! Indah bana tema adatnyo. Sampai basuo di Bukittinggi bulan Mei nanti ya Dinda & Farhan!",
      time: "5 jam yang lalu",
      likes: 5,
    },
    {
      name: "Rizky Pratama",
      attendance: "Hadir",
      guests: 1,
      message:
        "Barakallahu lakuma wa baraka ‘alaikuma wa jama’a bainakuma fi khair. Lancar sampai hari H bro Farhan!",
      time: "1 hari yang lalu",
      likes: 6,
    },
    {
      name: "Hj. Fatimah & Keluarga",
      attendance: "Ragu",
      guests: 2,
      message:
        "Doa terbaik dari rantau di Jakarta. InsyaAllah kami usahakan pulang basamo untuk menghadiri baralek gadang.",
      time: "2 hari yang lalu",
      likes: 4,
    },
    {
      name: "Nadia Putri S.Ars.",
      attendance: "Berhalangan",
      guests: 1,
      message:
        "Mohon maaf belum bisa hadir langsung karena tugas di luar negeri. Semoga pernikahan Dinda & Farhan senantiasa dilimpahi berkah dan kebahagiaan.",
      time: "3 hari yang lalu",
      likes: 7,
    },
  ],
};
