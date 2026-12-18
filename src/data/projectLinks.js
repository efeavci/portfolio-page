export const projects = [
  {
    id: "ki",
    title: "KI & Automatisierung",
    match: /whisper|ollama|elevenlabs|automati|intranet|claude code/i,
  },
  { id: "monitoring", title: "Monitoring", match: /monitoring/i },
  { id: "hotchilli", title: "Hot Chilli Pepper", match: /hot chilli/i },
  { id: "ecocharge", title: "EcoCharge", match: /ecocharge/i },
  {
    id: "sbc",
    title: "3CX SBC auf Raspberry Pi",
    match: /raspberry|\bsbcs?\b|session border/i,
  },
  {
    id: "gws",
    title: "Migration zu Google Workspace",
    match: /google workspace/i,
  },
];

export function relatedProjects(answer) {
  return projects.filter((project) => project.match.test(answer));
}
