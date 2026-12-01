import { db } from "../firebase/firebase.js";
import {
  doc, getDoc, updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// Exact Firestore document IDs from sky_house_duplicate_image_review.csv.
// Paths are relative to customer/menu.html, matching the project's menu convention.
const FOOD = "../image/food/";
const updates = [
  ["r3TdLs31ShCxgs3FpTjp", "Chilli Garlic Rice", FOOD + "chilli-garlic-rice.jpg"],
  ["U51WxgHG4vkeSDj7BrDd", "Curd Rice", FOOD + "curd-rice.jpg"],
  ["aWBll4jlUysEWkzUb2YP", "Jeera Rice", FOOD + "jeera-rice.jpg"],
  ["ul9CDuvPcmZhRKMujTTj", "Kashmiri Pulao", FOOD + "kashmiri-pulao.jpg"],
  ["xv8PfNShgy0KBR7CJMdU", "Lemon Rice", FOOD + "lemon-rice.jpg"],
  ["HU7wtoQbGmg1tlZBprFd", "Schezwan Rice", FOOD + "schezwan-rice.jpg"],
  ["dMkjSqFncyRlfVA0tEF1", "Steam Rice", FOOD + "steam-rice.jpg"],
  ["Ns47qKhL962J1tggExex", "Veg Fried Rice", FOOD + "veg-fried-rice.jpg"],
  ["KjIBivgiTKOaHBELgYpf", "Veg Pulao", FOOD + "veg-pulao.jpg"],
  ["jjrOUy6tFE4eoVoz3gV2", "Cheese Dosa", FOOD + "cheese-dosa.jpg"],
  ["88pFEwZ0sB8dInbHg3SX", "Idli Sambhar", FOOD + "idli-sambhar.jpg"],
  ["jb8CpdvYGLStq9ZcPztk", "Masala Dosa", FOOD + "masala-dosa.jpg"],
  ["gmFpEjQsvFPI6IjqDtEP", "Masala Uttapam", FOOD + "masala-uttapam.jpg"],
  ["f5EwMBHYBGLwppIFAOOe", "Mix Veg", FOOD + "mix-veg.jpg"],
  ["IUjq5MhYuXqqy9S1rhoM", "Plain Dosa", FOOD + "plain-dosa.jpg"],
  ["QrB9c5F2AinmP92WjUDk", "The Sky Special (Main Course)", FOOD + "mix-veg.jpg"],
  ["a8Kcq0goza0RMdFfYaHO", "Vada Sambhar", FOOD + "vada-sambhar.jpg"],
  ["je0qiF12tVoQmuLe1Aup", "Veg Kolhapuri", FOOD + "veg-kolhapuri.jpg"],
  ["Mi4r9yGNX6n34I1PJoxR", "Cheese Corn Momos", FOOD + "cheese-corn-momos.jpg"],
  ["xecRufVrxl2KqmYUXs6Z", "Fried Veg Momos", FOOD + "fried-veg-momos.jpg"],
  ["Bl6cle6QqGpVZwOmHnwR", "Schezwan Momos", FOOD + "schezwan-momos.jpg"],
  ["jnWmJTn7nImdTymmcb8e", "Veg Momos Steam", FOOD + "veg-momos-steam.jpg"],
  ["vc1ktZUNlrSzR4wsvetw", "Tandoori Aloo", FOOD + "tandoori-aloo.jpg"],
  ["ja2Ofq6RUAbJhX4A95wT", "Tandoori Mushroom", FOOD + "tandoori-mushroom.jpg"],
  ["9EaUXaP4BMrE809c0kDV", "paneer tikka (uncategorized record)", FOOD + "paneer tikka.jpg.png"],
  ["qz5NaaJaxpdEPk5xJl55", "Baby Corn Pizza", FOOD + "baby-corn-pizza.jpg"],
  ["zMBR99u134sKjsq9vCTp", "Corn Cheese Pizza", FOOD + "corn-cheese-pizza.jpg"],
  ["tSDEpRwIcqlA622rRxNA", "Mushroom Pizza", FOOD + "mushroom-pizza.jpg"],
  ["WQOZCCJ0hWxxeYER9k5g", "The Sky Special Pizza", FOOD + "sky-special-pizza.jpg"],
  ["lYQAZnmdgkDUPTDDUG6j", "Arrabbiata Pasta", FOOD + "arrabiatta-pasta.jpg"],
  ["a5Z2hgrot5BpKVDnlEHV", "Veg Pink Sauce Pasta", FOOD + "veg-pink-sauce-pasta.jpg"],
  ["kXqWU3pGjJEtH1p42m84", "Veg Red Sauce Pasta", FOOD + "veg-red-sauce-pasta.jpg"],
  ["G20X0WUb2vSxeyT3XEB5", "Hakka Noodles", FOOD + "hakka-noodles.jpg"],
  ["qET0ERWrl9VRItE6yI88", "Schezwan Noodles", FOOD + "schezwan-noodles.jpg"],
  ["8R0G0wchBIIGWYA2CPQy", "Veg Noodles", FOOD + "veg-noodles.jpg"],
  ["6lgtpz9XnVj1CqvguESt", "Alfredo Pasta", FOOD + "alfredo-pasta.jpg"],
  ["y7qlpcxx339dhq6ZSolL", "Cheese Pasta", FOOD + "cheese-pasta.jpg"],
  ["YisWlTvAf6Z1vZO1TdFK", "Veg White Sauce Pasta", FOOD + "veg-white-sauce-pasta.jpg"],
  // The CSV marked this as Medium confidence, but the project has a dedicated file.
  ["1UD7fkzc6gIHkkRLp5Hc", "Veg Loaded Pizza", FOOD + "veg-loaded-pizza.jpg"]
];

async function checkFilesAndDocs() {
  const results = await Promise.all(updates.map(async ([id, name, image]) => {
    const [fileResponse, snap] = await Promise.all([
      fetch("../image/food/" + image.split("/").pop(), { method: "HEAD", cache: "no-store" }),
      getDoc(doc(db, "menu", id))
    ]);
    return { id, name, image, fileOk: fileResponse.ok, docOk: snap.exists(), current: snap.exists() ? (snap.data().image || "(no image)") : "(document missing)" };
  }));
  return results;
}

export async function previewImageRepair() {
  const results = await checkFilesAndDocs();
  const failed = results.filter(x => !x.fileOk || !x.docOk);
  const lines = results.map(x => `${x.fileOk && x.docOk ? "OK" : "CHECK"} | ${x.name} | ${x.current} -> ${x.image}${!x.fileOk ? " | IMAGE FILE NOT FOUND" : ""}${!x.docOk ? " | FIRESTORE DOC NOT FOUND" : ""}`);
  lines.unshift(`Preview: ${results.length} targeted records; ${results.length - failed.length} ready; ${failed.length} need attention. No data has been changed.`);
  return { ready: failed.length === 0, report: lines.join("\n") };
}

export async function applyImageRepair() {
  const results = await checkFilesAndDocs();
  const failed = results.filter(x => !x.fileOk || !x.docOk);
  if (failed.length) throw new Error(`${failed.length} record(s) failed validation. Run Preview and fix those first; nothing was changed.`);
  let completed = 0;
  for (const item of results) {
    await updateDoc(doc(db, "menu", item.id), { image: item.image });
    completed++;
  }
  return { report: `Completed: ${completed} image paths updated in Firestore.\nThe four High-confidence rows in the review CSV were left unchanged.\nPlease open customer/menu.html and visually verify the menu before publishing.` };
}
