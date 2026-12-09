# Real temple footage/photos: footage/<temple-slug>/<name>.mp4|.jpg + <name>.licence.json. Rules (Hinglish): characters/REAL-FOOTAGE.md
# Photos: scripts/real-photos.mjs (Wikimedia Commons, CC0 / PD / CC BY only); temples and their Commons categories: temples.json
# Second source (6 Nov 2026): when Commons gives < 4 photos, Openverse (Flickr CC etc.) with the same licence rules ->
#   footage/<slug>/openverse-<name>.jpg + .licence.json (source "Openverse/Flickr", attribution "... via Flickr", url = Flickr page).
# Top up temples with fewer than 4 photos: node scripts/real-photos.mjs --all --min 4 --max 6
# Own phone photos (e.g. Khatu Shyam ji, Salasar): footage/<slug>/<name>.jpg + <name>.licence.json with "source": "own", "licence": "own".
# Owner's mailed photos (scripts/inbox.mjs, the darshan inbox): footage/<subject-slug>-own/ or, when the subject names a known temple, footage/<temple>/own-*.jpg; licence.json source "own", place only as the owner named it; Shyam Baba darshan photos carry bank "shyam-darshan" (scripts/shyam-darshan.mjs real-stills bank).
# Reference photos (9 Dec 2026, repo variable REF_PHOTOS, default off): footage/ref-photos.json lists looked-at CC0 / PD / CC BY photos per temple
#   (exterior | interior | murti) that FLUX.2 klein 4B may use as image 0 (scripts/ref-photos.mjs). The result is an AI picture, labelled AI;
#   the photo's author is credited ("AI chitra (sanketik), asli photo par adharit (AI se badla gaya): Photo: ..."). Never Khatu Shyam ji / sati temples.
