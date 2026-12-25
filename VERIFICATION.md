# ChalkWolf 0.7.1 verification

Tested locally with synthetic learner records. The title treatment uses Terminal. Body copy, input fields and plain navigation use the system sans serif. User-entered characters outside the display font use system fallback.

- The original preview matched the 0.6 source with the previous logo applied. The compiled 264-subject catalog is byte-identical to that baseline. The embedded wordmark matches option H.
- Font checks covered the character set of 264 subject titles and 1,096 lesson titles. The browser loaded the embedded font offline. The hero retained two lines across 17 viewport widths from 320 to 1,680 CSS pixels.
- Both catalog layouts showed all 264 unique subjects across eleven pages at 320, 390, 850 and 1,360 CSS pixels. Tests checked card bounds and the combined robotics and expert filters.
- The test suite passed all 358 Node checks. The original release’s six Chromium automation scripts covered the new typography, responsive layout, level and lesson navigation, practice and review, profiles, labs, missions, neural playground, study mixes and backups. A backup from the prior ChalkWolf preview restored Spanish practice, hints, a reflection and a regression lab.
- The portable HTML and static site builds passed the artwork test for 264 subjects across 11 pages. All 240 new illustrations loaded in the expected cells. The two builds share the same curriculum as 0.7. No live model call was performed. Browser checks used Chromium with emulated viewports. Other browser engines and physical devices remain unverified. No independent accessibility or subject-matter certification was performed.
