import { db } from "../firebase/firebase.js";

import {
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


// ========================================
// EXACT IMAGE UPDATE
// ========================================

const imageUpdates = {

    "9EaUXaP4BMrE809c0kDV": {
        name: "Paneer Tikka",
        image: "../image/food/paneer-tikka.jpg"
    },

    "BSXGzgdkL82o1xtNa1Rw": {
        name: "Afghani Chaap",
        image: "../image/food/afghani-chaap.jpg"
    },

    "L8B1HSeNPNMS0xeXhzqh": {
        name: "Malai Paneer Tikka",
        image: "../image/food/malai-paneer-tikka.jpg"
    },

    "Lo4pWHVMUkSkXsFG5ePL": {
        name: "Crispy Harabhara Kabab",
        image: "../image/food/crispy-harabhara-kabab.jpg"
    },

    "e3Qkme9QHtFScp9iiMkG": {
        name: "Chatpata Tandoori Chaap",
        image: "../image/food/chatpata-tandoori-chaap.jpg"
    },

    "smTpiMBZqG5EyggQFYy2": {
        name: "Achari Paneer Tikka",
        image: "../image/food/achari-paneer-tikka.jpg"
    }

};


// ========================================
// UPDATE FIRESTORE
// ========================================

async function updateSixImages() {

    try {

        console.log("================================");
        console.log("STARTING 6 IMAGE UPDATE");
        console.log("================================");


        for (const [id, item] of Object.entries(imageUpdates)) {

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
        console.log("================================");
        console.log("🎉 6 IMAGE UPDATE COMPLETE");
        console.log("================================");

    }

    catch (error) {

        console.error(
            "❌ UPDATE FAILED:",
            error
        );

    }

}


updateSixImages();