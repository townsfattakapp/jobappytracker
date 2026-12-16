/**
 * Coding-judge problem specs: signatures and test-case shapes shared by the
 * server harness and the browser (starter code). Kept small on purpose; the
 * program builder lives in ./harness.ts and runs on the server only.
 */

export type JudgeLanguage = 'java' | 'python' | 'cpp' | 'go' | 'javascript' | 'typescript'
export const JUDGE_LANGUAGES: JudgeLanguage[] = ['java', 'python', 'cpp', 'go', 'javascript', 'typescript']

/** Value types a parameter or return value can have. */
export type JudgeType = 'int' | 'uint32' | 'long' | 'double' | 'bool' | 'string' | 'int[]' | 'int[][]' | 'string[]' | 'string[][]' | 'char[][]' | 'ListNode' | 'CycleList' | 'TreeNode' | 'Graph' | 'void'

export interface FunctionSpec {
  compare: 'exact' | 'sorted' | 'nested' | 'float'
  fn: string
  params: [string, JudgeType][]
  returns: JudgeType
  /** Name of the single argument when the problem shows it differently (clone graph shows `adjList`). */
  label?: string
}

export interface DesignSpec {
  compare: 'exact' | 'sorted' | 'nested' | 'float'
  design: { cls: string; ctor: JudgeType[]; methods: Record<string, [JudgeType[], JudgeType]> }
}

export type ProblemSpec = FunctionSpec | DesignSpec

export interface JudgeCase {
  args: unknown[]
  ops?: string[]
  expected: unknown
  visible: boolean
}

/** Prefix of the lines the harness prints around each test case. */
export const MARK = '@@JUDGE@@'

export const isDesign = (spec: ProblemSpec): spec is DesignSpec => 'design' in spec

/** Starter code for languages the problem itself does not ship (JavaScript), in LeetCode's style. */
export function starterFor(language: JudgeLanguage, spec: ProblemSpec): string {
  if (language !== 'javascript') return ''
  if (isDesign(spec)) {
    const d = spec.design
    const ctorNames = d.ctor.map((_, i) => ['capacity', 'size', 'k'][i] ?? `arg${i}`)
    const methods = Object.entries(d.methods).map(([name, [params]]) => `  ${name}(${params.map((_, i) => ['val', 'key', 'value'][i] ?? `arg${i}`).join(', ')}) {\n\n  }`)
    return `class ${d.cls} {\n  constructor(${ctorNames.join(', ')}) {\n\n  }\n\n${methods.join('\n\n')}\n}\n`
  }
  return `/**\n${spec.params.map(([n, t]) => ` * @param {${jsDocType(t)}} ${n}`).join('\n')}\n * @return {${jsDocType(spec.returns)}}\n */\nfunction ${spec.fn}(${spec.params.map(([n]) => n).join(', ')}) {\n\n}\n`
}

function jsDocType(t: JudgeType): string {
  const map: Partial<Record<JudgeType, string>> = { int: 'number', uint32: 'number', long: 'number', double: 'number', bool: 'boolean', 'int[]': 'number[]', 'int[][]': 'number[][]', 'string[]': 'string[]', 'string[][]': 'string[][]', 'char[][]': 'character[][]', ListNode: 'ListNode', CycleList: 'ListNode', TreeNode: 'TreeNode', Graph: '_Node' }
  return map[t] ?? t
}
