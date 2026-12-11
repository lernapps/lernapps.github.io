// The clock of a take. A screenplay lists its beats in order and gives no times: this file sets
// them, so that the film has no dead air and the narrator never speaks two sentences at once.
//
// There are two lanes. The narrator speaks one sentence after the other. Actions (open a page,
// click, type, scroll) run one after the other too, next to the speech:
//   - an action after a sentence starts with that sentence;
//   - a scene starts when both lanes are done.
// A beat can change this:
//   gap: seconds       the pause before the beat, in place of the usual one
//   after: 'speech'    an action that waits until the sentence before it has ended
//   after: 'actions'   a sentence that waits until the actions before it are done
//   hold: seconds      time to look at the result of an action

// The pace is brisk on purpose: a slower film was tiring. Pauses between sentences and scenes are short, and a
// "hold" of a screenplay counts for less than it says.
export const HOLD = 0.7; // the share of a beat's hold that the clock keeps
export const CPS = 14; // characters per second that the shoot types into a field
export const CHAT_CPS = 45; // typing in the chat: a message is long, and nobody wants to watch it grow

// How long an action takes, in seconds: a guess. The shoot reports an action that started late.
export function lengthOf(b) {
  if (b.browse) return 1.6;
  if (b.click) return 1.3;
  if (b.fill) return b.text.length / CPS + 0.8;
  if (b.scroll !== undefined) return 1.2;
  if (b.press) return 0.5;
  if (b.list) return 0.6;
  if (b.pick) return 0.8;
  if (b.play) return b.seconds;
  // In the chat the creator types fast; the assistant's answer and each of its steps take a moment to appear.
  if (b.chat) return b.chat === 'you' ? b.text.length / CHAT_CPS + 0.9 : b.chat === 'agent' ? 1.2 : b.chat === 'sent' ? 0.6 : b.chat === 'step' ? 0.7 : 0.5;
  return 0;
}

// Sets b.at for every beat of the take and returns the length of the take in seconds.
// seconds(text) is the length of a spoken sentence.
export function schedule(take, seconds) {
  let speechStart = 0;
  let speechEnd = 0;
  let spoke = false; // whether the narrator has spoken in this scene
  let actionEnd = 0;
  let floor = 0; // the start of the scene, or the end of a beat that waits
  const r = t => Math.round(t * 100) / 100;
  take.forEach((b, i) => {
    if (b.scene) {
      b.at = i === 0 ? 0 : r(Math.max(speechEnd + 0.35, actionEnd + (b.gap ?? 0.4)));
      floor = b.at;
      spoke = false;
    } else if (b.say) {
      let at = Math.max(floor + 0.4, speechEnd + (b.gap ?? 0.35));
      if (b.after === 'actions') at = Math.max(at, actionEnd + 0.3);
      b.at = r(at);
      speechStart = b.at;
      speechEnd = b.at + seconds(b.say);
      spoke = true;
    } else if (b.wait) {
      b.at = r(Math.max(speechEnd, actionEnd) + b.wait);
      actionEnd = floor = b.at;
    } else {
      let anchor = floor + 0.4;
      if (b.after === 'speech') anchor = speechEnd + (b.gap ?? 0.4);
      else if (spoke) anchor = speechStart + (b.gap ?? 0.5);
      b.at = r(Math.max(anchor, actionEnd + 0.3));
      actionEnd = b.at + lengthOf(b) + (b.hold || 0) * HOLD;
    }
  });
  return r(Math.max(speechEnd, actionEnd) + 0.6);
}
