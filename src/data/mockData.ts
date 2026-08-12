export interface Movie {
    name: string;
    rating: string;
    image: string;
}

export interface Show {
    name: string;
    rating: string;
    image: string;
}

export interface Anime {
    name: string;
    rating: number;
    image: string;
}

export const movies: Movie[] = [
    {
        name: "Avengers Endgame",
        rating: "8.9",
        image: "https://images.openai.com/static-rsc-4/W9-OE-aPGe4sjTIRrrp0QUPPJnkDBhD7Too7GDasHOgeJgPZLNA1sWufrn9kxXVKTvr2tGi3ZAuD65CiNRh1wqPrOVgSpN1MYW2gbBouitvd05vzRuFgqvysrRc3POd0q9wNHtAax_PtcmpvvcRfyYUFGuva9ivFdErvrRfyE0_xToe_YyQo3ztCQLtmrVIP?purpose=fullsize"
    },
    {
        name: "Jana Nayagan",
        rating: "9.2",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2s66dkvbu7a_XdUzleZwiFuqsF0U3mcVybKbuneHwKA&s=10"
    },
    {
        name: "Lucky Basker",
        rating: "8.8",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT42c-du5iVK7RklGe5jqG7Ja5d3l71QYDXbHrMtLZpCA&s"
    },
    {
        name: "King of Kotha",
        rating: "8.7",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREg7A-Vlx2TWbUvwDxRFygtuBEUNKoXU7Led-OvgTGVw&s=10"
    },
    {
        name: "KD",
        rating: "6.5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzPO1uomnK-u3F6f4v2MrBkTDPRq-371ZLjaicxWXuRQ&s=10"
    },
    {
        name: "Kantara",
        rating: "9.9",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFv52jxZ_axPafvvOtg5JsxYCEx2JYsAgEZnUDusyf7w&s=10"
    },
    {
        name: "K G F 1",
        rating: "9.5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQCNR6MjtD27B8CjTlIV8ztrSp83hGSbX0yFxDTPAMWg&s=10"
    },
    {
        name: "K G F 2",
        rating: "9.8",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMQKtVsNt-AD4k6jupKbgZu6k60EZsThDtMr5Wed36Zw&s=10"
    },
    {
        name: "Bahubali",
        rating: "9.3",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44Ezq0U-iST9sep6il0tcWkexmGm32B5Gy2QORIr64Q&s"
    },
    {
        name: "RRR",
        rating: "9.4",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTodMRFmlBiSP0GKDpIOfVoUFYwr3qBvlcWxMDZ2QjCoQ&s=10"
    },
    {
        name: "Toxic",
        rating: "9.9",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgvnOYbe9ZQmI5vwyYavpEVoDCmd0iM-tuNB38MMo2KA&s=10"
    },
    {
        name: "Peddi",
        rating: "7.5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgtlNF5cVWSJ5CxQ3UrNxx498e_Pae2J8CmlIt8ywPgg&s=10"
    },
    {
        name: "Nayak",
        rating: "7.0",
        image: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9680623_v_v7_aa.jpg"
    },
    {
        name: "Dhurandhar",
        rating: "9.0",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU1Xqn_Tw-5j4lg_Kiw9tyke4FBiHZFZqNpvl7kfY9gg&s=10"
    },
    {
        name: "Dhurandhar 2",
        rating: "9.5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwq0eWrnC8MxuuiVT8D-OyicTlfPL0mPaPwMvle8tNXg&s"
    },
    {
        name: "DNA",
        rating: "7.4",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0dk1qxFS4cdWPvk3hVq2UZx0BaPTxQTAvtc9oX99Q-Q&s=10"
    }
];

export const shows: Show[] = [
    {
        name: "Musafir",
        rating: "8.9",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlNd_H7YRo04SL2fBLYrPvfykmfhQYy1-zXcZIFGEZXw&s=10"
    },
    {
        name: "Adarsh Baal Vidyalaya",
        rating: "8.5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFSy2bnCWzevAaQLxELtFTzvG-i0y4hRIVSdHWorOsgw&s=10"
    },
    {
        name: "Thukra Ke Mera Pyaar",
        rating: "6.5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxYtl2ZlrNLwif75LMMVetPMxn-Fwtlbbyuf_RjlzYZQ&s=10"
    },
    {
        name: "Pritam and Pedro",
        rating: "7.5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQODkN92mFfza9REzDs1zXHW5EU37uKAWaug1WD-fzmGw&s=10"
    },
    {
        name: "Isakapatnam",
        rating: "8.2",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8Jtr1hOEbQOGfNPaLhCoKGxP82p_CFcnUNUxkqHNE4A&s=10"
    },
    {
        name: "Raktanchal",
        rating: "6.8",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg_ZXx_S681hip4PkVgjWTkUlPlRC_5vGqQws48frDUQ&s=10"
    },
    {
        name: "Gram Chikitsalay",
        rating: "7.2",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjYLtZLOct6YNCoBlocxv3PcM29A5k60UIboYzdtvTsg&s=10"
    },
    {
        name: "Raakh",
        rating: "7.5",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQO97W0qhlxxG3zSCFzlrsUfrj31tlJV1TdU_tOnrGMg&s=10"
    }
];

export const animes: Anime[] = [
    {
        name: "clevatess",
        rating: 8.6,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWPwoz5IzHqS1wWSfxC1sdXYnfmc_HBsGPONs3SS9biw&s=10"
    },
    {
        name: "re zero",
        rating: 8.6,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4QUBedG5k-zWLmBAK5qQ8Q6Wx9UtcT5e50bTbCNCW_A&s=10"
    },
    {
        name: "grand blue dreaming",
        rating: 8.1,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBqOv58PVLC_0ldQ7w1kCBLb9pZ-7CHMe6pR6MZ0qpNw&s=10"
    },
    {
        name: "sparks of tomorrow",
        rating: 8.9,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW4GYGLK7SGAL2VTj1pOiez-zpQNEG2ocWEGM8Y7QIeg&s=10"
    },
    {
        name: "mushoku tensei",
        rating: 8.2,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlQdc_49aJnXDUyEFLTZoATZYqnmXxfRmcE2bDexYobQ&s=10"
    },
    {
        name: "tomb raider king",
        rating: 9.1,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdPUZikwuOqMWFb27aF50pXGL0su_eGDVkB1I_qOXnnQ&s"
    },
    {
        name: "that time i got reincarnated as a slime",
        rating: 9.9,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwqVJSnK8Tc8tG4ATT6dI80r826BSAqdhLG6XU3xd6mg&s=10"
    },
    {
        name: "daemons of the shadow realm",
        rating: 8.7,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi2DR9iQSTLjGYN9gBirHhvJMZ11d1dtZpXqHmnTCYPQ&s"
    },
    {
        name: "trapped in a dating sim",
        rating: 7.3,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8frL08lNceTmS3GtCgmI_I89GvwEwx1YGgkWIirp3fw&s=10"
    },
    {
        name: "you and i are polar opposites",
        rating: 9.3,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsOkS55MCFBJ7IjjaW2vso75ysrAlInVnJSafmtOD7sQ&s=10"
    },
    {
        name: "from old country bumpkin",
        rating: 6.7,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuY5Ot-NynqdR3B1KNjEbkknOThHAeu6sLr8daKlElWA&s=10"
    },
    {
        name: "smoking behind the supermarket with you",
        rating: 8.5,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMVvl7flvibillNUeQATmb_0Dh4rrr88lmn1UFIegb9A&s=10"
    },
    {
        name: "the exiled heavy knight knows how to game the system",
        rating: 8.4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3EYIkAU-S7N5X9_wsJuSAx4gKZNrHEqeevoM5XOcsJA&s=10"
    }
];
