import { db } from "../firebase/firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


// ============================================
// FINAL IMAGE AUDIT
// ============================================

async function checkImageExists(imagePath) {

    if (!imagePath || imagePath.trim() === "") {
        return false;
    }

    return new Promise((resolve) => {

        const img = new Image();

        img.onload = () => {
            resolve(true);
        };

        img.onerror = () => {
            resolve(false);
        };

        // Cache-busting
        img.src = `${imagePath}?audit=${Date.now()}-${Math.random()}`;

    });
}


// ============================================
// MAIN AUDIT
// ============================================

async function runFinalImageAudit() {

    console.clear();

    console.log("==============================================");
    console.log("🚀 SKY HOUSE CAFE - FINAL IMAGE AUDIT");
    console.log("==============================================");

    try {

        // ----------------------------------------
        // GET FIRESTORE MENU
        // ----------------------------------------

        const snapshot = await getDocs(
            collection(db, "menu")
        );

        const items = [];

        snapshot.forEach((docSnap) => {

            const data = docSnap.data();

            items.push({
                id: docSnap.id,
                name: data.name || "Unnamed Item",
                category: data.category || "No Category",
                price: data.price ?? "",
                image: data.image || ""
            });

        });


        console.log("");
        console.log(`📦 Total menu items: ${items.length}`);


        // ----------------------------------------
        // CHECK EVERY IMAGE
        // ----------------------------------------

        console.log("");
        console.log("🔍 Checking image files...");
        console.log("Please wait...");


        const auditResults = [];

        for (const item of items) {

            const hasImage =
                item.image &&
                item.image.trim() !== "";

            let imageExists = false;

            if (hasImage) {
                imageExists = await checkImageExists(item.image);
            }

            auditResults.push({

                id: item.id,

                name: item.name,

                category: item.category,

                price: item.price,

                image: item.image || "NO IMAGE",

                status:
                    !hasImage
                        ? "NO IMAGE"
                        : imageExists
                            ? "OK"
                            : "BROKEN"

            });

        }


        // ========================================
        // SUMMARY
        // ========================================

        const totalItems = auditResults.length;

        const noImage = auditResults.filter(
            item => item.status === "NO IMAGE"
        );

        const brokenImages = auditResults.filter(
            item => item.status === "BROKEN"
        );

        const workingImages = auditResults.filter(
            item => item.status === "OK"
        );


        // ========================================
        // UNIQUE IMAGE PATHS
        // ========================================

        const imageMap = {};

        auditResults.forEach(item => {

            if (
                item.status === "OK" ||
                item.status === "BROKEN"
            ) {

                const path = item.image;

                if (!imageMap[path]) {
                    imageMap[path] = [];
                }

                imageMap[path].push(item);

            }

        });


        const duplicateImages = Object.entries(imageMap)
            .filter(([path, itemList]) => itemList.length > 1);


        // ========================================
        // SUMMARY OUTPUT
        // ========================================

        console.log("");
        console.log("==============================================");
        console.log("📊 FINAL IMAGE AUDIT SUMMARY");
        console.log("==============================================");

        console.log(`📦 Total Items       : ${totalItems}`);
        console.log(`🖼️ Working Images    : ${workingImages.length}`);
        console.log(`❌ No Image          : ${noImage.length}`);
        console.log(`💥 Broken Images     : ${brokenImages.length}`);
        console.log(`🔁 Duplicate Paths   : ${duplicateImages.length}`);

        console.log("==============================================");


        // ========================================
        // NO IMAGE
        // ========================================

        console.log("");
        console.log("==============================================");
        console.log("❌ ITEMS WITH NO IMAGE");
        console.log("==============================================");

        if (noImage.length === 0) {

            console.log("🎉 No menu item is missing an image.");

        } else {

            noImage.forEach((item, index) => {

                console.log(
                    `${index + 1}. ${item.name} | ${item.category} | ID: ${item.id}`
                );

            });

        }


        // ========================================
        // BROKEN IMAGES
        // ========================================

        console.log("");
        console.log("==============================================");
        console.log("💥 BROKEN / 404 IMAGES");
        console.log("==============================================");

        if (brokenImages.length === 0) {

            console.log("🎉 No broken images found.");

        } else {

            brokenImages.forEach((item, index) => {

                console.log(
                    `${index + 1}. ${item.name}`
                );

                console.log(
                    `   Category: ${item.category}`
                );

                console.log(
                    `   Image: ${item.image}`
                );

                console.log(
                    `   ID: ${item.id}`
                );

            });

        }


        // ========================================
        // DUPLICATE IMAGE PATHS
        // ========================================

        console.log("");
        console.log("==============================================");
        console.log("🔁 DUPLICATE IMAGE PATHS");
        console.log("==============================================");

        if (duplicateImages.length === 0) {

            console.log("🎉 No duplicate image paths found.");

        } else {

            duplicateImages.forEach(
                ([path, itemList], index) => {

                    console.log("");
                    console.log(
                        `${index + 1}. IMAGE: ${path}`
                    );

                    console.log(
                        `   Used by ${itemList.length} items:`
                    );

                    itemList.forEach(item => {

                        console.log(
                            `   → ${item.name} | ${item.category} | ID: ${item.id}`
                        );

                    });

                }
            );

        }


        // ========================================
        // ALL WORKING IMAGES
        // ========================================

        console.log("");
        console.log("==============================================");
        console.log("🖼️ WORKING IMAGE LIST");
        console.log("==============================================");

        workingImages.forEach((item, index) => {

            console.log(
                `${index + 1}. ${item.name} → ${item.image}`
            );

        });


        // ========================================
        // UNIQUE IMAGE COUNT
        // ========================================

        const uniqueImagePaths = new Set();

        workingImages.forEach(item => {

            uniqueImagePaths.add(item.image);

        });


        console.log("");
        console.log("==============================================");
        console.log("📁 IMAGE STATISTICS");
        console.log("==============================================");

        console.log(
            `🖼️ Working menu items : ${workingImages.length}`
        );

        console.log(
            `📁 Unique image files : ${uniqueImagePaths.size}`
        );

        console.log(
            `🔁 Reused image paths : ${duplicateImages.length}`
        );


        // ========================================
        // FINAL RESULT
        // ========================================

        console.log("");
        console.log("==============================================");
        console.log("🏁 FINAL RESULT");
        console.log("==============================================");

        if (
            noImage.length === 0 &&
            brokenImages.length === 0 &&
            duplicateImages.length === 0
        ) {

            console.log("");
            console.log("🎉🎉 PERFECT IMAGE SETUP 🎉🎉");
            console.log("");
            console.log("Every menu item has:");
            console.log("✅ Image");
            console.log("✅ Working image path");
            console.log("✅ Unique image path");

        } else {

            console.log("");

            if (noImage.length > 0) {
                console.log(
                    `⚠️ ${noImage.length} items need an image.`
                );
            }

            if (brokenImages.length > 0) {
                console.log(
                    `⚠️ ${brokenImages.length} broken image paths found.`
                );
            }

            if (duplicateImages.length > 0) {
                console.log(
                    `⚠️ ${duplicateImages.length} image paths are reused.`
                );
            }

        }


        // ========================================
        // SAVE RESULT GLOBALLY
        // ========================================

        window.finalImageAudit = {

            totalItems,

            workingImages: workingImages.length,

            noImage: noImage.length,

            brokenImages: brokenImages.length,

            duplicateImagePaths: duplicateImages.length,

            uniqueImagePaths: uniqueImagePaths.size,

            details: auditResults

        };


        console.log("");
        console.log("==============================================");
        console.log("💡 AUDIT DATA SAVED");
        console.log("==============================================");

        console.log(
            "You can type this in Console:"
        );

        console.log(
            "finalImageAudit"
        );

        console.log("==============================================");


    } catch (error) {

        console.error("");
        console.error("❌ FINAL IMAGE AUDIT FAILED");
        console.error(error);

    }

}


// ============================================
// START AUDIT
// ============================================

runFinalImageAudit();