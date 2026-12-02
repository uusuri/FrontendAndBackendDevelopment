const lofree = "https://www.lofree.co/products/";
const switches = {
  Specter: {
    name: "Lofree × Kailh Specter",
    type: "Линейный",
    force: "40 ± 10 гс",
    actuation: "1,2 ± 0,3 мм",
    travel: "2,8 ± 0,25 мм",
  },
  Pulse: {
    name: "Lofree × Kailh Pulse",
    type: "Тактильный",
    force: "40 ± 10 гс",
    actuation: "1,6 ± 0,3 мм",
    travel: "2,8 ± 0,25 мм",
  },
  Surfer: {
    name: "Lofree × Kailh Surfer",
    type: "Линейный",
    force: "40 ± 10 гс",
    actuation: "1,3 ± 0,3 мм",
    travel: "2,8 ± 0,25 мм",
  },
  Void: {
    name: "Lofree × Kailh Void",
    type: "Тихий линейный",
    force: "40 ± 10 гс",
    actuation: "1,3 ± 0,3 мм",
    travel: "2,8 ± 0,25 мм",
  },
  Echo: {
    name: "Lofree × Kailh Echo",
    type: "Линейный",
    force: "45 ± 10 гс",
    actuation: "1,2 ± 0,3 мм",
    travel: "2,8 ± 0,25 мм",
  },
  Edge: {
    name: "Kailh POM Switch 2.0",
    type: "Линейный",
    force: "50 ± 10 гс",
    actuation: "1,3 ± 0,3 мм",
    travel: "2,4 ± 0,25 мм",
  },
  Retro: {
    name: "Lofree × Gateron",
    type: "Линейный",
    force: "45 гс",
    actuation: "Не указано",
    travel: "Не указано",
  },
  Lipstick: {
    name: "Lofree × Gateron",
    type: "Линейный",
    force: "40 гс",
    actuation: "Не указано",
    travel: "Не указано",
  },
  Starlight: {
    name: "WLMOUSE × Gateron Starlight",
    type: "Магнитный, линейный",
    force: "33 ± 5 гс (начальное)",
    actuation: "Настраивается",
    travel: "3,5 ± 0,1 мм",
  },
  Nightfall: {
    name: "Nightfall (Gateron)",
    type: "Магнитный, линейный",
    force: "36 ± 5 гс (начальное)",
    actuation: "Настраивается",
    travel: "3,5 ± 0,1 мм",
  },
  Shadow: {
    name: "Shadow (TTC)",
    type: "Магнитный, линейный",
    force: "36 ± 5 гс (начальное)",
    actuation: "Настраивается",
    travel: "3,4 ± 0,2 мм",
  },
};
const lite = {
  body: "ABS-пластик",
  keycaps: "PBT, двойное литьё",
  switchId: "Specter",
};
const flow = {
  body: "Алюминий",
  keycaps: "PBT + PC, двойное литьё",
  switchId: "Pulse",
};
const lite2 = {
  body: "ABS-пластик",
  keycaps: "PBT, двойное литьё",
  switchId: "Echo",
};
export const keyboardSpecs = {
  "Lofree Flow Lite84": {
    ...lite,
    layout: "84 клавиши · 75%",
    source: `${lofree}flow-lite84-mechanical-keyboard`,
  },
  "Lofree Flow Lite100": {
    ...lite,
    layout: "100 клавиш · 96%",
    source: `${lofree}flow-lite100-mechanical-keyboard`,
  },
  "Lofree Flow 2 68": {
    ...flow,
    layout: "68 клавиш · 65%",
    source: `${lofree}flow-2-68-low-profile-mechanical-keyboard`,
  },
  "Lofree Flow 2 84": {
    ...flow,
    layout: "84 клавиши · 75%",
    source: `${lofree}flow-2-84-low-profile-mechanical-keyboard`,
  },
  "Lofree Flow 2 100": {
    ...flow,
    layout: "100 клавиш · 96%",
    source: `${lofree}flow-2-100-low-profile-mechanical-keyboard`,
  },
  "Lofree Flow Lite 2 84": {
    ...lite2,
    layout: "84 клавиши · 75%",
    source: `${lofree}flow-lite-2-84-low-profile-mechanical-keyboard`,
  },
  "Lofree Flow Lite 2 100": {
    ...lite2,
    layout: "100 клавиш · 96%",
    source: `${lofree}flow-lite-2-100-low-profile-mechanical-keyboard`,
  },
  "Lofree Edge": {
    body: "Карбон и магниевый сплав",
    keycaps: "PBT",
    layout: "84 клавиши · 75%",
    switchId: "Edge",
    source: `${lofree}edge-mechanical-keyboard`,
  },
  "Lofree 1970s Mechanical Keyboard": {
    body: "ABS-пластик",
    keycaps: "PBT / PC",
    layout: "84 клавиши · 75%",
    switchId: "Retro",
    source: `${lofree}1970s-mechanical-keyboard`,
  },
  "Lofree Lipstick Mechanical Keyboard": {
    body: "ABS-пластик",
    keycaps: "PBT / PC",
    layout: "84 клавиши · 75%",
    switchId: "Lipstick",
    source: `${lofree}lipstick-mechanical-keyboard`,
  },
  "WLmouse HUAN63 HE Magnesium Alloys Keyboard": {
    body: "Магниевый сплав",
    keycaps: "Прозрачный PC",
    layout: "64 клавиши · 60%",
    switchId: "Starlight",
    source: "https://www.wlmouse.com/products/huan63",
  },
  "WLmouse YING75 HE Forged Carbon Fiber Keyboard": {
    body: "Кованый карбон",
    keycaps: "Black: PC; White: PBT",
    layout: "84 клавиши · 75%",
    switchId: null,
    choices: ["Nightfall", "Shadow"],
    source: "https://www.wlmouse.com/products/ying75",
  },
};
export function getKeyboardInfo(name, color = "", selectedSwitch = "") {
  const spec = keyboardSpecs[name];
  if (!spec) return null;
  let id = spec.switchId;
  if (name.startsWith("Lofree Flow 2 "))
    id = ["Pulse", "Surfer", "Void"].find((x) => color.includes(x)) || null;
  if (spec.choices)
    id = spec.choices.includes(selectedSwitch)
      ? selectedSwitch
      : spec.choices[0];
  const keycaps = name.startsWith("WLmouse YING75")
    ? color === "Black"
      ? "Прозрачный PC"
      : "PBT, двойное литьё"
    : spec.keycaps;
  return {
    ...spec,
    keycaps,
    currentSwitch: switches[id] || null,
    switchId: id,
  };
}
export function getSwitchName(id) {
  return switches[id]?.name || id;
}
