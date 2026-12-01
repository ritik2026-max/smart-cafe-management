import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


async function checkRemainingImages() {

    console.log("========================================");
    console.log("🍽️ SKY HOUSE CAFE");
    console.log("🔍 REMAINING IMAGE CHECK");
    console.log("========================================");

    const remainingItems = [
        "Oreo Shake",
        "Blue Lagoon",
        "Mango Shake",
        "Fresh Lime Soda",
        "Chocolate Shake",
        "Cold Coffee",
        "Cold Coffee With Ice Cream",
        "Strawberry Shake",
        "Virgin Mojito",
        "Masala Tea",
        "Farmhouse Pizza",
        "The Sky Special Pizza",
        "Baby Corn Pizza",
        "Mushroom Pizza",
        "Corn Cheese Pizza",
        "Veg Pink Sauce Pasta",
        "Cheese Pasta",
        "Stuffed Capsicum",
        "Dal Makhani",
        "Masala Chaap",
        "Dal Tadka",
        "Tandoori Mushroom",
        "Tandoori Aloo"
    ];

    try {

        const snapshot = await getDocs(
            collection(db, "menu")
        );

        console.log("");
        console.log("📋 REMAINING ITEMS");
        console.log("");

        for (const menuDoc of snapshot.docs) {

            const data = menuDoc.data();
            const name = data.name?.trim();

            if (remainingItems.includes(name)) {

                console.log("----------------------------------------");

                console.log("🍽️ Name:", name);
                console.log("🆔 ID:", menuDoc.id);
                console.log("📂 Category:", data.category);
                console.log("💰 Price:", data.price);
                console.log("🖼️ Current Image:", data.image || "NO IMAGE");

            }
        }

        console.log("");
        console.log("========================================");
        console.log("✅ CHECK COMPLETE");
        console.log("========================================");

    } catch (error) {

        console.error("❌ ERROR:", error);

    }
}

checkRemainingImages();