import { db } from "../firebase/firebase.js";
import {
    collection,
    getDocs,
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const imageUpdates = {

    // =========================
    // 🍕 PIZZA
    // =========================
    "Margherita Pizza": "../image/food/margherita pizza.jpg.png",
    "Veg Loaded Pizza": "../image/food/pizza.jpg",
    "Paneer Tikka Pizza": "../image/food/paneer-pizza.jpg",

    // =========================
    // 🍝 PASTA
    // =========================
    "Alfredo Pasta": "../image/food/white sauce pasta.jpg.png",
    "Veg White Sauce Pasta": "../image/food/white sauce pasta.jpg.png",
    "Veg Red Sauce Pasta": "../image/food/red-pasta.jpg",
    "Arrabbiata Pasta": "../image/food/red-pasta.jpg",

    // =========================
    // 🥟 MOMOS
    // =========================
    "Tandoori Momos": "../image/food/tandoori momos.jpg.png",
    "Schezwan Momos": "../image/food/momos.jpg",
    "Cheese Corn Momos": "../image/food/momos.jpg",
    "Veg Momos Steam": "../image/food/momos.jpg",
    "Fried Veg Momos": "../image/food/momos.jpg",

    // =========================
    // 🍜 NOODLES
    // =========================
    "Veg Noodles": "../image/food/veg noodles.jpg.png",
    "Hakka Noodles": "../image/food/veg noodles.jpg.png",
    "Schezwan Noodles": "../image/food/veg noodles.jpg.png",

    // =========================
    // 🥘 STARTERS
    // =========================
    "Veg Spring Roll": "../image/food/veg-spring-roll.jpg",
    "French Fries": "../image/food/french-fries.jpg",
    "Crispy Corn": "../image/food/crispy-corn.jpg",
    "Baby Corn Chilli": "../image/food/baby-corn-chilli.jpg",
    "Pav Bhaji": "../image/food/pav-bhaji.jpg",
    "Chana Chilli": "../image/food/chana-chilli.jpg",
    "Cheese Balls": "../image/food/cheese-balls.jpg",
    "Honey Chilli Potato": "../image/food/honey-chilli-potato.jpg",
    "Chana Roast": "../image/food/chana-roast.jpg",
    "Crispy Harabhara Kabab": "../image/food/crispy-harabhara-kabab.jpg",

    // =========================
    // 🔥 TANDOOR
    // =========================
    "Paneer Tikka": "../image/food/paneer-tikka.jpg",
    "paneer tikka": "../image/food/paneer-tikka.jpg",
    "Afghani Chaap": "../image/food/afghani-chaap.jpg",
    "Malai Paneer Tikka": "../image/food/malai-paneer-tikka.jpg",
    "Chatpata Tandoori Chaap": "../image/food/chatpata-tandoori-chaap.jpg",
    "Achari Paneer Tikka": "../image/food/achari-paneer-tikka.jpg",

    // =========================
    // 🍚 RICE
    // =========================
    "Schezwan Rice": "../image/food/briyani.jpg",
    "Veg Pulao": "../image/food/briyani.jpg",
    "Veg Fried Rice": "../image/food/briyani.jpg",
    "Curd Rice": "../image/food/briyani.jpg",
    "Jeera Rice": "../image/food/briyani.jpg",
    "Steam Rice": "../image/food/briyani.jpg",
    "Chilli Garlic Rice": "../image/food/briyani.jpg",
    "Kashmiri Pulao": "../image/food/briyani.jpg",
    "Lemon Rice": "../image/food/briyani.jpg",

    // =========================
    // 🥢 CHINESE
    // =========================
    "Chilli Paneer": "../image/food/chilli paneer.jpeg",
    "Chilli Mushroom": "../image/food/chilli paneer.jpeg",
    "Manchurian": "../image/food/crispy corn.jpg",

    // =========================
    // 🥘 MAIN COURSE
    // =========================
    "Paneer Do Pyaza": "../image/food/chilli paneer.jpeg",
    "The Sky Special": "../image/food/chole bhature.jpg",
    "Mushroom Masala": "../image/food/chilli paneer.jpeg",
    "Mix Veg": "../image/food/chole bhature.jpg",
    "Veg Kolhapuri": "../image/food/chole bhature.jpg",

    // =========================
    // 🥘 NORTH INDIAN
    // =========================
    "Shahi Paneer": "../image/food/chilli paneer.jpeg",
    "Paneer Lababdar": "../image/food/chilli paneer.jpeg",
    "Kadhai Paneer": "../image/food/chilli paneer.jpeg",
    "Paneer Butter Masala": "../image/food/chilli paneer.jpeg",
    "Matar Paneer": "../image/food/chilli paneer.jpeg",

    // =========================
    // 🥞 SOUTH INDIAN
    // =========================
    "Idli Sambhar": "../image/food/chole bhature.jpg",
    "Plain Dosa": "../image/food/chole bhature.jpg",
    "Vada Sambhar": "../image/food/chole bhature.jpg",
    "Masala Uttapam": "../image/food/chole bhature.jpg",
    "Masala Dosa": "../image/food/chole bhature.jpg",
    "Cheese Dosa": "../image/food/chole bhature.jpg",
    "Paneer Dosa": "../image/food/chilli paneer.jpeg"
};


async function updateFoodImages() {

    console.log("========================================");
    console.log("🍽️ SKY HOUSE CAFE");
    console.log("📸 FOOD IMAGE BULK UPDATE");
    console.log("========================================");

    try {

        const snapshot = await getDocs(
            collection(db, "menu")
        );

        console.log(
            `📋 Total menu items found: ${snapshot.size}`
        );

        let updated = 0;
        let notMapped = 0;

        for (const menuDoc of snapshot.docs) {

            const data = menuDoc.data();
            const name = data.name?.trim();

            if (!name) {
                continue;
            }

            if (!imageUpdates[name]) {

                console.log(
                    `⚪ Not mapped: ${name}`
                );

                notMapped++;
                continue;
            }

            const newImage = imageUpdates[name];

            await updateDoc(
                doc(db, "menu", menuDoc.id),
                {
                    image: newImage
                }
            );

            console.log(
                `✅ ${name} → ${newImage}`
            );

            updated++;
        }

        console.log("");
        console.log("========================================");
        console.log("🎉 IMAGE UPDATE COMPLETE");
        console.log("========================================");
        console.log(`✅ Updated: ${updated}`);
        console.log(`⚪ Not mapped: ${notMapped}`);
        console.log(`📋 Total items: ${snapshot.size}`);
        console.log("========================================");

    } catch (error) {

        console.error("");
        console.error("❌ IMAGE UPDATE FAILED");
        console.error(error);

    }
}

updateFoodImages();