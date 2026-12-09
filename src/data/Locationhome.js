// Background images live in public/images/Hero/
const ellaBg = "/images/Hero/Background-Ella.jpg";
const yalaBg = "/images/Hero/Background-Yala.jpg";
const weligamaBg = "/images/Hero/Background-Weligama.jpg";
const sigiriyaBg = "/images/Hero/Background-Sigiriya.jpg";

// Order here drives the autoplay sequence: Ella -> Yala -> Weligama -> Sigiriya.
export const locationHome = [
    {
        id: "ella",
        name: "Ella",
        subtitle: "Uva highlands & tea country",
        image: ellaBg,
    },
    {
        id: "yala-national-park",
        name: "Yala National Park",
        subtitle: "Leopards & open safari plains",
        image: yalaBg,
    },
    {
        id: "weligama",
        name: "Weligama",
        subtitle: "Sri Lanka's surf capital",
        image: weligamaBg,
    },
    {
        id: "sigiriya",
        name: "Sigiriya",
        subtitle: "Ancient rock fortress",
        image: sigiriyaBg,
    },
];