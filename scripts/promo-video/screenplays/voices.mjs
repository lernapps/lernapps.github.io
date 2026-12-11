// The voice of the films: the narrator speaks with a voice of ElevenLabs. The ID is a standard
// voice that every ElevenLabs account has; the model speaks German and English.
// The films have no music yet. To add one piece under all films, put it in music/ and name it:
//   music: { file: 'music/bed.mp3', level: 0.3, fadeIn: 1.5, fadeOut: 3.5, duck: { threshold: 0.02, ratio: 10, attack: 60, release: 900 } }
// "level" is its volume in the pauses (1 is the file as it is). While the narrator speaks, "duck"
// lowers it further.
export default {
  model: 'eleven_multilingual_v2',
  // Two voices, chosen by the owner from samples. The narrator is the voice of lernapps.net in every film: he says
  // what the platform does and invites. The figure tells her own story in the first person (a sentence with
  // by: 'figure'). One voice per scene; they do not alternate sentence by sentence.
  // Each voice has its own settings. All are lively (little stability, much style): a calm narrator was sleepy.
  narrator: { id: 'bIHbv24MWmeRgasZH58o', name: 'Will', settings: { stability: 0.2, similarity_boost: 0.8, style: 0.75, use_speaker_boost: true, speed: 1.08 } },
  figure: { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', settings: { stability: 0.3, similarity_boost: 0.75, style: 0.45, use_speaker_boost: true } },
  // The figure of the film for parents: a father. The owner chose the voice from samples. A screenplay names any
  // voice of this file with by: '<key>'.
  parent: { id: 'cjVigY5qzO86Huf0OWal', name: 'Eric', settings: { stability: 0.15, similarity_boost: 0.75, style: 0.8, use_speaker_boost: true, speed: 1.12 } },
  // The figure of the tutor film: a schoolboy (a boy on purpose, so that maths does not get a stereotype). A child's
  // voice from the voice library of ElevenLabs, chosen by the owner from three samples.
  student: { id: 'uM8iMoqaSe1eDaJiWfxf', name: 'Junge', settings: { stability: 0.2, similarity_boost: 0.75, style: 0.7, use_speaker_boost: true } },
  // The figure of the film about building: a teacher who adapts an app (first person). Matilda, chosen by the owner.
  maker: { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda', settings: { stability: 0.2, similarity_boost: 0.75, style: 0.7, use_speaker_boost: true } },
  // How the voice gets a name that it would speak badly as written: [written, spoken].
  // Capitals stress a word: the voice gets "DICH", the picture keeps "dich".
  say: [['lernapps.net', 'Lern-Äpps Punkt Net'], ['eine App für dich bleiben', 'eine App für DICH bleiben'], ['Aber mit deinem Assistenten', 'Aber mit DEINEM Assistenten']],
  // One piece under all films: plucked guitar and marimba, made with ElevenLabs Music. The file is not in the
  // repository: it lies in the release "promo-videos" (publish.sh uploads it, fetch.mjs --music gets it).
  music: { file: 'music/bed.mp3', level: 0.3, fadeIn: 1.5, fadeOut: 3.5, duck: { threshold: 0.02, ratio: 8, attack: 60, release: 900 } },
};
