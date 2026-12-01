import { db } from "../firebase/firebase.js";

import {
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


const updates = {

    "1UD7fkzc6gIHkkRLp5Hc": {
        name: "Veg Loaded Pizza",
        image: "../image/food/pizza.jpg"
    },

    "kXqWU3pGjJEtH1p42m84": {
        name: "Veg Red Sauce Pasta",
        image: "../image/food/red-pasta.jpg"
    }

};


async function updateImages() {

    try {

        console.log("================================");
        console.log("STARTING 2 IMAGE UPDATE");
        console.log("================================");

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
        }

        console.log("");
        console.log("🎉 2 IMAGE UPDATE COMPLETE");

    } catch (error) {

        console.error(
            "❌ UPDATE FAILED:",
            error
        );

    }
}


updateImages();