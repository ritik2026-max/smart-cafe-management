import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs,
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


const imageMapping = {
    "Chatpata Tandoori Chaap|tandoor starter":
        "../image/food/chatpata-tandoori-chaap.jpg",

    "Crispy Harabhara Kabab|tandoor starter":
        "../image/food/crispy-harabhara-kabab.jpg",

    "Paneer Tikka|tandoor starter":
        "../image/food/paneer-tikka.jpg",

    "Chana Chilli|starter":
        "../image/food/chana-chilli.jpg",

    "Chana Roast|starter":
        "../image/food/chana-roast.jpg",

    "Pav Bhaji|starter":
        "../image/food/pav-bhaji.jpg",

    "Baby Corn Chilli|starter":
        "../image/food/baby-corn-chilli.jpg",

    "Cheese Balls|starter":
        "../image/food/cheese-balls.jpg",

    "Veg Spring Roll|starter":
        "../image/food/veg-spring-roll.jpg",

    "Crispy Corn|starter":
        "../image/food/crispy-corn.jpg",

    "Honey Chilli Potato|starter":
        "../image/food/honey-chilli-potato.jpg",

    "French Fries|starter":
        "../image/food/french-fries.jpg",

    "Achari Paneer Tikka|tandoor starter":
        "../image/food/achari-paneer-tikka.jpg",

    "Malai Paneer Tikka|tandoor starter":
        "../image/food/malai-paneer-tikka.jpg",

    "Afghani Chaap|tandoor starter":
        "../image/food/afghani-chaap.jpg"
};


function normalizeCategory(category) {
    return String(category || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}


async function updateImages() {

    try {

        const snapshot =
            await getDocs(
                collection(db, "menu")
            );

        let updated = 0;

        for (const menuDoc of snapshot.docs) {

            const item = menuDoc.data();

            const name =
                String(item.name || "").trim();

            const category =
                normalizeCategory(item.category);

            const key =
                `${name}|${category}`;

            const imagePath =
                imageMapping[key];

            if (!imagePath) {
                continue;
            }

            await updateDoc(
                doc(db, "menu", menuDoc.id),
                {
                    image: imagePath
                }
            );

            console.log(
                `✅ Updated: ${name} → ${imagePath}`
            );

            updated++;
        }

        console.log("");
        console.log("🎉 IMAGE PATH UPDATE COMPLETE");
        console.log(`✅ Updated: ${updated}`);

    } catch (error) {

        console.error(
            "❌ Update failed:",
            error
        );

    }
}

updateImages();