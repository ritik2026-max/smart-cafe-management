import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


const targetNames = [
    "Veg Spring Roll",
    "French Fries",
    "Crispy Corn",
    "Baby Corn Chilli",
    "Pav Bhaji",
    "Chana Chilli",
    "Cheese Balls",
    "Honey Chilli Potato",
    "Chana Roast"
];


async function checkNineImages() {

    try {

        const snapshot =
            await getDocs(
                collection(db, "menu")
            );


        console.log("================================");
        console.log("CHECKING 9 ITEMS");
        console.log("================================");


        for (const menuDoc of snapshot.docs) {

            const item = menuDoc.data();

            const name =
                String(item.name || "").trim();


            if (
                targetNames.some(
                    target =>
                        target.toLowerCase() ===
                        name.toLowerCase()
                )
            ) {

                console.log({
                    id: menuDoc.id,
                    name: item.name,
                    category: item.category,
                    currentImage: item.image || "NO IMAGE"
                });

            }

        }


        console.log("================================");
        console.log("CHECK COMPLETE");
        console.log("================================");

    }

    catch (error) {

        console.error(
            "❌ Check failed:",
            error
        );

    }

}


checkNineImages();