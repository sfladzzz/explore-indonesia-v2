export type Region = {
    id: number
    name: string
    description: string
    // Foto wilayah boleh kosong. Isi setelah ada foto berlisensi bebas.
    image?: string
}

export const region: Region[] = [
    {
        id: 1,
        name: "Sumatra",
        description: "Danau vulkanik, hutan hujan, dan budaya pesisir dari Aceh sampai Lampung.",
    },
    {
        id: 2,
        name: "Jawa",
        description: "Kawah, pegunungan, dan kota bersejarah di pulau terpadat Indonesia.",
    },
    {
        id: 3,
        name: "Kalimantan",
        description: "Hutan tropis, sungai besar, dan budaya Dayak.",
    },
    {
        id: 4,
        name: "Sulawesi",
        description: "Pantai, taman laut, dan tradisi adat dari Toraja sampai Bunaken.",
    },
    {
        id: 5,
        name: "Bali & Nusa Tenggara",
        description: "Pantai, pulau, dan upacara adat dari Bali sampai Komodo.",
    },
    {
        id: 6,
        name: "Papua",
        description: "Terumbu karang dan pulau-pulau karst di timur Indonesia.",
    },
]
