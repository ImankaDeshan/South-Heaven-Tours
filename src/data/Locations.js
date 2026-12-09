const EllaImg = '/images/Location/Ella1.jpg';
const Sigiriya = '/images/Location/Sigiriya1.jpg';
const Yala = '/images/Location/Yala1.jpg';
const Weligama = '/images/Location/Weligama1.jpg';

export const categories = [
    "Surfing",
    "Whale Watching",
    "Safari & Wildlife",
    "Cultural Places",
    "Religious Places",
    "Hill Country",
    "Beach",
    "Nature Lovers",
];

export const locations = [
    {
        slug: "weligama",
        name: "Weligama",
        image: Weligama,
        description:
            "Weligama is a vibrant coastal town located in the Matara District along Sri Lanka's spectacular southern coast. Meaning \"Sandy Village\" in the native dialect, it sits inside a massive half-moon bay and has blossomed into Asia's ultimate hub for beginner surfers.",
    },
    {
        slug: "arugam-bay",
        name: "Arugam bay",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUVimNP5bztQacfjKErIKE7R8eY6XFvhZlGLyX-x9iZGeXSO3dZHcWoZEG&s=10", // 👈 still a URL – replace with a local import when available
        description:
            "Arugam Bay, known locally as \"Arugam Kudah\", is situated on the Indian Ocean in the dry zone of Sri Lanka's southeast coast, and a historic settlement of the ancient Batticaloa Territory. Arugam Kudah's literal Tamil translation is \"Bay of Cynodon dactylon\".",
    },
    {
        slug: "yala-national-park",
        name: "Yala National Park",
        image: Yala,
        description:
            "Yala National Park is a huge area of forest, grassland and lagoons bordering the Indian Ocean, in southeast Sri Lanka. It's home to wildlife such as leopards, elephants and crocodiles, as well as hundreds of bird species. Inland, Sithulpawwa is an ancient Buddhist monastery. Nearby caves contain centuries-old rock paintings.",
    },
    {
        slug: "ella",
        name: "Ella",
        image: EllaImg,
        description:
            "Ella is a small town in the Badulla District of Uva Province, Sri Lanka governed by Ella Pradeshiya Sabha. It is approximately 200 kilometres east of Colombo and is situated at an elevation of 1,041 metres above sea level. The area has a rich bio-diversity, dense with numerous varieties of flora and fauna.",
    },

    {
        slug: "sigiriya",
        name: "Sigiriya",
        image: Sigiriya,
        description: "Sigiriya, also known as Lion Rock, is an ancient rock fortress and palace ruin located in the northern Matale District near Dambulla in the Central Province of Sri Lanka. Designated a UNESCO World Heritage Site in 1982, this dramatic 200-meter-tall granite monolith rises abruptly out of the jungle plains and is often called the 'Eighth Wonder of the World'"
    },
];