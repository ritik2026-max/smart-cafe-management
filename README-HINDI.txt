Sky House Cafe - Pizza image mapping

IMPORTANT: This is a small patch, not the whole project. Copy update-pizza-image-mapping.js into your project's js folder and update-pizza-images.html into the project root.

Before running: check that these exact files exist under image/food (Windows may hide extensions):
- pizza.jpg
- farmhouse-pizza.jpg
- peppy-paneer-pizza.jpg
- baby-corn-chilli.jpg
- chilli-mushroom.jpg
- margherita pizza.jpg.png

Then run Live Server on update-pizza-images.html. Open F12 > Console. Check the preview and type YES only if the item names and filenames are right. If any file is missing or the photo is a poor match, do not type YES; tell me which filename is missing.

This script updates Firestore image fields for six pizza documents only. It does not upload photo files.
