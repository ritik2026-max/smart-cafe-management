// Sky House Cafe - safe image-path corrections
// Place this file in the project ROOT (same level as firebase/).
// First run with APPLY_CHANGES = false to preview.
// Only the exact-match records below are included.

import { db } from "./firebase/firebase.js";
import { doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const APPLY_CHANGES = false; // Change to true only after checking the preview.

const updates = [
  {
    id: "A1AykHMlhYiNxUrXKLDh",
    name: "Farmhouse Pizza",
    image: "../image/food/farmhouse-pizza.jpg"
  },
  {
    id: "VP4BL63VFZuPG96082Xj",
    name: "Paneer Tikka",
    image: "../image/food/paneer tikka.jpg.png"
  },
  {
    id: "9EaUXaP4BMrE809c0kDV",
    name: "paneer tikka",
    image: "../image/food/paneer tikka.jpg.png"
  }
];

async function run() {
  console.table(updates.map(({ id, name, image }) => ({ id, name, newImage: image })));

  if (!APPLY_CHANGES) {
    console.warn("PREVIEW ONLY: No Firestore data was changed. Review the rows, then set APPLY_CHANGES = true.");
    return;
  }

  for (const item of updates) {
    const ref = doc(db, "menu", item.id);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      console.error("Skipped: document not found", item.id, item.name);
      continue;
    }

    // Protect against updating a document whose name no longer matches.
    const actualName = String(snap.data().name || "").trim().toLowerCase();
    if (actualName !== item.name.trim().toLowerCase()) {
      console.error("Skipped: name mismatch", item.id, item.name, snap.data().name);
      continue;
    }

    await updateDoc(ref, { image: item.image });
    console.log("Updated image path:", item.name, "=>", item.image);
  }

  console.log("Finished. Only the image field of the listed documents was changed.");
}

run().catch(console.error);
