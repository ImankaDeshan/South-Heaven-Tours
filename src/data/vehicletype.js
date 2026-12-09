const miniCarsDark = '/images/Vehicle Icons/Dark/Mini Cars Dark.jpg';
const miniVansDark = '/images/Vehicle Icons/Dark/Mini Vans Dark.jpg';
const sedanDark = '/images/Vehicle Icons/Dark/Sedan Dark.jpg';
const vansDark = '/images/Vehicle Icons/Dark/Vans Dark.jpg';

const miniCarsLight = '/images/Vehicle Icons/Light/Mini cars Light.jpg';
const miniVansLight = '/images/Vehicle Icons/Light/Mini Vans Light.jpg';
const sedanLight = '/images/Vehicle Icons/Light/Sedan Light.jpg';
const vansLight = '/images/Vehicle Icons/Light/Vans Light.jpg';

const SuvLight = '/images/Vehicle Icons/Light/Suv Light.jpg';
const SuvDark = '/images/Vehicle Icons/Dark/Suv Dark.jpg';

export const vehicleTypes = [
    {
        id: "SHT-VT-001",
        name: "Economy Cars",
        image: {
            light: miniCarsLight,
            dark: miniCarsDark
        },
        persons: "1 - 3",
        luggage: "2 - 3",
        comfortability: 3,
        bestFor: ["Solo Travelers", "Couples", "City Tours", "Airport Transfers", "Budget Travels"]
    },
    {
        id: "SHT-VT-002",
        name: "Mini Vans",
        image: {
            light: miniVansLight,
            dark: miniVansDark
        },
        persons: "1 - 5",
        luggage: "2 - 3",
        comfortability: 4,
        bestFor: ["Small Families", "Short Tours", "Budget Group Travels", "Airport Transfers"]
    },
    {
        id: "SHT-VT-003",
        name: "Sedan Cars",
        image: {
            light: sedanLight,
            dark: sedanDark
        },
        persons: "1 - 3",
        luggage: "3 - 6",
        comfortability: 4,
        bestFor: ["Couples", "Long Distance Tours", "Airport Transfers", "Premium Travelers"]
    },
    {
        id: "SHT-VT-004",
        name: "Luxury Vans",
        image: {
            light: vansLight,
            dark: vansDark
        },
        persons: "5 - 10",
        luggage: "8 - 15",
        comfortability: 5,
        bestFor: ["Families", "Long Distance Tours", "Groups of Friends", "Round Tours"]
    },

    {
        id: "SHT-VT-005",
        name: "Luxury Suvs",
        image: {
            light: SuvLight,
            dark: SuvDark
        },
        persons: "1 - 4",
        luggage: "4 - 8",
        comfortability: 5,
        bestFor: ["Families", "Long Distance Tours", "Airport Transfers", "Luxury Travels"]
    }
];
