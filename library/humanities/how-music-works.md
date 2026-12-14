---
type: concept-primer
title: How Music Works
status: review
node: humanities.how-music-works
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, interval and octave arithmetic, 8 quiz answers, cards. 2
      fixed, 1 left for a person; see reports/fact-check/how-music-works.md."
---

# How Music Works

Every human culture makes music. People sing to babies, dance at weddings, march to drums, and mourn with songs. Music seems simple to enjoy, but it is built from a few clear ideas: sound is vibration, rhythm organises time, melody and harmony organise pitch, and form organises a whole piece. This primer explains those building blocks, how instruments make sound, how musical systems differ around the world, and what science says about why music moves us. You do not need to read music to follow it.

Sister primers: [A Short History of Art](history-of-art.md), [Electromagnetism and Light](../science/electromagnetism-and-light.md), [Brain and Mind](../science/brain-and-mind.md)

---

## I. Sound

### Sound is vibration

All sound starts with something vibrating: a string, a drum skin, a column of air in a flute, or your vocal cords. The vibration pushes the air around it, making waves of high and low pressure that travel to your ear. The number of vibrations per second is the **frequency**, measured in **hertz** (Hz). Frequency decides **pitch**, how high or low a note sounds: faster vibration gives a higher pitch.

Humans can hear from about 20 Hz to about 20,000 Hz, and the upper limit falls with age. By international agreement, the note A above middle C is tuned to 440 Hz (ISO 16), so that orchestras and instruments around the world can play together.

### Timbre and overtones

A flute and a violin can play the same note, yet they sound different. That difference is **timbre**, or tone colour. It comes from the fact that a vibrating string or air column does not vibrate at only one frequency. Along with the main frequency, it also vibrates at whole-number multiples of it, called **overtones** or harmonics. Each instrument produces a different mix of overtones, and that mix is what your ear recognises as its sound (Levitin 2006).

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "Harmonic series on the note A2 (110 Hz)"
  x-axis ["1st", "2nd", "3rd", "4th", "5th", "6th"]
  y-axis "Frequency (Hz)" 0 --> 700
  bar [110, 220, 330, 440, 550, 660]
```

### Loudness

How loud a sound is depends on the size, or amplitude, of the pressure waves. Loudness is measured in **decibels** (dB), a scale on which each step of 10 dB means ten times more sound energy, and is heard as roughly twice as loud. Normal conversation is about 60 dB; a rock concert can exceed 110 dB.

Long or repeated exposure to sound above about 85 dB can permanently damage the tiny hair cells in the inner ear. The World Health Organization warns that more than a billion young people risk hearing loss from unsafe listening, for example through headphones at high volume (WHO 2022).

---

## II. Rhythm

### Beat, tempo and metre

The **beat** is the steady pulse you tap your foot to. The **tempo** is how fast the beats come, measured in beats per minute (bpm): a slow ballad might be 60 bpm, and much dance music is about 120–130 bpm. **Metre** is how beats are grouped into repeating patterns, with the first beat of each group usually stronger.

| Metre | Pattern of beats | Feels like |
|---|---|---|
| 2/4 (duple) | **ONE** two | A march |
| 3/4 (triple) | **ONE** two three | A waltz |
| 4/4 (quadruple) | **ONE** two **three** four | Most pop and rock |
| 6/8 (compound) | **ONE** two three **four** five six | A lilting, rocking feel |

### Rhythm and syncopation

Rhythm is the pattern of long and short sounds placed over the beat. Some notes fall on the beat, some between beats, and silences (rests) are part of the rhythm too.

**Syncopation** puts accents where you do not expect them, between the beats or on weak beats. It creates energy and surprise, and is central to jazz, funk, reggae, Latin music and much African and African-American music. When a rhythm pulls against the beat in this way, listeners often feel an urge to move, which musicians call groove.

---

## III. Melody and Harmony

### Scales and the octave

When one note has exactly twice the frequency of another, the two sound so similar that they share the same letter name. This distance is an **octave**: A at 220 Hz, 440 Hz and 880 Hz are all called A. Most cultures that have been studied treat octaves as related, but not all do.

Western music divides the octave into 12 equal steps, each called a **semitone**, the distance between neighbouring keys on a piano. A **scale** is a set of notes chosen from these, in order. The major scale, which sounds bright and familiar, uses a fixed pattern of whole steps (W, two semitones) and half steps (H, one semitone):

```mermaid
flowchart LR
  C["C"] -- W --> D["D"] -- W --> E["E"] -- H --> F["F"] -- W --> G["G"] -- W --> A["A"] -- W --> B["B"] -- H --> C2["C"]
```

The minor scale uses a different pattern and often sounds darker or sadder to Western listeners.

### Melody

A **melody** is a sequence of single notes that the ear hears as one line, the part you can hum. Melodies have a shape, or contour: they rise, fall, leap and step. Many memorable melodies move mostly in small steps, with an occasional leap for emphasis.

Composers build melodies from small ideas. A **motif** is a short musical idea that is repeated and changed, such as the four-note opening of Beethoven's Fifth Symphony. Repetition helps listeners remember a melody; variation keeps it interesting.

### Harmony and chords

**Harmony** is what happens when different notes sound at the same time. A **chord** is three or more notes played together. The most common chord is the triad, built from a note plus the notes a third and a fifth above it. A major triad tends to sound bright; a minor triad sounds darker.

Some combinations sound stable and restful, called **consonance**; others sound tense and want to move on, called **dissonance**. The most consonant intervals have frequencies in simple ratios:

| Interval | Frequency ratio | Sound |
|---|---|---|
| Octave | 2:1 | Very stable |
| Perfect fifth | 3:2 | Stable, open |
| Perfect fourth | 4:3 | Stable |
| Major third | 5:4 | Warm, bright |
| Minor second | about 16:15 | Tense, clashing |

What counts as dissonant also depends on culture and style. Music creates feeling by moving between tension and release.

### Keys and chord progressions

Much music is organised around a home note, the **tonic**, and its scale; together they form a **key**. A piece "in C major" keeps returning to C, and ending on the tonic feels like coming home.

A chord progression is a series of chords. The chords built on the first, fourth and fifth notes of the scale, written I, IV and V, are the backbone of countless songs, from folk and blues to rock. The move from V back to I creates a strong sense of arrival. Many pop songs use the same four chords, I, V, vi and IV, in different orders.

---

## IV. Form, Instruments and the World

### Musical form

**Form** is the overall structure of a piece: how sections are arranged, repeated and contrasted. A popular song often uses verse and chorus: the verses tell the story with changing words, and the chorus repeats the main idea. Other forms include the twelve-bar blues and, in classical music, sonata form, in which themes are presented, developed and brought back.

Repetition with contrast is the basic principle of form. Too much repetition becomes boring, and too much contrast becomes confusing; good form balances the two.

### Instruments

Instruments make sound in a few basic ways. The Hornbostel–Sachs system, used by museums and scholars, groups them by what vibrates:

```mermaid
flowchart TD
  I["Musical instruments"] --> ID["Idiophones:<br/>the body vibrates<br/>(bells, xylophone)"]
  I --> M["Membranophones:<br/>a skin vibrates<br/>(drums)"]
  I --> CH["Chordophones:<br/>strings vibrate<br/>(guitar, violin, piano)"]
  I --> A["Aerophones:<br/>air vibrates<br/>(flute, trumpet, organ)"]
  I --> E["Electrophones:<br/>sound made<br/>electronically (synthesizer)"]
```

The oldest known instruments are flutes made of bird bone and mammoth ivory, found in caves in Germany and dated to about 40,000 years ago (Conard et al. 2009). A Western symphony **orchestra** groups instruments into strings, woodwind, brass and percussion. Since the twentieth century, electric instruments, synthesizers and computers have added countless new sounds.

### Music around the world

Musical systems differ widely. In Indian classical music, a **raga** is a framework of notes, typical phrases and moods on which musicians improvise, and a tala is a repeating rhythmic cycle. Arabic and Turkish music uses maqam systems that include intervals smaller than a semitone. The gamelan orchestras of Java and Bali use tuned gongs and metallophones in tuning systems different from the Western scale.

Much West African drumming uses **polyrhythm**: several different rhythms played at the same time, such as three beats against two, creating rich interlocking patterns. These traditions greatly influenced jazz, blues and popular music worldwide.

---

## V. Music and the Mind

### Why music moves us

Mehr and colleagues (2019) studied recordings and descriptions of songs from 315 societies and found music in every one. Songs used for the same purpose, such as lullabies, dance songs and love songs, share features that listeners from other cultures can often recognise.

Music moves us partly through **expectation**. As we listen, the brain predicts what will come next, based on everything we have heard before. When music meets, delays or cleverly breaks those predictions, we feel tension, surprise and pleasure. Salimpoor and colleagues (2011) found that the brain releases dopamine, a chemical linked to reward, both when listeners anticipate a favourite moment in a piece and when it arrives. Music also brings people together: singing, dancing or playing in time with others builds a sense of connection.

---

## VI. How We Know

- **Acoustics.** Physicists measure vibration, frequency and overtones with instruments and analysis software (Levitin 2006).
- **Music theory.** Theorists analyse scores and recordings to describe scales, harmony and form.
- **Ethnomusicology.** Researchers record and study music in its cultural setting around the world (Mehr et al. 2019).
- **Neuroscience and psychology.** Brain scans and experiments show how people perceive and respond to music (Salimpoor et al. 2011).
- **Archaeology.** Ancient instruments show how long humans have made music (Conard et al. 2009).
- **Limits.** Much of the world's music was never written down, and emotional responses are hard to measure.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Minor keys sound sad to everyone." | The link between minor and sad is partly learned and varies between cultures. |
| "Music theory is a set of rules composers must obey." | Theory describes common practice; composers often break it on purpose. |
| "You need perfect pitch to be a good musician." | Perfect pitch is rare; most fine musicians use relative pitch instead. |
| "Western scales are the natural or only system." | Many traditions use different scales, tunings and intervals. |
| "Listening to Mozart makes children smarter." | Later research did not support a lasting "Mozart effect" on intelligence. |

---

## VIII. Open Questions

- **Origins.** Why did music evolve: for bonding groups, for courtship, for calming babies, or as a by-product of other abilities?
- **Universals.** Which features of music are shared by all humans, and which are learned in a culture?
- **Emotion.** How exactly does a sequence of sounds create strong feelings?
- **New tools.** How will AI that can compose music change how people make and value it?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz humanities.how-music-works` to record how you did and schedule reviews.

1. [explain] What decides the pitch of a note?
   <details><summary>Answer</summary>

   Its frequency, the number of vibrations per second; faster vibration gives a higher pitch.
   </details>

2. [explain] Why do a flute and a violin sound different playing the same note?
   <details><summary>Answer</summary>

   Timbre: each instrument produces a different mix of overtones along with the main frequency.
   </details>

3. [apply] A note is at 330 Hz. What is the frequency of the note an octave higher?
   <details><summary>Answer</summary>

   660 Hz; an octave doubles the frequency.
   </details>

4. [recall] What is the difference between tempo and metre?
   <details><summary>Answer</summary>

   Tempo is how fast the beats come; metre is how beats are grouped into repeating patterns.
   </details>

5. [recall] What is syncopation?
   <details><summary>Answer</summary>

   Putting accents where they are not expected, between beats or on weak beats.
   </details>

6. [explain] Why do some intervals sound consonant?
   <details><summary>Answer</summary>

   Their frequencies are in simple ratios, such as 2:1 or 3:2, though culture also shapes what sounds consonant.
   </details>

7. [recall] What are the five Hornbostel–Sachs groups of instruments?
   <details><summary>Answer</summary>

   Idiophones, membranophones, chordophones, aerophones and electrophones.
   </details>

8. [explain] How does expectation help explain why music gives pleasure?
   <details><summary>Answer</summary>

   The brain predicts what comes next; music that meets, delays or breaks predictions creates tension and release, and dopamine is released at anticipated peaks.
   </details>

---

## Key References

- **Levitin, D. J.** *This Is Your Brain on Music: The Science of a Human Obsession.* Dutton, 2006.
- **Schmidt-Jones, C.** *Understanding Basic Music Theory.* OpenStax CNX, 2007. https://open.umn.edu/opentextbooks/textbooks/understanding-basic-music-theory
- **Mehr, S. A., et al.** "Universality and Diversity in Human Song." *Science* 366 (2019): eaax0868. https://doi.org/10.1126/science.aax0868
- **Salimpoor, V. N., et al.** "Anatomically Distinct Dopamine Release during Anticipation and Experience of Peak Emotion to Music." *Nature Neuroscience* 14 (2011): 257–262. https://doi.org/10.1038/nn.2726
- **Conard, N. J., Malina, M., and Münzel, S. C.** "New Flutes Document the Earliest Musical Tradition in Southwestern Germany." *Nature* 460 (2009): 737–740. https://doi.org/10.1038/nature08169
- **World Health Organization.** *Global Standard for Safe Listening Venues and Events.* 2022. https://www.who.int/publications/i/item/9789240043114
- **International Organization for Standardization.** *ISO 16:1975 Acoustics: Standard Tuning Frequency.* 1975.
- **Nettl, B.** *The Study of Ethnomusicology*, 3rd ed. University of Illinois Press, 2015.

---

## Glossary

| Term | Definition |
|------|------------|
| **Frequency** | The number of vibrations per second, measured in hertz. |
| **Hertz** | The unit of frequency: one vibration per second. |
| **Pitch** | How high or low a note sounds. |
| **Timbre** | The tone colour that makes instruments sound different. |
| **Overtones** | Higher frequencies, at whole-number multiples, that sound with a main note. |
| **Decibels** | The unit of loudness; each 10 dB step is ten times more sound energy. |
| **Beat** | The steady pulse of music. |
| **Tempo** | The speed of the beat, in beats per minute. |
| **Metre** | The grouping of beats into repeating strong and weak patterns. |
| **Syncopation** | Accents placed off the expected beat. |
| **Octave** | The distance between two notes where one has twice the frequency of the other. |
| **Semitone** | The smallest step in Western music: one-twelfth of an octave. |
| **Scale** | A set of notes in order, chosen from the octave. |
| **Melody** | A sequence of single notes heard as one line. |
| **Motif** | A short musical idea that is repeated and changed. |
| **Harmony** | Different notes sounding at the same time. |
| **Chord** | Three or more notes played together. |
| **Consonance** | A combination of notes that sounds stable and restful. |
| **Dissonance** | A combination of notes that sounds tense. |
| **Key** | The tonic and scale around which a piece is organised. |
| **Tonic** | The home note of a key. |
| **Form** | The overall structure of a piece of music. |
| **Orchestra** | A large group of instruments: strings, woodwind, brass and percussion. |
| **Raga** | In Indian classical music, a framework of notes, phrases and mood for improvisation. |
| **Polyrhythm** | Several different rhythms played at the same time. |
