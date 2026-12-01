import { db } from "../firebase/firebase.js";

import {
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


const updates = {

    // =========================
    // 🍕 PIZZA
    // =========================

    "A1AykHMlhYiNxUrXKLDh": {
        name: "Farmhouse Pizza",
        image: "../image/food/pizza.jpg"
    },

    "WQOZCCJ0hWxxeYER9k5g": {
        name: "The Sky Special Pizza",
        image: "../image/food/pizza.jpg"
    },

    "qz5NaaJaxpdEPk5xJl55": {
        name: "Baby Corn Pizza",
        image: "../image/food/pizza.jpg"
    },

    "tSDEpRwIcqlA622rRxNA": {
        name: "Mushroom Pizza",
        image: "../image/food/pizza.jpg"
    },

    "zMBR99u134sKjsq9vCTp": {
        name: "Corn Cheese Pizza",
        image: "../image/food/pizza.jpg"
    },


    // =========================
    // 🍝 PASTA
    // =========================

    "a5Z2hgrot5BpKVDnlEHV": {
        name: "Veg Pink Sauce Pasta",
        image: "../image/food/red-pasta.jpg"
    },

    "y7qlpcxx339dhq6ZSolL": {
        name: "Cheese Pasta",
        image: "../image/food/white sauce pasta.jpg.png"
    },


    // =========================
    // 🔥 TANDOOR
    // =========================

    "ja2Ofq6RUAbJhX4A95wT": {
        name: "Tandoori Mushroom",
        image: "../image/food/paneer-tikka.jpg"
    },

    "vc1ktZUNlrSzR4wsvetw": {
        name: "Tandoori Aloo",
        image: "../image/food/paneer-tikka.jpg"
    }

};


async function updateRemainingImages() {

    console.log("========================================");
    console.log("🍽️ SKY HOUSE CAFE");
    console.log("📸 REMAINING IMAGE UPDATE");
    console.log("========================================");

    let updated = 0;

    try {

        for (const [id, item] of Object.entries(updates)) {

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
        }

        console.log("");
        console.log("========================================");
        console.log("🎉 UPDATE COMPLETE");
        console.log("========================================");
        console.log(`✅ Updated: ${updated}`);
        console.log("========================================");

    } catch (error) {

        console.error("");
        console.error("❌ UPDATE FAILED");
        console.error(error);

    }
}

updateRemainingImages();