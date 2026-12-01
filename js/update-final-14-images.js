import { db } from "../firebase/firebase.js";
import {
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const updates = {
    "2X4J6Eii6msD5doxlpEk": {
        name: "Oreo Shake",
        image: "../image/food/oreo-shake.jpg"
    },

    "6syU0s2EZmbp0Ipfp05Z": {
        name: "Blue Lagoon",
        image: "../image/food/blue-lagoon.jpg"
    },

    "834Yje6ZcGdtVypav8Ea": {
        name: "Mango Shake",
        image: "../image/food/mango-shake.jpg"
    },

    "DUUG2QXVRXhx0buAGTSp": {
        name: "Fresh Lime Soda",
        image: "../image/food/fresh-lime-soda.jpg"
    },

    "Jt2ptaTiaHKaZNtq7UsU": {
        name: "Chocolate Shake",
        image: "../image/food/chocolate-shake.jpg"
    },

    "UCotctdyDXTlXz6Bf1jU": {
        name: "Cold Coffee",
        image: "../image/food/cold-coffee.jpg"
    },

    "VVQ7qWfJc5mV4QfZDRin": {
        name: "Cold Coffee With Ice Cream",
        image: "../image/food/cold-coffee-with-ice-cream.jpg"
    },

    "af9ndwx0Xf91hW5LD4hm": {
        name: "Strawberry Shake",
        image: "../image/food/strawberry-shake.jpg"
    },

    "ogRCLYB0H3V47ExgCe29": {
        name: "Virgin Mojito",
        image: "../image/food/virgin-mojito.jpg"
    },

    "qoRMKgepik8renCQeEVG": {
        name: "Masala Tea",
        image: "../image/food/masala-tea.jpg"
    },

    "K38NLnps7Xf5AuEAoFRe": {
        name: "Dal Makhani",
        image: "../image/food/dal-makhani.jpg"
    },

    "gn9EBUvOLLxtgGfHztTN": {
        name: "Dal Tadka",
        image: "../image/food/dal-tadka.jpg"
    },

    "5e7ijrAIOtVlMptuYieS": {
        name: "Stuffed Capsicum",
        image: "../image/food/stuffed-capsicum.jpg"
    },

    "XLCl7dHli5t6yaVU4zzj": {
        name: "Masala Chaap",
        image: "../image/food/masala-chaap.jpg"
    }
};


async function updateImages() {

    console.log("================================");
    console.log("🚀 FINAL 14 IMAGE UPDATE");
    console.log("================================");

    let updated = 0;
    let failed = 0;

    for (const [id, item] of Object.entries(updates)) {

        try {

            await updateDoc(
                doc(db, "menu", id),
                {
                    image: item.image
                }
            );

            console.log(
                `✅ ${item.name} → ${item.image}`
            );

            updated++;

        } catch (error) {

            console.error(
                `❌ ${item.name} FAILED`,
                error
            );

            failed++;
        }
    }

    console.log("");
    console.log("================================");
    console.log("🎉 UPDATE COMPLETE");
    console.log(`✅ Updated: ${updated}`);
    console.log(`❌ Failed: ${failed}`);
    console.log("================================");
}


updateImages();