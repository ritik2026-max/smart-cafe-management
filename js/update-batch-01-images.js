import { db } from "../firebase/firebase.js";

import {
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


const imageUpdates = {

    // 1. Shahi Paneer
    "40bYlI1kAVNbxdXZ12lS": {
        name: "Shahi Paneer",
        image: "../image/food/shahi-paneer.jpg"
    },

    // 2. Chilli Paneer
    "FPOFPjVzLbC2v629ulW1": {
        name: "Chilli Paneer",
        image: "../image/food/chilli-paneer.jpg"
    },

    // 3. Paneer Lababdar
    "Gb90tf2DJ9xSJLa3luY2": {
        name: "Paneer Lababdar",
        image: "../image/food/paneer-lababdar.jpg"
    },

    // 4. Kadhai Paneer
    "JWVIK9Rg0TY6S9VOiWYi": {
        name: "Kadhai Paneer",
        image: "../image/food/kadhai-paneer.jpg"
    },

    // 5. Chilli Mushroom
    "Kb5DliMiQstLUuCxxk7h": {
        name: "Chilli Mushroom",
        image: "../image/food/chilli-mushroom.jpg"
    },

    // 6. Paneer Do Pyaza
    "QYklJDUwVE6FAGGgjlLg": {
        name: "Paneer Do Pyaza",
        image: "../image/food/paneer-do-pyaza.jpg"
    },

    // 7. Paneer Butter Masala
    "So5CescvqUpLBeI4zLHC": {
        name: "Paneer Butter Masala",
        image: "../image/food/paneer-butter-masala.jpg"
    },

    // 8. Mushroom Masala
    "USUYfWsfAaF80xgwJunb": {
        name: "Mushroom Masala",
        image: "../image/food/mushroom-masala.jpg"
    },

    // 9. Matar Paneer
    "kmRvFkPCBrfBNfNHJfR4": {
        name: "Matar Paneer",
        image: "../image/food/matar-paneer.jpg"
    },

    // 10. Paneer Dosa
    "msD2WOQXZ2Xjke3ikUZG": {
        name: "Paneer Dosa",
        image: "../image/food/paneer-dosa.jpg"
    }
};


async function updateBatch01() {

    console.log("======================================");
    console.log("🚀 BATCH 1 IMAGE UPDATE");
    console.log("======================================");

    let updated = 0;
    let failed = 0;


    for (const [id, item] of Object.entries(imageUpdates)) {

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
                `❌ ${item.name} FAILED`
            );

            console.error(error);

            failed++;
        }
    }


    console.log("");
    console.log("======================================");
    console.log("🎉 BATCH 1 UPDATE COMPLETE");
    console.log("======================================");
    console.log(`✅ Updated: ${updated}`);
    console.log(`❌ Failed : ${failed}`);
    console.log("======================================");


    if (updated === 10 && failed === 0) {

        console.log("");
        console.log("🎉🎉 ALL 10 IMAGES UPDATED SUCCESSFULLY 🎉🎉");

    }
}


updateBatch01();