// English strings for the compatibility page (en.html). Logic stays in reading.js; this maps its codes to English.
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.EN = factory();
})(this, function () {
  const EL = { 木: 'Wood', 火: 'Fire', 土: 'Earth', 金: 'Metal', 水: 'Water' };
  // Day Master: [name, who you are]
  const DM = {
    甲: ['Yang Wood · The Great Tree', 'Steady and leader-like on the outside, secretly craving recognition. One sincere compliment and you would work all night.'],
    乙: ['Yin Wood · The Flower Vine', 'Soft on the surface, impossibly resilient underneath. Once you decide, you get there, even if you take the long way around.'],
    丙: ['Yang Fire · The Sun', 'You light up every room, then quietly burn out when you are alone. Almost nobody notices that you are tired.'],
    丁: ['Yin Fire · The Candle', 'Calm outside, fire inside. You keep smiling, but you remember every single slight.'],
    戊: ['Yang Earth · The Mountain', 'Unshakable and deeply loyal, but you rarely say it out loud, so the people closest to you know you the least.'],
    己: ['Yin Earth · The Garden Field', 'You take care of everyone, and almost nobody takes care of you. "Am I the only one giving here?" sounds familiar, right?'],
    庚: ['Yang Metal · The Sword', 'Cool at first glance, loyal to the very end. Betrayal is the one thing you never forgive.'],
    辛: ['Yin Metal · The Jewel', 'Polished and refined, yet secretly sensitive to judgment. One passing comment can echo in your head for days.'],
    壬: ['Yang Water · The Ocean', 'Easygoing on the surface, always calculating underneath. Very few people ever see all of you.'],
    癸: ['Yin Water · The Rain', 'Gentle and kind, with a mind that will not switch off at night. You soak up everyone else\'s feelings.'],
  };
  const LOVE = {
    甲: 'Falls hard and goes straight for it. The catch: leading slowly turns into "just do it my way."',
    乙: 'Approaches softly and holds on for a long time. Adapts so much to the partner that they quietly wear themselves out.',
    丙: 'Love at first sight, loud and warm. But they cool off just as visibly, which makes partners nervous.',
    丁: 'Loves one person, deeply. Keeps small hurts inside, then lets them all out at once.',
    戊: 'Slow to start, impossible to stop. So bad at showing it that they always hear "do you even like me?"',
    己: 'The caring, looks-after-you type. If the care is not returned, they start keeping score.',
    庚: 'No games, no mixed signals. Protects their person fiercely, but the cool tone gets misread.',
    辛: 'High standards and a refined taste. Wants thoughtful gestures, and one small letdown can cool everything.',
    壬: 'Free-spirited and hates feeling tied down. Partners never quite know what they are thinking.',
    癸: 'Reads their partner\'s heart first. But imagines the worst alone and gets hurt alone.',
  };
  const LINE = {
    ganhe: 'Your Day Masters form a Heavenly Combination. It is the kind of pull you cannot explain: you would click from the very first meeting.',
    liuhe: 'Your "spouse palaces" (the branch under your Day Master) are in harmony. The longer you are together, the more comfortable it gets.',
    clash: 'Your spouse palaces clash. The spark is strong, but everyday habits would lead to fights.',
    fillMe: 'They carry exactly the element you are missing. With them around, your life simply flows better.',
    fillYou: 'You carry the element they need. They would end up leaning on you.',
    same: 'You share the same element. You talk like best friends, but neither of you ever backs down.',
    none: 'Two different worlds. Less instant chemistry, more a bond you build with effort.',
  };
  const WHY = {
    ganhe: 'Day stems form a Heavenly Combination (天干合)', liuhe: 'Day branches form a Six Harmony (六合)', clash: 'Day branches clash (沖)',
    fillMe: 'Their strongest element is your Useful God (用神)', fillYou: 'Your strongest element is their Useful God (用神)', same: 'Same Day Master element',
  };
  const verdict = s => (s >= 85 ? 'Destined match: do not let this one go' : s >= 70 ? 'A great match' : s >= 55 ? 'Grows stronger with effort' : 'Sparks fly, but it is not easy');
  return { EL, DM, LOVE, LINE, WHY, verdict };
});
