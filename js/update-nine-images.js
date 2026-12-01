import { db } from "../firebase/firebase.js";

import {
    updateDoc,
    doc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";


// ========================================
// EXACT 10 IMAGE UPDATES
// ========================================

const imageUpdates = {

    "2JljlwPS749M6YEKclti": {
        name: "Veg Spring Roll - Starter",
        image: "../image/food/veg-spring-roll.jpg"
    },

    "AJUjKdnjYbRamva97VVt": {
        name: "French Fries",
        image: "../image/food/french-fries.jpg"
    },

    "ECCiwTcC89HVIDNUfc4Q": {
        name: "Crispy Corn",
        image: "../image/food/crispy-corn.jpg"
    },

    "I48ZBtMCVcukq3nD62am": {
        name: "Baby Corn Chilli",
        image: "../image/food/baby-corn-chilli.jpg"
    },

    "K6ptGJ5zlIwI7fAaFU2n": {
        name: "Pav Bhaji",
        image: "../image/food/pav-bhaji.jpg"
    },

    "LnvQfpwoosDh3ri8tsfi": {
        name: "Chana Chilli",
        image: "../image/food/chana-chilli.jpg"
    },

    "lcuEzov7MKdrQsS4okSq": {
        name: "Cheese Balls",
        image: "../image/food/cheese-balls.jpg"
    },

    "oWlqdUckl5t1iK890HNK": {
        name: "Honey Chilli Potato",
        image: "../image/food/honey-chilli-potato.jpg"
    },

    "vHZdH0qAQjV9LHVC5P9V": {
        name: "Veg Spring Roll - Chinese",
        image: "../image/food/veg-spring-roll.jpg"
    },

    "ymCNbAWWZ0BvTFyWaolL": {
        name: "Chana Roast",
        image: "../image/food/chana-roast.jpg"
    }

};


// ========================================
// UPDATE FIRESTORE
// ========================================

async function updateImages() {

    try {

        console.log("================================");
        console.log("STARTING 10 IMAGE UPDATE");
        console.log("================================");


        let updated = 0;


        for (
            const [id, item]
            of Object.entries(imageUpdates)
        ) {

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

        }


        console.log("");
        console.log("================================");
        console.log("🎉 IMAGE UPDATE COMPLETE");
        console.log(`✅ Updated: ${updated}`);
        console.log("================================");


    }

    catch (error) {

        console.error(
            "❌ UPDATE FAILED:",
            error
        );

    }

}


updateImages();