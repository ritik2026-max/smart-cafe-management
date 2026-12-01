import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


async function checkBrokenImages() {

    try {

        const snapshot = await getDocs(
            collection(db, "menu")
        );

        console.log("========================================");
        console.log("🔍 CHECKING ACTUAL IMAGE FILES");
        console.log("========================================");

        const broken = [];
        const checked = new Set();

        for (const menuDoc of snapshot.docs) {

            const item = menuDoc.data();

            const name =
                String(item.name || "").trim();

            const category =
                String(item.category || "").trim();

            const image =
                String(item.image || "").trim();


            if (!image) {
                continue;
            }


            if (checked.has(image)) {
                continue;
            }

            checked.add(image);


            const imageUrl =
                new URL(
                    image,
                    window.location.href
                ).href;


            try {

                const response =
                    await fetch(imageUrl, {
                        method: "HEAD"
                    });


                if (!response.ok) {

                    broken.push({
                        name,
                        category,
                        image,
                        status: response.status
                    });

                }

            }

            catch (error) {

                broken.push({
                    name,
                    category,
                    image,
                    status: "FETCH FAILED"
                });

            }

        }


        console.log("");
        console.log("========================================");
        console.log("❌ BROKEN IMAGE PATHS");
        console.log("========================================");


        if (broken.length === 0) {

            console.log("✅ No broken image paths found.");

        } else {

            broken.forEach((item, index) => {

                console.log(
                    `${index + 1}.`,
                    item.name,
                    "|",
                    item.category,
                    "|",
                    item.image,
                    "|",
                    item.status
                );

            });

        }


        console.log("");
        console.log("========================================");
        console.log(
            `❌ BROKEN UNIQUE IMAGES: ${broken.length}`
        );
        console.log("========================================");

    }

    catch (error) {

        console.error(
            "❌ CHECK FAILED:",
            error
        );

    }

}


checkBrokenImages();