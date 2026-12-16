/**
 * The coding judge: wraps a learner's LeetCode-style solution (a `class Solution`,
 * a function, or a design class such as `LRUCache`) in a small program that reads
 * every test case from stdin, calls the solution once per case, and prints each
 * result between markers. ListNode, TreeNode and Node are provided, as on LeetCode.
 *
 * Pure string building, no I/O: the server route runs the program in the sandbox
 * and compares the results (see ./verdict.ts).
 */

import { isDesign, MARK, type JudgeCase, type JudgeLanguage, type JudgeType, type ProblemSpec } from './spec'
export { isDesign, JUDGE_LANGUAGES, starterFor, type DesignSpec, type FunctionSpec, type JudgeCase, type JudgeLanguage, type JudgeType, type ProblemSpec } from './spec'

export { MARK }

export interface BuiltProgram {
  code: string
  /** 1-based line where the learner's code starts, for mapping error line numbers back. */
  userStart: number
  userLines: number
}

// ------------------------------------------------------------------ stdin

/** First line: case count. Function cases: one JSON line per argument. Design cases: the ops line, then the args line. */
export function buildStdin(spec: ProblemSpec, cases: JudgeCase[]): string {
  const lines: string[] = [String(cases.length)]
  for (const c of cases) {
    if (isDesign(spec)) {
      lines.push(JSON.stringify(c.ops ?? []), JSON.stringify(c.args))
    } else {
      for (const a of c.args) lines.push(JSON.stringify(a))
    }
  }
  return lines.join('\n') + '\n'
}

// ------------------------------------------------------------------ helpers

const goName = (m: string) => m.charAt(0).toUpperCase() + m.slice(1)

function assemble(head: string, user: string, tail: string): BuiltProgram {
  const userStart = head.split('\n').length + 1
  return { code: `${head}\n${user}\n${tail}`, userStart, userLines: user.split('\n').length }
}

/** Moves `import …` lines (Java) out of the learner's code, keeping line numbers stable. */
function hoistJavaImports(code: string): { imports: string[]; body: string } {
  const imports: string[] = []
  const body = code
    .split('\n')
    .map((line) => {
      if (/^\s*import\s+[\w.*]+\s*;\s*$/.test(line)) {
        imports.push(line.trim())
        return ''
      }
      if (/^\s*package\s+[\w.]+\s*;\s*$/.test(line)) return ''
      return line
    })
    .join('\n')
  return { imports, body }
}

/** Removes `package` and `import` declarations from Go code (single and grouped), keeping line numbers stable. */
function hoistGoImports(code: string): { imports: string[]; body: string } {
  const imports: string[] = []
  const lines = code.split('\n')
  let inBlock = false
  const body = lines.map((line) => {
    const t = line.trim()
    if (inBlock) {
      if (t.startsWith(')')) inBlock = false
      else {
        const m = t.match(/^(\w+\s+)?"([^"]+)"/)
        if (m) imports.push(`${m[1] ?? ''}"${m[2]}"`)
      }
      return ''
    }
    if (/^package\s+\w+/.test(t)) return ''
    if (/^import\s*\($/.test(t)) {
      inBlock = true
      return ''
    }
    const single = t.match(/^import\s+(\w+\s+)?"([^"]+)"/)
    if (single) {
      imports.push(`${single[1] ?? ''}"${single[2]}"`)
      return ''
    }
    return line
  })
  return { imports, body: body.join('\n') }
}

// ------------------------------------------------------------------ Python

const PY_IN: Partial<Record<JudgeType, string>> = { ListNode: '_jdg_list', CycleList: '_jdg_cycle', TreeNode: '_jdg_tree', Graph: '_jdg_graph_in', double: 'float' }
const PY_OUT: Partial<Record<JudgeType, string>> = { ListNode: '_jdg_out_list', TreeNode: '_jdg_out_tree', Graph: '_jdg_out_graph', double: 'float', bool: 'bool' }

function pythonProgram(spec: ProblemSpec, user: string): BuiltProgram {
  const head = `import sys, json, time, math, heapq, bisect, itertools, functools, collections, string, re, random, threading, traceback
from typing import *
from collections import *
from heapq import *
from bisect import *
from functools import *
from itertools import *
from math import inf
sys.setrecursionlimit(1 << 20)

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []
`
  let call: string
  if (isDesign(spec)) {
    const d = spec.design
    const branches = Object.entries(d.methods)
      .map(([name, [params, ret]]) => {
        const args = params.map((t, i) => `${PY_IN[t] ?? ''}(a[${i}])`).join(', ')
        const invoke = `obj.${name}(${args})`
        return ret === 'void' ? `        elif op == ${JSON.stringify(name)}:\n            ${invoke}\n            out.append(None)` : `        elif op == ${JSON.stringify(name)}:\n            out.append(${PY_OUT[ret] ?? ''}(${invoke}))`
      })
      .join('\n')
    const ctorArgs = d.ctor.map((t, i) => `${PY_IN[t] ?? ''}(a[${i}])`).join(', ')
    call = `def _jdg_call(lines):
    ops = json.loads(lines[0]); args = json.loads(lines[1])
    out = []; obj = None
    for op, a in zip(ops, args):
        if op == ${JSON.stringify(d.cls)}:
            obj = ${d.cls}(${ctorArgs})
            out.append(None)
${branches}
        else:
            raise Exception("Unknown operation " + op)
    return out
_jdg_width = 2`
  } else {
    const conv = spec.params.map(([, t], i) => `${PY_IN[t] ?? ''}(json.loads(lines[${i}]))`).join(', ')
    call = `def _jdg_call(lines):
    global _jdg_orig
    _jdg_orig = set()
    fn = getattr(Solution(), ${JSON.stringify(spec.fn)}) if 'Solution' in globals() else globals()[${JSON.stringify(spec.fn)}]
    return ${PY_OUT[spec.returns] ?? ''}(fn(${conv}))
_jdg_width = ${spec.params.length}`
  }
  const tail = `
_jdg_orig = set()

def _jdg_list(a):
    d = ListNode(0); c = d
    for v in a:
        c.next = ListNode(v); c = c.next
    return d.next

def _jdg_cycle(a):
    vals, pos = a
    nodes = [ListNode(v) for v in vals]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if pos >= 0 and nodes:
        nodes[-1].next = nodes[pos]
    return nodes[0] if nodes else None

def _jdg_tree(a):
    if not a or a[0] is None:
        return None
    root = TreeNode(a[0]); q = deque([root]); i = 1
    while q and i < len(a):
        n = q.popleft()
        if i < len(a) and a[i] is not None:
            n.left = TreeNode(a[i]); q.append(n.left)
        i += 1
        if i < len(a) and a[i] is not None:
            n.right = TreeNode(a[i]); q.append(n.right)
        i += 1
    return root

def _jdg_graph_in(adj):
    global _jdg_orig
    if not adj:
        return None
    nodes = [Node(i + 1) for i in range(len(adj))]
    for i, ns in enumerate(adj):
        nodes[i].neighbors = [nodes[j - 1] for j in ns]
    _jdg_orig = set(map(id, nodes))
    return nodes[0]

def _jdg_out_list(h):
    out = []
    while h is not None:
        out.append(h.val); h = h.next
        if len(out) > 1000000:
            raise Exception("The returned list never ends (it has a cycle)")
    return out

def _jdg_out_tree(r):
    if r is None:
        return []
    out = []; q = deque([r])
    while q:
        n = q.popleft()
        if n is None:
            out.append(None); continue
        out.append(n.val); q.append(n.left); q.append(n.right)
    while out and out[-1] is None:
        out.pop()
    return out

def _jdg_out_graph(n):
    if n is None:
        return []
    seen = {n.val: n}; stack = [n]
    while stack:
        x = stack.pop()
        for y in x.neighbors:
            if y.val not in seen:
                seen[y.val] = y; stack.append(y)
    if any(id(x) in _jdg_orig for x in seen.values()):
        raise Exception("cloneGraph returned nodes of the original graph; it must return a deep copy")
    return [[y.val for y in seen[v].neighbors] if v in seen else [] for v in range(1, max(seen) + 1)]

def _jdg_main():
    data = sys.stdin.read().split("\\n")
    count = int(data[0]); pos = 1
    for i in range(count):
        lines = data[pos:pos + _jdg_width]; pos += _jdg_width
        print("\\n${MARK} B %d" % i, flush=True)
        t0 = time.perf_counter()
        try:
            res = _jdg_call(lines)
            ms = (time.perf_counter() - t0) * 1000
            print("\\n${MARK} R %d %.2f %s" % (i, ms, json.dumps(res, separators=(",", ":"))), flush=True)
        except RecursionError:
            ms = (time.perf_counter() - t0) * 1000
            print("\\n${MARK} E %d %.2f %s" % (i, ms, json.dumps("RecursionError: maximum recursion depth exceeded")), flush=True)
        except Exception as e:
            ms = (time.perf_counter() - t0) * 1000
            where = ""
            for fr in traceback.extract_tb(e.__traceback__):
                if fr.lineno and _JDG_USER_START <= fr.lineno < _JDG_USER_START + _JDG_USER_LINES:
                    where = " (line %d of your code)" % (fr.lineno - _JDG_USER_START + 1)
            print("\\n${MARK} E %d %.2f %s" % (i, ms, json.dumps("%s: %s%s" % (type(e).__name__, e, where))), flush=True)

threading.stack_size(256 * 1024 * 1024)
_jdg_t = threading.Thread(target=_jdg_main)
_jdg_t.start()
_jdg_t.join()
`
  const built = assemble(head, user, `${call}\n${tail}`)
  // The user-range constants are prepended at the very top, which shifts everything by two lines.
  const prefixed = `_JDG_USER_START = ${built.userStart + 2}\n_JDG_USER_LINES = ${built.userLines}\n${built.code}`
  return { code: prefixed, userStart: built.userStart + 2, userLines: built.userLines }
}

// ------------------------------------------------------------------ JavaScript / TypeScript

const JS_IN: Partial<Record<JudgeType, string>> = { ListNode: '__jdgList', CycleList: '__jdgCycle', TreeNode: '__jdgTree', Graph: '__jdgGraphIn' }
const JS_OUT: Partial<Record<JudgeType, string>> = { ListNode: '__jdgOutList', TreeNode: '__jdgOutTree', Graph: '__jdgOutGraph' }

function jsProgram(spec: ProblemSpec, user: string, ts: boolean): BuiltProgram {
  const head = `${ts ? '// @ts-nocheck\n' : ''}class ListNode { constructor(val, next) { this.val = val === undefined ? 0 : val; this.next = next === undefined ? null : next } }
class TreeNode { constructor(val, left, right) { this.val = val === undefined ? 0 : val; this.left = left === undefined ? null : left; this.right = right === undefined ? null : right } }
class _Node { constructor(val, neighbors) { this.val = val === undefined ? 0 : val; this.neighbors = neighbors === undefined ? [] : neighbors } }`
  let call: string
  if (isDesign(spec)) {
    const d = spec.design
    const branches = Object.entries(d.methods)
      .map(([name, [params, ret]]) => {
        const args = params.map((t, i) => `${JS_IN[t] ?? ''}(a[${i}])`).join(', ')
        return ret === 'void' ? `      case ${JSON.stringify(name)}: obj.${name}(${args}); out.push(null); break` : `      case ${JSON.stringify(name)}: out.push(${JS_OUT[ret] ?? ''}(obj.${name}(${args}))); break`
      })
      .join('\n')
    const ctorArgs = d.ctor.map((t, i) => `${JS_IN[t] ?? ''}(a[${i}])`).join(', ')
    call = `const __jdgWidth = 2
function __jdgCall(lines) {
  const ops = JSON.parse(lines[0]), args = JSON.parse(lines[1]), out = []
  let obj = null
  for (let k = 0; k < ops.length; k++) {
    const a = args[k]
    switch (ops[k]) {
      case ${JSON.stringify(d.cls)}: obj = new ${d.cls}(${ctorArgs}); out.push(null); break
${branches}
      default: throw new Error('Unknown operation ' + ops[k])
    }
  }
  return out
}`
  } else {
    const conv = spec.params.map(([, t], i) => `${JS_IN[t] ?? ''}(JSON.parse(lines[${i}]))`).join(', ')
    call = `const __jdgWidth = ${spec.params.length}
function __jdgCall(lines) {
  __jdgOrig = new Set()
  const fn = typeof ${spec.fn} === 'function' ? ${spec.fn} : typeof Solution === 'function' ? (...a) => new Solution().${spec.fn}(...a) : null
  if (!fn) throw new Error('Define a function named ${spec.fn}')
  return ${JS_OUT[spec.returns] ?? ''}(fn(${conv}))
}`
  }
  const tail = `let __jdgOrig = new Set()
function __jdgList(a) { const d = new ListNode(0); let c = d; for (const v of a) { c.next = new ListNode(v); c = c.next } return d.next }
function __jdgCycle(a) { const [vals, pos] = a; const n = vals.map((v) => new ListNode(v)); for (let i = 0; i + 1 < n.length; i++) n[i].next = n[i + 1]; if (pos >= 0 && n.length) n[n.length - 1].next = n[pos]; return n.length ? n[0] : null }
function __jdgTree(a) {
  if (!a.length || a[0] === null) return null
  const root = new TreeNode(a[0]), q = [root]; let i = 1, h = 0
  while (h < q.length && i < a.length) {
    const n = q[h++]
    if (i < a.length && a[i] !== null) { n.left = new TreeNode(a[i]); q.push(n.left) } i++
    if (i < a.length && a[i] !== null) { n.right = new TreeNode(a[i]); q.push(n.right) } i++
  }
  return root
}
function __jdgGraphIn(adj) { if (!adj.length) return null; const n = adj.map((_, i) => new _Node(i + 1)); adj.forEach((ns, i) => { n[i].neighbors = ns.map((j) => n[j - 1]) }); __jdgOrig = new Set(n); return n[0] }
function __jdgOutList(h) { const out = []; while (h) { out.push(h.val); h = h.next; if (out.length > 1000000) throw new Error('The returned list never ends (it has a cycle)') } return out }
function __jdgOutTree(r) { if (!r) return []; const out = [], q = [r]; let h = 0; while (h < q.length) { const n = q[h++]; if (!n) { out.push(null); continue } out.push(n.val); q.push(n.left || null, n.right || null) } while (out.length && out[out.length - 1] === null) out.pop(); return out }
function __jdgOutGraph(n) {
  if (!n) return []
  const seen = new Map([[n.val, n]]), st = [n]
  while (st.length) { const x = st.pop(); for (const y of x.neighbors) if (!seen.has(y.val)) { seen.set(y.val, y); st.push(y) } }
  for (const x of seen.values()) if (__jdgOrig.has(x)) throw new Error('cloneGraph returned nodes of the original graph; it must return a deep copy')
  const max = Math.max(...seen.keys()), out = []
  for (let v = 1; v <= max; v++) out.push(seen.has(v) ? seen.get(v).neighbors.map((y) => y.val) : [])
  return out
}
${call}
;(function __jdgMain() {
  const data = require('fs').readFileSync(0, 'utf8').split('\\n')
  const count = parseInt(data[0], 10); let pos = 1
  for (let i = 0; i < count; i++) {
    const lines = data.slice(pos, pos + __jdgWidth); pos += __jdgWidth
    process.stdout.write('\\n${MARK} B ' + i + '\\n')
    const t0 = process.hrtime.bigint()
    try {
      const res = __jdgCall(lines)
      const ms = Number(process.hrtime.bigint() - t0) / 1e6
      process.stdout.write('\\n${MARK} R ' + i + ' ' + ms.toFixed(2) + ' ' + JSON.stringify(res === undefined ? null : res) + '\\n')
    } catch (e) {
      const ms = Number(process.hrtime.bigint() - t0) / 1e6
      const msg = e instanceof RangeError && /call stack/.test(e.message) ? 'RangeError: Maximum call stack size exceeded (recursion too deep)' : (e && e.name ? e.name + ': ' + e.message : String(e))
      process.stdout.write('\\n${MARK} E ' + i + ' ' + ms.toFixed(2) + ' ' + JSON.stringify(msg) + '\\n')
    }
  }
})()`
  return assemble(head, user, tail)
}

// ------------------------------------------------------------------ Java

const JAVA_IN: Record<string, string> = { int: 'jInt', uint32: 'jInt', long: 'jLong', double: 'jDouble', bool: 'jBool', string: 'jStr', 'int[]': 'jIntArr', 'int[][]': 'jIntMat', 'string[]': 'jStrArr', 'string[][]': 'jStrMat', 'char[][]': 'jCharMat', ListNode: 'jList', CycleList: 'jCycle', TreeNode: 'jTree', Graph: 'jGraph' }

function javaProgram(spec: ProblemSpec, userCode: string): BuiltProgram {
  const { imports, body } = hoistJavaImports(userCode)
  const head = `import java.util.*;
import java.util.function.*;
import java.util.stream.*;
import java.io.*;
${[...new Set(imports)].join('\n')}
class ListNode { int val; ListNode next; ListNode() {} ListNode(int val) { this.val = val; } ListNode(int val, ListNode next) { this.val = val; this.next = next; } }
class TreeNode { int val; TreeNode left; TreeNode right; TreeNode() {} TreeNode(int val) { this.val = val; } TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; } }
class Node { public int val; public List<Node> neighbors; public Node() { val = 0; neighbors = new ArrayList<Node>(); } public Node(int _val) { val = _val; neighbors = new ArrayList<Node>(); } public Node(int _val, ArrayList<Node> _neighbors) { val = _val; neighbors = _neighbors; } }`
  let call: string
  if (isDesign(spec)) {
    const d = spec.design
    const branches = Object.entries(d.methods)
      .map(([name, [params, ret]]) => {
        const args = params.map((t, i) => `${JAVA_IN[t]}(a.get(${i}))`).join(', ')
        return ret === 'void' ? `        case ${JSON.stringify(name)}: obj.${name}(${args}); out.add(null); break;` : `        case ${JSON.stringify(name)}: out.add(obj.${name}(${args})); break;`
      })
      .join('\n')
    const ctorArgs = d.ctor.map((t, i) => `${JAVA_IN[t]}(a.get(${i}))`).join(', ')
    call = `  static final int WIDTH = 2;
  @SuppressWarnings("unchecked")
  static Object call(List<String> lines) {
    List<Object> ops = (List<Object>) parse(lines.get(0)), args = (List<Object>) parse(lines.get(1));
    List<Object> out = new ArrayList<>();
    ${d.cls} obj = null;
    for (int k = 0; k < ops.size(); k++) {
      List<Object> a = (List<Object>) args.get(k);
      switch ((String) ops.get(k)) {
        case ${JSON.stringify(d.cls)}: obj = new ${d.cls}(${ctorArgs}); out.add(null); break;
${branches}
        default: throw new RuntimeException("Unknown operation " + ops.get(k));
      }
    }
    return out;
  }`
  } else {
    const conv = spec.params.map(([, t], i) => `${JAVA_IN[t]}(parse(lines.get(${i})))`).join(', ')
    call = `  static final int WIDTH = ${spec.params.length};
  static Object call(List<String> lines) {
    ORIG = Collections.newSetFromMap(new IdentityHashMap<>());
    return new Solution().${spec.fn}(${conv});
  }`
  }
  const tail = `class Main {
  static Set<Object> ORIG = Collections.newSetFromMap(new IdentityHashMap<>());
  static String src; static int p;
  static Object parse(String s) { src = s; p = 0; return val(); }
  static void ws() { while (p < src.length() && Character.isWhitespace(src.charAt(p))) p++; }
  static Object val() {
    ws(); char c = src.charAt(p);
    if (c == '[') { p++; List<Object> l = new ArrayList<>(); ws(); if (src.charAt(p) == ']') { p++; return l; } while (true) { l.add(val()); ws(); char d = src.charAt(p++); if (d == ']') return l; } }
    if (c == '"') { p++; StringBuilder b = new StringBuilder(); while (true) { char d = src.charAt(p++); if (d == '"') return b.toString(); if (d == '\\\\') { char e = src.charAt(p++); if (e == 'n') b.append('\\n'); else if (e == 't') b.append('\\t'); else if (e == 'r') b.append('\\r'); else if (e == 'b') b.append('\\b'); else if (e == 'f') b.append('\\f'); else if (e == 'u') { b.append((char) Integer.parseInt(src.substring(p, p + 4), 16)); p += 4; } else b.append(e); } else b.append(d); } }
    if (src.startsWith("true", p)) { p += 4; return Boolean.TRUE; }
    if (src.startsWith("false", p)) { p += 5; return Boolean.FALSE; }
    if (src.startsWith("null", p)) { p += 4; return null; }
    int s = p; while (p < src.length() && "+-0123456789.eE".indexOf(src.charAt(p)) >= 0) p++;
    String n = src.substring(s, p);
    return (n.contains(".") || n.contains("e") || n.contains("E")) ? (Object) Double.parseDouble(n) : (Object) Long.parseLong(n);
  }
  static int jInt(Object o) { return ((Number) o).intValue(); }
  static long jLong(Object o) { return ((Number) o).longValue(); }
  static double jDouble(Object o) { return ((Number) o).doubleValue(); }
  static boolean jBool(Object o) { return (Boolean) o; }
  static String jStr(Object o) { return (String) o; }
  @SuppressWarnings("unchecked") static List<Object> jL(Object o) { return (List<Object>) o; }
  static int[] jIntArr(Object o) { List<Object> l = jL(o); int[] r = new int[l.size()]; for (int i = 0; i < r.length; i++) r[i] = jInt(l.get(i)); return r; }
  static int[][] jIntMat(Object o) { List<Object> l = jL(o); int[][] r = new int[l.size()][]; for (int i = 0; i < r.length; i++) r[i] = jIntArr(l.get(i)); return r; }
  static String[] jStrArr(Object o) { List<Object> l = jL(o); String[] r = new String[l.size()]; for (int i = 0; i < r.length; i++) r[i] = (String) l.get(i); return r; }
  static String[][] jStrMat(Object o) { List<Object> l = jL(o); String[][] r = new String[l.size()][]; for (int i = 0; i < r.length; i++) r[i] = jStrArr(l.get(i)); return r; }
  static char[][] jCharMat(Object o) { List<Object> l = jL(o); char[][] r = new char[l.size()][]; for (int i = 0; i < r.length; i++) { List<Object> row = jL(l.get(i)); r[i] = new char[row.size()]; for (int j = 0; j < row.size(); j++) r[i][j] = ((String) row.get(j)).charAt(0); } return r; }
  static ListNode jList(Object o) { ListNode d = new ListNode(0), c = d; for (Object v : jL(o)) { c.next = new ListNode(jInt(v)); c = c.next; } return d.next; }
  static ListNode jCycle(Object o) { List<Object> pair = jL(o); List<Object> vals = jL(pair.get(0)); int pos = jInt(pair.get(1)); ListNode[] n = new ListNode[vals.size()]; for (int i = 0; i < n.length; i++) n[i] = new ListNode(jInt(vals.get(i))); for (int i = 0; i + 1 < n.length; i++) n[i].next = n[i + 1]; if (pos >= 0 && n.length > 0) n[n.length - 1].next = n[pos]; return n.length > 0 ? n[0] : null; }
  static TreeNode jTree(Object o) { List<Object> a = jL(o); if (a.isEmpty() || a.get(0) == null) return null; TreeNode root = new TreeNode(jInt(a.get(0))); ArrayDeque<TreeNode> q = new ArrayDeque<>(); q.add(root); int i = 1; while (!q.isEmpty() && i < a.size()) { TreeNode n = q.poll(); if (i < a.size() && a.get(i) != null) { n.left = new TreeNode(jInt(a.get(i))); q.add(n.left); } i++; if (i < a.size() && a.get(i) != null) { n.right = new TreeNode(jInt(a.get(i))); q.add(n.right); } i++; } return root; }
  static Node jGraph(Object o) { List<Object> adj = jL(o); if (adj.isEmpty()) return null; Node[] n = new Node[adj.size()]; for (int i = 0; i < n.length; i++) { n[i] = new Node(i + 1); ORIG.add(n[i]); } for (int i = 0; i < n.length; i++) for (Object j : jL(adj.get(i))) n[i].neighbors.add(n[jInt(j) - 1]); return n[0]; }
  static void str(StringBuilder b, String s) { b.append('"'); for (char c : s.toCharArray()) { if (c == '"' || c == '\\\\') b.append('\\\\').append(c); else if (c == '\\n') b.append("\\\\n"); else if (c < 32) b.append(String.format("\\\\u%04x", (int) c)); else b.append(c); } b.append('"'); }
  static void ser(StringBuilder b, Object o) {
    if (o == null) { b.append("null"); return; }
    if (o instanceof Boolean || o instanceof Integer || o instanceof Long || o instanceof Short || o instanceof Byte) { b.append(o); return; }
    if (o instanceof Double || o instanceof Float) { double d = ((Number) o).doubleValue(); if (Double.isNaN(d) || Double.isInfinite(d)) b.append("null"); else b.append(d); return; }
    if (o instanceof Character) { str(b, String.valueOf(o)); return; }
    if (o instanceof String) { str(b, (String) o); return; }
    if (o instanceof int[]) { int[] a = (int[]) o; b.append('['); for (int i = 0; i < a.length; i++) { if (i > 0) b.append(','); b.append(a[i]); } b.append(']'); return; }
    if (o instanceof long[]) { long[] a = (long[]) o; b.append('['); for (int i = 0; i < a.length; i++) { if (i > 0) b.append(','); b.append(a[i]); } b.append(']'); return; }
    if (o instanceof double[]) { double[] a = (double[]) o; b.append('['); for (int i = 0; i < a.length; i++) { if (i > 0) b.append(','); b.append(a[i]); } b.append(']'); return; }
    if (o instanceof boolean[]) { boolean[] a = (boolean[]) o; b.append('['); for (int i = 0; i < a.length; i++) { if (i > 0) b.append(','); b.append(a[i]); } b.append(']'); return; }
    if (o instanceof char[]) { char[] a = (char[]) o; b.append('['); for (int i = 0; i < a.length; i++) { if (i > 0) b.append(','); str(b, String.valueOf(a[i])); } b.append(']'); return; }
    if (o instanceof Object[]) { Object[] a = (Object[]) o; b.append('['); for (int i = 0; i < a.length; i++) { if (i > 0) b.append(','); ser(b, a[i]); } b.append(']'); return; }
    if (o instanceof Collection) { b.append('['); boolean first = true; for (Object x : (Collection<?>) o) { if (!first) b.append(','); first = false; ser(b, x); } b.append(']'); return; }
    if (o instanceof ListNode) { b.append('['); int k = 0; for (ListNode c = (ListNode) o; c != null; c = c.next) { if (++k > 1000000) throw new RuntimeException("The returned list never ends (it has a cycle)"); if (k > 1) b.append(','); b.append(c.val); } b.append(']'); return; }
    if (o instanceof TreeNode) { List<String> out = new ArrayList<>(); ArrayDeque<Object> q = new ArrayDeque<>(); q.add(o); while (!q.isEmpty()) { Object x = q.poll(); if (x == ORIG) { out.add("null"); continue; } TreeNode t = (TreeNode) x; out.add(String.valueOf(t.val)); q.add(t.left == null ? ORIG : t.left); q.add(t.right == null ? ORIG : t.right); } int end = out.size(); while (end > 0 && out.get(end - 1).equals("null")) end--; b.append('[').append(String.join(",", out.subList(0, end))).append(']'); return; }
    if (o instanceof Node) { Map<Integer, Node> seen = new HashMap<>(); ArrayDeque<Node> st = new ArrayDeque<>(); Node n = (Node) o; seen.put(n.val, n); st.push(n); while (!st.isEmpty()) { Node x = st.pop(); for (Node y : x.neighbors) if (!seen.containsKey(y.val)) { seen.put(y.val, y); st.push(y); } } for (Node x : seen.values()) if (ORIG.contains(x)) throw new RuntimeException("cloneGraph returned nodes of the original graph; it must return a deep copy"); int max = Collections.max(seen.keySet()); b.append('['); for (int v = 1; v <= max; v++) { if (v > 1) b.append(','); b.append('['); Node x = seen.get(v); if (x != null) for (int i = 0; i < x.neighbors.size(); i++) { if (i > 0) b.append(','); b.append(x.neighbors.get(i).val); } b.append(']'); } b.append(']'); return; }
    str(b, o.toString());
  }
${call}
  static String where(Throwable e) { for (StackTraceElement f : e.getStackTrace()) { int ln = f.getLineNumber(); if (ln >= USER_START && ln < USER_START + USER_LINES) return " (line " + (ln - USER_START + 1) + " of your code)"; } return ""; }
  static void run() throws Exception {
    BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
    List<String> all = new ArrayList<>(); String line; while ((line = in.readLine()) != null) all.add(line);
    int count = Integer.parseInt(all.get(0).trim()), pos = 1;
    for (int i = 0; i < count; i++) {
      List<String> lines = all.subList(pos, pos + WIDTH); pos += WIDTH;
      System.out.println("\\n${MARK} B " + i); System.out.flush();
      long t0 = System.nanoTime();
      try {
        Object r = call(lines);
        double ms = (System.nanoTime() - t0) / 1e6;
        StringBuilder b = new StringBuilder(); ser(b, r);
        System.out.println("\\n${MARK} R " + i + " " + String.format(java.util.Locale.ROOT, "%.2f", ms) + " " + b); System.out.flush();
      } catch (Throwable e) {
        double ms = (System.nanoTime() - t0) / 1e6;
        StringBuilder b = new StringBuilder(); str(b, (e instanceof StackOverflowError ? "StackOverflowError: recursion too deep" : e.toString()) + where(e));
        System.out.println("\\n${MARK} E " + i + " " + String.format(java.util.Locale.ROOT, "%.2f", ms) + " " + b); System.out.flush();
      }
    }
  }
  public static void main(String[] args) throws Exception {
    Thread t = new Thread(null, () -> { try { run(); } catch (Exception e) { throw new RuntimeException(e); } }, "judge", 1L << 29);
    t.start(); t.join();
  }
  static final int USER_START = __USER_START__, USER_LINES = __USER_LINES__;
}`
  const built = assemble(head, body, tail)
  return { ...built, code: built.code.replace('__USER_START__', String(built.userStart)).replace('__USER_LINES__', String(built.userLines)) }
}

// ------------------------------------------------------------------ C++

const CPP_IN: Record<string, string> = { int: 'jInt', uint32: 'jU32', long: 'jLong', double: 'jDouble', bool: 'jBool', string: 'jStr', 'int[]': 'jIntVec', 'int[][]': 'jIntMat', 'string[]': 'jStrVec', 'string[][]': 'jStrMat', 'char[][]': 'jCharMat', ListNode: 'jList', CycleList: 'jCycle', TreeNode: 'jTree', Graph: 'jGraph' }

function cppProgram(spec: ProblemSpec, user: string): BuiltProgram {
  const head = `#include <bits/stdc++.h>
using namespace std;
struct ListNode { int val; ListNode *next; ListNode() : val(0), next(nullptr) {} ListNode(int x) : val(x), next(nullptr) {} ListNode(int x, ListNode *next) : val(x), next(next) {} };
struct TreeNode { int val; TreeNode *left; TreeNode *right; TreeNode() : val(0), left(nullptr), right(nullptr) {} TreeNode(int x) : val(x), left(nullptr), right(nullptr) {} TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {} };
class Node { public: int val; vector<Node*> neighbors; Node() { val = 0; neighbors = vector<Node*>(); } Node(int _val) { val = _val; neighbors = vector<Node*>(); } Node(int _val, vector<Node*> _neighbors) { val = _val; neighbors = _neighbors; } };`
  let call: string
  if (isDesign(spec)) {
    const d = spec.design
    const branches = Object.entries(d.methods)
      .map(([name, [params, ret]]) => {
        const args = params.map((t, i) => `jdg::${CPP_IN[t]}(a.a[${i}])`).join(', ')
        return ret === 'void' ? `      else if (op == ${JSON.stringify(name)}) { obj->${name}(${args}); out.push_back("null"); }` : `      else if (op == ${JSON.stringify(name)}) { out.push_back(jdg::ser(obj->${name}(${args}))); }`
      })
      .join('\n')
    const ctorArgs = d.ctor.map((t, i) => `jdg::${CPP_IN[t]}(a.a[${i}])`).join(', ')
    call = `  const int WIDTH = 2;
  string call(const vector<string>& lines) {
    J ops = parse(lines[0]), args = parse(lines[1]);
    vector<string> out; ${d.cls}* obj = nullptr;
    for (size_t k = 0; k < ops.a.size(); k++) {
      const string& op = ops.a[k].s; const J& a = args.a[k];
      if (op == ${JSON.stringify(d.cls)}) { obj = new ${d.cls}(${ctorArgs}); out.push_back("null"); }
${branches}
      else throw runtime_error("Unknown operation " + op);
    }
    string r = "["; for (size_t i = 0; i < out.size(); i++) { if (i) r += ","; r += out[i]; } return r + "]";
  }`
  } else {
    const decls = spec.params.map(([, t], i) => `auto a${i} = jdg::${CPP_IN[t]}(parse(lines[${i}]));`).join(' ')
    const args = spec.params.map((_, i) => `a${i}`).join(', ')
    call = `  const int WIDTH = ${spec.params.length};
  string call(const vector<string>& lines) {
    orig.clear();
    ${decls}
    Solution s;
    return ser(s.${spec.fn}(${args}));
  }`
  }
  const tail = `namespace jdg {
  struct J { int t = 0; long long i = 0; double d = 0; bool b = false; string s; vector<J> a; };
  size_t p; const string* src;
  void ws() { while (p < src->size() && isspace((unsigned char)(*src)[p])) p++; }
  J val() {
    ws(); J v; char c = (*src)[p];
    if (c == '[') { p++; v.t = 5; ws(); if ((*src)[p] == ']') { p++; return v; } while (true) { v.a.push_back(val()); ws(); char d = (*src)[p++]; if (d == ']') return v; } }
    if (c == '"') { p++; v.t = 4; while (true) { char d = (*src)[p++]; if (d == '"') return v; if (d == '\\\\') { char e = (*src)[p++]; if (e == 'n') v.s += '\\n'; else if (e == 't') v.s += '\\t'; else if (e == 'u') { v.s += (char) stoi(src->substr(p, 4), nullptr, 16); p += 4; } else v.s += e; } else v.s += d; } }
    if (src->compare(p, 4, "true") == 0) { p += 4; v.t = 3; v.b = true; return v; }
    if (src->compare(p, 5, "false") == 0) { p += 5; v.t = 3; return v; }
    if (src->compare(p, 4, "null") == 0) { p += 4; return v; }
    size_t s = p; while (p < src->size() && strchr("+-0123456789.eE", (*src)[p])) p++;
    string n = src->substr(s, p - s);
    if (n.find_first_of(".eE") != string::npos) { v.t = 2; v.d = stod(n); } else { v.t = 1; v.i = stoll(n); v.d = (double) v.i; }
    return v;
  }
  J parse(const string& s) { src = &s; p = 0; return val(); }
  unordered_set<Node*> orig;
  int jInt(const J& v) { return (int) v.i; }
  uint32_t jU32(const J& v) { return (uint32_t) v.i; }
  long long jLong(const J& v) { return v.i; }
  double jDouble(const J& v) { return v.t == 2 ? v.d : (double) v.i; }
  bool jBool(const J& v) { return v.b; }
  string jStr(const J& v) { return v.s; }
  vector<int> jIntVec(const J& v) { vector<int> r; for (auto& x : v.a) r.push_back((int) x.i); return r; }
  vector<vector<int>> jIntMat(const J& v) { vector<vector<int>> r; for (auto& x : v.a) r.push_back(jIntVec(x)); return r; }
  vector<string> jStrVec(const J& v) { vector<string> r; for (auto& x : v.a) r.push_back(x.s); return r; }
  vector<vector<string>> jStrMat(const J& v) { vector<vector<string>> r; for (auto& x : v.a) r.push_back(jStrVec(x)); return r; }
  vector<vector<char>> jCharMat(const J& v) { vector<vector<char>> r; for (auto& x : v.a) { vector<char> row; for (auto& y : x.a) row.push_back(y.s.empty() ? ' ' : y.s[0]); r.push_back(row); } return r; }
  ListNode* jList(const J& v) { ListNode d(0); ListNode* c = &d; for (auto& x : v.a) { c->next = new ListNode((int) x.i); c = c->next; } return d.next; }
  ListNode* jCycle(const J& v) { const J& vals = v.a[0]; long long pos = v.a[1].i; vector<ListNode*> n; for (auto& x : vals.a) n.push_back(new ListNode((int) x.i)); for (size_t i = 0; i + 1 < n.size(); i++) n[i]->next = n[i + 1]; if (pos >= 0 && !n.empty()) n.back()->next = n[pos]; return n.empty() ? nullptr : n[0]; }
  TreeNode* jTree(const J& v) { if (v.a.empty() || v.a[0].t == 0) return nullptr; TreeNode* root = new TreeNode((int) v.a[0].i); deque<TreeNode*> q{root}; size_t i = 1; while (!q.empty() && i < v.a.size()) { TreeNode* n = q.front(); q.pop_front(); if (i < v.a.size() && v.a[i].t != 0) { n->left = new TreeNode((int) v.a[i].i); q.push_back(n->left); } i++; if (i < v.a.size() && v.a[i].t != 0) { n->right = new TreeNode((int) v.a[i].i); q.push_back(n->right); } i++; } return root; }
  Node* jGraph(const J& v) { if (v.a.empty()) return nullptr; vector<Node*> n; for (size_t i = 0; i < v.a.size(); i++) { n.push_back(new Node((int) i + 1)); orig.insert(n.back()); } for (size_t i = 0; i < v.a.size(); i++) for (auto& j : v.a[i].a) n[i]->neighbors.push_back(n[j.i - 1]); return n[0]; }
  string quote(const string& s) { string r = "\\""; for (char c : s) { if (c == '"' || c == '\\\\') { r += '\\\\'; r += c; } else if (c == '\\n') r += "\\\\n"; else if ((unsigned char) c < 32) { char buf[8]; snprintf(buf, sizeof buf, "\\\\u%04x", (unsigned char) c); r += buf; } else r += c; } return r + "\\""; }
  string ser(bool v) { return v ? "true" : "false"; }
  string ser(int v) { return to_string(v); }
  string ser(long v) { return to_string(v); }
  string ser(long long v) { return to_string(v); }
  string ser(unsigned v) { return to_string(v); }
  string ser(unsigned long v) { return to_string(v); }
  string ser(unsigned long long v) { return to_string(v); }
  string ser(double v) { if (std::isnan(v) || std::isinf(v)) return "null"; ostringstream o; o << setprecision(17) << v; return o.str(); }
  string ser(float v) { return ser((double) v); }
  string ser(char v) { return quote(string(1, v)); }
  string ser(const string& v) { return quote(v); }
  string ser(const char* v) { return quote(string(v)); }
  string ser(ListNode* h) { string r = "["; int k = 0; for (; h; h = h->next) { if (++k > 1000000) throw runtime_error("The returned list never ends (it has a cycle)"); if (k > 1) r += ","; r += to_string(h->val); } return r + "]"; }
  string ser(TreeNode* t) { if (!t) return "[]"; vector<string> out; deque<TreeNode*> q{t}; while (!q.empty()) { TreeNode* x = q.front(); q.pop_front(); if (!x) { out.push_back("null"); continue; } out.push_back(to_string(x->val)); q.push_back(x->left); q.push_back(x->right); } while (!out.empty() && out.back() == "null") out.pop_back(); string r = "["; for (size_t i = 0; i < out.size(); i++) { if (i) r += ","; r += out[i]; } return r + "]"; }
  string ser(Node* n) { if (!n) return "[]"; map<int, Node*> seen{{n->val, n}}; vector<Node*> st{n}; while (!st.empty()) { Node* x = st.back(); st.pop_back(); for (Node* y : x->neighbors) if (!seen.count(y->val)) { seen[y->val] = y; st.push_back(y); } } for (auto& kv : seen) if (orig.count(kv.second)) throw runtime_error("cloneGraph returned nodes of the original graph; it must return a deep copy"); int mx = seen.rbegin()->first; string r = "["; for (int v = 1; v <= mx; v++) { if (v > 1) r += ","; r += "["; auto it = seen.find(v); if (it != seen.end()) for (size_t i = 0; i < it->second->neighbors.size(); i++) { if (i) r += ","; r += to_string(it->second->neighbors[i]->val); } r += "]"; } return r + "]"; }
  string ser(const vector<bool>& v) { string r = "["; for (size_t i = 0; i < v.size(); i++) { if (i) r += ","; r += v[i] ? "true" : "false"; } return r + "]"; }
  template <typename T> string ser(const vector<T>& v) { string r = "["; for (size_t i = 0; i < v.size(); i++) { if (i) r += ","; r += ser(v[i]); } return r + "]"; }
${call}
}
int main() {
  string all, line; vector<string> lines; while (getline(cin, line)) lines.push_back(line);
  int count = stoi(lines[0]); size_t pos = 1;
  for (int i = 0; i < count; i++) {
    vector<string> chunk(lines.begin() + pos, lines.begin() + pos + jdg::WIDTH); pos += jdg::WIDTH;
    cout << "\\n${MARK} B " << i << endl;
    auto t0 = chrono::steady_clock::now();
    try {
      string r = jdg::call(chunk);
      double ms = chrono::duration<double, milli>(chrono::steady_clock::now() - t0).count();
      cout << "\\n${MARK} R " << i << " " << fixed << setprecision(2) << ms << " " << r << endl;
    } catch (const exception& e) {
      double ms = chrono::duration<double, milli>(chrono::steady_clock::now() - t0).count();
      cout << "\\n${MARK} E " << i << " " << fixed << setprecision(2) << ms << " " << jdg::quote(string("Exception: ") + e.what()) << endl;
    } catch (...) {
      double ms = chrono::duration<double, milli>(chrono::steady_clock::now() - t0).count();
      cout << "\\n${MARK} E " << i << " " << fixed << setprecision(2) << ms << " " << jdg::quote("An exception was thrown") << endl;
    }
  }
  return 0;
}`
  return assemble(head, user, tail)
}

// ------------------------------------------------------------------ Go

const GO_IN: Record<string, string> = { int: 'jdgInt', uint32: 'jdgU32', long: 'jdgLong', double: 'jdgFloat', bool: 'jdgBool', string: 'jdgStr', 'int[]': 'jdgIntVec', 'int[][]': 'jdgIntMat', 'string[]': 'jdgStrVec', 'string[][]': 'jdgStrMat', 'char[][]': 'jdgCharMat', ListNode: 'jdgList', CycleList: 'jdgCycle', TreeNode: 'jdgTree', Graph: 'jdgGraph' }
const GO_OUT: Partial<Record<JudgeType, string>> = { ListNode: 'jdgOutList', TreeNode: 'jdgOutTree', Graph: 'jdgOutGraph' }
const GO_BASE_IMPORTS = ['"bufio"', '"encoding/json"', '"fmt"', '"os"', '"reflect"', '"strconv"', '"strings"', '"time"', '"sort"', '"math"', '"container/heap"', '"container/list"', '"unicode"', '"bytes"', '"math/bits"']

function goProgram(spec: ProblemSpec, userCode: string): BuiltProgram {
  const { imports, body } = hoistGoImports(userCode)
  const all = [...GO_BASE_IMPORTS]
  for (const imp of imports) if (!all.some((a) => a.endsWith(imp.replace(/^\w+\s+/, '')) && !/^\w+\s+/.test(imp))) all.push(imp)
  const head = `package main

import (
${all.map((i) => `\t${i}`).join('\n')}
)

var _ = sort.Ints
var _ = math.MaxInt32
var _ = heap.Init
var _ = list.New
var _ = unicode.IsLetter
var _ = bytes.Equal
var _ = strings.Split
var _ = strconv.Itoa
var _ = bits.OnesCount32

type ListNode struct {
\tVal  int
\tNext *ListNode
}

type TreeNode struct {
\tVal   int
\tLeft  *TreeNode
\tRight *TreeNode
}

type Node struct {
\tVal       int
\tNeighbors []*Node
}
`
  let call: string
  if (isDesign(spec)) {
    const d = spec.design
    const branches = Object.entries(d.methods)
      .map(([name, [params, ret]]) => {
        const args = params.map((t, i) => `${GO_IN[t]}(a[${i}])`).join(', ')
        return ret === 'void' ? `\t\tcase ${JSON.stringify(name)}:\n\t\t\tobj.${goName(name)}(${args})\n\t\t\tout = append(out, nil)` : `\t\tcase ${JSON.stringify(name)}:\n\t\t\tout = append(out, ${GO_OUT[ret] ?? ''}(obj.${goName(name)}(${args})))`
      })
      .join('\n')
    const ctorArgs = d.ctor.map((t, i) => `${GO_IN[t]}(a[${i}])`).join(', ')
    call = `const jdgWidth = 2

func jdgCall(lines []string) interface{} {
\tvar ops []string
\tvar args [][]interface{}
\tjson.Unmarshal([]byte(lines[0]), &ops)
\tjson.Unmarshal([]byte(lines[1]), &args)
\tout := []interface{}{}
\tvar obj ${d.cls}
\tvar _ = obj
\tfor k, op := range ops {
\t\ta := args[k]
\t\tvar _ = a
\t\tswitch op {
\t\tcase ${JSON.stringify(d.cls)}:
\t\t\tobj = Constructor(${ctorArgs})
\t\t\tout = append(out, nil)
${branches}
\t\tdefault:
\t\t\tpanic("Unknown operation " + op)
\t\t}
\t}
\treturn out
}`
  } else {
    const conv = spec.params.map(([, t], i) => `${GO_IN[t]}(jdgParse(lines[${i}]))`).join(', ')
    call = `const jdgWidth = ${spec.params.length}

func jdgCall(lines []string) interface{} {
\tjdgOrig = map[*Node]bool{}
\treturn ${GO_OUT[spec.returns] ?? ''}(${spec.fn}(${conv}))
}`
  }
  const tail = `var jdgOrig = map[*Node]bool{}

func jdgParse(s string) interface{} {
\tvar v interface{}
\tjson.Unmarshal([]byte(s), &v)
\treturn v
}
func jdgArr(v interface{}) []interface{} { a, _ := v.([]interface{}); return a }
func jdgInt(v interface{}) int { f, _ := v.(float64); return int(f) }
func jdgU32(v interface{}) uint32 { f, _ := v.(float64); return uint32(f) }
func jdgLong(v interface{}) int64 { f, _ := v.(float64); return int64(f) }
func jdgFloat(v interface{}) float64 { f, _ := v.(float64); return f }
func jdgBool(v interface{}) bool { b, _ := v.(bool); return b }
func jdgStr(v interface{}) string { s, _ := v.(string); return s }
func jdgIntVec(v interface{}) []int { a := jdgArr(v); r := make([]int, len(a)); for i, x := range a { r[i] = jdgInt(x) }; return r }
func jdgIntMat(v interface{}) [][]int { a := jdgArr(v); r := make([][]int, len(a)); for i, x := range a { r[i] = jdgIntVec(x) }; return r }
func jdgStrVec(v interface{}) []string { a := jdgArr(v); r := make([]string, len(a)); for i, x := range a { r[i] = jdgStr(x) }; return r }
func jdgStrMat(v interface{}) [][]string { a := jdgArr(v); r := make([][]string, len(a)); for i, x := range a { r[i] = jdgStrVec(x) }; return r }
func jdgCharMat(v interface{}) [][]byte { a := jdgArr(v); r := make([][]byte, len(a)); for i, x := range a { row := jdgArr(x); r[i] = make([]byte, len(row)); for j, y := range row { s := jdgStr(y); if len(s) > 0 { r[i][j] = s[0] } } }; return r }
func jdgList(v interface{}) *ListNode { d := &ListNode{}; c := d; for _, x := range jdgArr(v) { c.Next = &ListNode{Val: jdgInt(x)}; c = c.Next }; return d.Next }
func jdgCycle(v interface{}) *ListNode { p := jdgArr(v); vals := jdgArr(p[0]); pos := jdgInt(p[1]); n := make([]*ListNode, len(vals)); for i, x := range vals { n[i] = &ListNode{Val: jdgInt(x)} }; for i := 0; i+1 < len(n); i++ { n[i].Next = n[i+1] }; if pos >= 0 && len(n) > 0 { n[len(n)-1].Next = n[pos] }; if len(n) == 0 { return nil }; return n[0] }
func jdgTree(v interface{}) *TreeNode {
\ta := jdgArr(v)
\tif len(a) == 0 || a[0] == nil { return nil }
\troot := &TreeNode{Val: jdgInt(a[0])}
\tq := []*TreeNode{root}
\ti := 1
\tfor len(q) > 0 && i < len(a) {
\t\tn := q[0]; q = q[1:]
\t\tif i < len(a) && a[i] != nil { n.Left = &TreeNode{Val: jdgInt(a[i])}; q = append(q, n.Left) }
\t\ti++
\t\tif i < len(a) && a[i] != nil { n.Right = &TreeNode{Val: jdgInt(a[i])}; q = append(q, n.Right) }
\t\ti++
\t}
\treturn root
}
func jdgGraph(v interface{}) *Node { adj := jdgArr(v); if len(adj) == 0 { return nil }; n := make([]*Node, len(adj)); for i := range adj { n[i] = &Node{Val: i + 1}; jdgOrig[n[i]] = true }; for i, ns := range adj { for _, j := range jdgArr(ns) { n[i].Neighbors = append(n[i].Neighbors, n[jdgInt(j)-1]) } }; return n[0] }
func jdgOutList(h *ListNode) interface{} { out := []int{}; for h != nil { out = append(out, h.Val); h = h.Next; if len(out) > 1000000 { panic("The returned list never ends (it has a cycle)") } }; return out }
func jdgOutTree(r *TreeNode) interface{} {
\tif r == nil { return []interface{}{} }
\tout := []interface{}{}
\tq := []*TreeNode{r}
\tfor len(q) > 0 {
\t\tn := q[0]; q = q[1:]
\t\tif n == nil { out = append(out, nil); continue }
\t\tout = append(out, n.Val)
\t\tq = append(q, n.Left, n.Right)
\t}
\tfor len(out) > 0 && out[len(out)-1] == nil { out = out[:len(out)-1] }
\treturn out
}
func jdgOutGraph(n *Node) interface{} {
\tif n == nil { return []interface{}{} }
\tseen := map[int]*Node{n.Val: n}
\tst := []*Node{n}
\tfor len(st) > 0 { x := st[len(st)-1]; st = st[:len(st)-1]; for _, y := range x.Neighbors { if _, ok := seen[y.Val]; !ok { seen[y.Val] = y; st = append(st, y) } } }
\tmx := 0
\tfor v, x := range seen { if jdgOrig[x] { panic("cloneGraph returned nodes of the original graph; it must return a deep copy") }; if v > mx { mx = v } }
\tout := make([][]int, mx)
\tfor v := 1; v <= mx; v++ { out[v-1] = []int{}; if x, ok := seen[v]; ok { for _, y := range x.Neighbors { out[v-1] = append(out[v-1], y.Val) } } }
\treturn out
}
func jdgNoNil(v interface{}) interface{} {
\trv := reflect.ValueOf(v)
\tif !rv.IsValid() { return v }
\tif rv.Kind() == reflect.Slice {
\t\tout := make([]interface{}, rv.Len())
\t\tfor i := 0; i < rv.Len(); i++ { out[i] = jdgNoNil(rv.Index(i).Interface()) }
\t\treturn out
\t}
\treturn v
}
func jdgRun(i int, lines []string) {
\tt0 := time.Now()
\tdefer func() {
\t\tif r := recover(); r != nil {
\t\t\tmsg, _ := json.Marshal(fmt.Sprint("panic: ", r))
\t\t\tfmt.Printf("\\n${MARK} E %d %.2f %s\\n", i, float64(time.Since(t0).Microseconds())/1000, msg)
\t\t}
\t}()
\tres := jdgCall(lines)
\tms := float64(time.Since(t0).Microseconds()) / 1000
\tenc, err := json.Marshal(jdgNoNil(res))
\tif err != nil { panic(err) }
\tfmt.Printf("\\n${MARK} R %d %.2f %s\\n", i, ms, enc)
}
func main() {
\tsc := bufio.NewScanner(os.Stdin)
\tsc.Buffer(make([]byte, 1<<20), 1<<26)
\tlines := []string{}
\tfor sc.Scan() { lines = append(lines, sc.Text()) }
\tcount, _ := strconv.Atoi(strings.TrimSpace(lines[0]))
\tpos := 1
\tfor i := 0; i < count; i++ {
\t\tchunk := lines[pos : pos+jdgWidth]
\t\tpos += jdgWidth
\t\tfmt.Printf("\\n${MARK} B %d\\n", i)
\t\tjdgRun(i, chunk)
\t}
}`
  return assemble(head, body, `${call}\n\n${tail}`)
}

// ------------------------------------------------------------------ entry

export function buildProgram(language: JudgeLanguage, spec: ProblemSpec, userCode: string): BuiltProgram {
  switch (language) {
    case 'python':
      return pythonProgram(spec, userCode)
    case 'javascript':
      return jsProgram(spec, userCode, false)
    case 'typescript':
      return jsProgram(spec, userCode, true)
    case 'java':
      return javaProgram(spec, userCode)
    case 'cpp':
      return cppProgram(spec, userCode)
    case 'go':
      return goProgram(spec, userCode)
  }
}
