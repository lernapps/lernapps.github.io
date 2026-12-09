// The voice of the films: the narrator speaks with a voice of ElevenLabs. The ID is a standard
// voice that every ElevenLabs account has; the model speaks German and English.
// The films have no music yet. To add one piece under all films, put it in music/ and name it:
//   music: { file: 'music/bed.mp3', level: 0.3, fadeIn: 1.5, fadeOut: 3.5, duck: { threshold: 0.02, ratio: 10, attack: 60, release: 900 } }
// "level" is its volume in the pauses (1 is the file as it is). While the narrator speaks, "duck"
// lowers it further.
export default {
  model: 'eleven_multilingual_v2',
  narrator: { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda' },
  music: null,
};
