export interface NavItem {
  id: string;
  label: string;
}

export const navItems: NavItem[] = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "A doença" },
  { id: "metodologia", label: "Metodologia" },
  { id: "cronologia", label: "Relato de caso" },
  { id: "figuras", label: "Figuras" },
  { id: "anexos", label: "Exames" },
  { id: "discussao", label: "Discussão" },
  { id: "referencias", label: "Referências" },
];
