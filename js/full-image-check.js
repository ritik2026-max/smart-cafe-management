import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


async function checkAllImages() {

    try {

        const snapshot = await getDocs(
            collection(db, "menu")
        );

        console.log("========================================");
        console.log("🔍 FULL MENU IMAGE AUDIT");
        console.log("========================================");

        const missing = [];
        const duplicateMap = {};
        const allItems = [];

        for (const menuDoc of snapshot.docs) {

            const item = menuDoc.data();

            const name =
                String(item.name || "").trim();

            const category =
                String(item.category || "").trim();

            const image =
                String(item.image || "").trim();

            const record = {
                id: menuDoc.id,
                name,
                category,
                image
            };

            allItems.push(record);

            // Missing image
            if (!image) {

                missing.push(record);

            }

            // Count image usage
            if (image) {

                if (!duplicateMap[image]) {
                    duplicateMap[image] = [];
                }

                duplicateMap[image].push(
                    `${name} | ${category}`
                );

            }

        }


        // ========================================
        // SUMMARY
        // ========================================

        console.log("");
        console.log("📊 TOTAL ITEMS:", allItems.length);
        console.log("❌ NO IMAGE:", missing.length);


        // ========================================
        // ITEMS WITHOUT IMAGE
        // ========================================

        console.log("");
        console.log("========================================");
        console.log("❌ ITEMS WITHOUT IMAGE");
        console.log("========================================");

        if (missing.length === 0) {

            console.log("✅ No item has an empty image field.");

        } else {

            missing.forEach((item, index) => {

                console.log(
                    `${index + 1}.`,
                    item.name,
                    "|",
                    item.category,
                    "| ID:",
                    item.id
                );

            });

        }


        // ========================================
        // DUPLICATE IMAGE PATHS
        // ========================================

        console.log("");
        console.log("========================================");
        console.log("🔁 DUPLICATE IMAGE PATHS");
        console.log("========================================");


        let duplicateCount = 0;


        for (
            const [image, items]
            of Object.entries(duplicateMap)
        ) {

            if (items.length > 1) {

                duplicateCount++;

                console.log("");
                console.log("🖼️", image);

                items.forEach(item => {
                    console.log("   →", item);
                });

            }

        }


        if (duplicateCount === 0) {

            console.log("✅ No duplicate image paths.");

        }


        // ========================================
        // ALL ITEMS
        // ========================================

        console.log("");
        console.log("========================================");
        console.log("📋 ALL MENU IMAGE PATHS");
        console.log("========================================");


        allItems.forEach((item, index) => {

            console.log(
                `${index + 1}. ${item.name} | ${item.category} | ${item.image || "NO IMAGE"}`
            );

        });


        console.log("");
        console.log("========================================");
        console.log("🎉 IMAGE AUDIT COMPLETE");
        console.log("========================================");

    }

    catch (error) {

        console.error(
            "❌ AUDIT FAILED:",
            error
        );

    }

}


checkAllImages();