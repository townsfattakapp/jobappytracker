/**
 * Draws a Mermaid diagram as SVG in the app's own palette, light or dark.
 * Mermaid is loaded on first use so pages without diagrams never download it.
 */

let counter = 0

const LIGHT = {
  background: '#fefdfc',
  primaryColor: '#e2efed',
  primaryTextColor: '#251f1c',
  primaryBorderColor: '#19676b',
  secondaryColor: '#f6eedf',
  secondaryTextColor: '#251f1c',
  secondaryBorderColor: '#b98a3c',
  tertiaryColor: '#f3f0eb',
  tertiaryTextColor: '#251f1c',
  tertiaryBorderColor: '#cfc6ba',
  lineColor: '#6e655d',
  textColor: '#251f1c',
  mainBkg: '#e2efed',
  nodeBorder: '#19676b',
  clusterBkg: '#f7f5f1',
  clusterBorder: '#d9d1c6',
  edgeLabelBackground: '#fefdfc',
  titleColor: '#251f1c',
  actorBkg: '#e2efed',
  actorBorder: '#19676b',
  actorTextColor: '#251f1c',
  actorLineColor: '#a39a8f',
  signalColor: '#4a423c',
  signalTextColor: '#251f1c',
  labelBoxBkgColor: '#f6eedf',
  labelBoxBorderColor: '#b98a3c',
  labelTextColor: '#251f1c',
  loopTextColor: '#251f1c',
  noteBkgColor: '#fbf3df',
  noteBorderColor: '#d2a24c',
  noteTextColor: '#251f1c',
  activationBkgColor: '#d3e8e5',
  activationBorderColor: '#19676b',
  classText: '#251f1c',
}

const DARK = {
  background: '#232120',
  primaryColor: '#1d3532',
  primaryTextColor: '#e8e3da',
  primaryBorderColor: '#4fb8a8',
  secondaryColor: '#3a2f1e',
  secondaryTextColor: '#e8e3da',
  secondaryBorderColor: '#d4a85a',
  tertiaryColor: '#2b2926',
  tertiaryTextColor: '#e8e3da',
  tertiaryBorderColor: '#4a4540',
  lineColor: '#a69e94',
  textColor: '#e8e3da',
  mainBkg: '#1d3532',
  nodeBorder: '#4fb8a8',
  clusterBkg: '#282624',
  clusterBorder: '#47423d',
  edgeLabelBackground: '#232120',
  titleColor: '#e8e3da',
  actorBkg: '#1d3532',
  actorBorder: '#4fb8a8',
  actorTextColor: '#e8e3da',
  actorLineColor: '#6d665f',
  signalColor: '#cfc8bd',
  signalTextColor: '#e8e3da',
  labelBoxBkgColor: '#3a2f1e',
  labelBoxBorderColor: '#d4a85a',
  labelTextColor: '#e8e3da',
  loopTextColor: '#e8e3da',
  noteBkgColor: '#3a2f1e',
  noteBorderColor: '#d4a85a',
  noteTextColor: '#e8e3da',
  activationBkgColor: '#28433f',
  activationBorderColor: '#4fb8a8',
  classText: '#e8e3da',
}

/** Returns the SVG markup, or throws with Mermaid's parse error. */
export async function renderMermaidSvg(code: string, dark: boolean): Promise<string> {
  const mermaid = (await import('mermaid')).default
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    darkMode: dark,
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
    themeVariables: { ...(dark ? DARK : LIGHT), fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', fontSize: '14px' },
    flowchart: { htmlLabels: true, curve: 'basis', padding: 12 },
    sequence: { mirrorActors: false },
  })
  counter += 1
  const id = `lesson-diagram-${counter}`
  try {
    const { svg } = await mermaid.render(id, code.trim())
    return svg
  } finally {
    // A failed render leaves its scratch element in the body.
    document.getElementById(`d${id}`)?.remove()
  }
}
