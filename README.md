# ULL Upward Bound TRIO

[Open the engineering website](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/)

This guide helps high school seniors explore engineering through projects and college pathways at the University of Louisiana at Lafayette. It was developed by Asif Istiak, PhD, for TRIO Upward Bound.

## Classes and presentations

[Browse all 93 classes](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes)

Search by topic, classroom materials, project or career. Each presentation has a scrolling view with playable demonstrations and an optional reading view. Use **Copy link** beside a slide to share it. **Student lab** opens the interactive quiz and printable activity. For all the original transitions and presentation notes, choose **Download PowerPoint** and open the file in desktop PowerPoint.

- [Mechanical Engineering](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/mechanical) (13 classes)
- [Electrical & Computer Engineering](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/electrical) (10 classes)
- [Civil Engineering](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/civil) (10 classes)
- [Chemical Engineering](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/chemical) (10 classes)
- [Petroleum Engineering](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/petroleum) (10 classes)
- [Biomedical Engineering & Biomechanics](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/biomedical) (10 classes)
- [Aerospace Engineering](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/aerospace) (10 classes)
- [Computer Science & Engineering](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/computing) (10 classes)
- [Engineering & Technology Management](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#classes/management) (10 classes)

## Classroom links

- [Six-week class plan](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#course)
- [Engineering field guides](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#fields)
- [Hands-on projects](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#projects)
- [Video lessons](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#videos)
- [Practice quizzes](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#quiz)
- [Compare college pathways](https://asif-istiak.github.io/ULL-Upward-Bound-TRIO/#college)

## Maintaining the guide

GitHub Pages serves the static files at the root of the main branch. The website has no build step. Preview a change with a local static web server before publishing.

Edit the concepts and projects in `fields.js` and `more-fields.js`, quiz questions in `bank.js` and video transcripts in `lessons.js`. Keep the field, video and quiz bank order consistent. The routing and activities are in `app.js`. 

Students can print their work and clear their notes on shared devices. Keep student records, submissions and staff documents out of this public repository.

The slide reader uses the original files in `classes/`. A class ID such as `ME-09` connects the catalog entry in `catalog.json`, the PowerPoint and its HTML lab inside `labs.zip`. In each HTML lab, the media placeholders refer to files inside that PowerPoint. Keep them synchronized when revising a class. A current browser with raw DEFLATE support is needed for in-browser playback. No third-party presentation host or sign-in is required.

The viewer in `classroom.js` supports these 28-slide lesson decks. It reads the text boxes, images, media, notes and internal slide destinations. The final state of progressive builds is visible when scrolling. Keep all six hidden feedback slides when updating a presentation.
