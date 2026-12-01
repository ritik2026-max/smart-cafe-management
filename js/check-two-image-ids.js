import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const targetNames = [
    "Veg Loaded Pizza",
    "Veg Red Sauce Pasta"
];

async function checkItems() {
    try {
        const snapshot = await getDocs(collection(db, "menu"));

        for (const menuDoc of snapshot.docs) {
            const item = menuDoc.data();

            const name = String(item.name || "").trim();

            if (targetNames.some(
                target => target.toLowerCase() === name.toLowerCase()
            )) {
                console.log({
                    id: menuDoc.id,
                    name: item.name,
                    category: item.category,
                    currentImage: item.image
                });
            }
        }

        console.log("✅ ID CHECK COMPLETE");
    } catch (error) {
        console.error("❌ Check failed:", error);
    }
}

checkItems();