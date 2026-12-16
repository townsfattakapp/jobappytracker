#!/usr/bin/env python3
"""
Builds the test cases for every coding problem in src/data/javaDsaSeed.ts.

For each problem this file holds its signature (the spec the judge harness
needs), an independent reference solution, and a generator for hidden tests.
The visible tests are the problem's own examples; every example's expected
output is checked against the reference solution, so a wrong reference cannot
slip through. Hidden tests cover edge cases and seeded random inputs whose
expected output comes from the reference solution.

Writes:
  src/data/judge/specs.json  signatures only (small; the browser uses it)
  src/data/judge/tests.json  every test case (server only)

Run: python3 scripts/judge/generate_tests.py
"""
from __future__ import annotations

import heapq
import json
import random
import re
import sys
from collections import Counter, defaultdict, deque
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SEED = ROOT / "src/data/javaDsaSeed.ts"
OUT = ROOT / "src/data/judge"
INT_MIN, INT_MAX = -(2**31), 2**31 - 1

sys.setrecursionlimit(100000)

# ---------------------------------------------------------------- helpers


def tree_from_list(vals):
    """LeetCode level-order list -> nested (val, left, right) tuples as dicts."""
    if not vals or vals[0] is None:
        return None
    root = {"v": vals[0], "l": None, "r": None}
    q = deque([root])
    i = 1
    while q and i < len(vals):
        node = q.popleft()
        if i < len(vals) and vals[i] is not None:
            node["l"] = {"v": vals[i], "l": None, "r": None}
            q.append(node["l"])
        i += 1
        if i < len(vals) and vals[i] is not None:
            node["r"] = {"v": vals[i], "l": None, "r": None}
            q.append(node["r"])
        i += 1
    return root


def tree_to_list(root):
    if root is None:
        return []
    out, q = [], deque([root])
    while q:
        n = q.popleft()
        if n is None:
            out.append(None)
            continue
        out.append(n["v"])
        q.append(n["l"])
        q.append(n["r"])
    while out and out[-1] is None:
        out.pop()
    return out


def random_tree(rng, n, lo=-100, hi=100, distinct=False):
    if n == 0:
        return None
    values = rng.sample(range(lo, hi), n) if distinct else [rng.randint(lo, hi) for _ in range(n)]
    root = {"v": values[0], "l": None, "r": None}
    nodes = [root]
    for v in values[1:]:
        while True:
            parent = rng.choice(nodes)
            side = rng.choice("lr")
            if parent[side] is None:
                parent[side] = {"v": v, "l": None, "r": None}
                nodes.append(parent[side])
                break
    return root


def skewed_tree(n, start=1):
    root = None
    for v in range(start + n - 1, start - 1, -1):
        root = {"v": v, "l": None, "r": root}
    return root


def bst_insert(root, v):
    if root is None:
        return {"v": v, "l": None, "r": None}
    node = root
    while True:
        side = "l" if v < node["v"] else "r"
        if node[side] is None:
            node[side] = {"v": v, "l": None, "r": None}
            return root
        node = node[side]


# ---------------------------------------------------------------- reference solutions


def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    raise ValueError("no pair")


def is_anagram(s, t):
    return Counter(s) == Counter(t)


def group_anagrams(strs):
    groups = defaultdict(list)
    for w in strs:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())


def top_k(nums, k):
    return [x for x, _ in Counter(nums).most_common(k)]


def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    p = 1
    for i in range(n):
        out[i] = p
        p *= nums[i]
    p = 1
    for i in range(n - 1, -1, -1):
        out[i] *= p
        p *= nums[i]
    return out


def longest_consecutive(nums):
    s = set(nums)
    best = 0
    for x in s:
        if x - 1 not in s:
            y = x
            while y + 1 in s:
                y += 1
            best = max(best, y - x + 1)
    return best


def is_palindrome(s):
    t = [c.lower() for c in s if c.isalnum() and c.isascii()]
    return t == t[::-1]


def two_sum_ii(numbers, target):
    i, j = 0, len(numbers) - 1
    while i < j:
        s = numbers[i] + numbers[j]
        if s == target:
            return [i + 1, j + 1]
        if s < target:
            i += 1
        else:
            j -= 1
    raise ValueError("no pair")


def three_sum(nums):
    nums = sorted(nums)
    out = []
    for i in range(len(nums)):
        if i and nums[i] == nums[i - 1]:
            continue
        lo, hi = i + 1, len(nums) - 1
        while lo < hi:
            s = nums[i] + nums[lo] + nums[hi]
            if s == 0:
                out.append([nums[i], nums[lo], nums[hi]])
                lo += 1
                while lo < hi and nums[lo] == nums[lo - 1]:
                    lo += 1
            elif s < 0:
                lo += 1
            else:
                hi -= 1
    return out


def max_area(h):
    i, j, best = 0, len(h) - 1, 0
    while i < j:
        best = max(best, min(h[i], h[j]) * (j - i))
        if h[i] < h[j]:
            i += 1
        else:
            j -= 1
    return best


def trap(h):
    if not h:
        return 0
    lm = [0] * len(h)
    rm = [0] * len(h)
    m = 0
    for i, x in enumerate(h):
        m = max(m, x)
        lm[i] = m
    m = 0
    for i in range(len(h) - 1, -1, -1):
        m = max(m, h[i])
        rm[i] = m
    return sum(min(lm[i], rm[i]) - h[i] for i in range(len(h)))


def max_profit(prices):
    lo, best = float("inf"), 0
    for p in prices:
        lo = min(lo, p)
        best = max(best, p - lo)
    return best


def length_longest_substring(s):
    last, start, best = {}, 0, 0
    for i, c in enumerate(s):
        if c in last and last[c] >= start:
            start = last[c] + 1
        last[c] = i
        best = max(best, i - start + 1)
    return best


def character_replacement(s, k):
    count, best_freq, start, best = Counter(), 0, 0, 0
    for i, c in enumerate(s):
        count[c] += 1
        best_freq = max(best_freq, count[c])
        while i - start + 1 - best_freq > k:
            count[s[start]] -= 1
            start += 1
        best = max(best, i - start + 1)
    return best


def min_window_all(s, t):
    """Every minimum window (used to make sure a random test has a unique answer)."""
    need = Counter(t)
    best_len = None
    wins = []
    for i in range(len(s)):
        have = Counter()
        for j in range(i, len(s)):
            have[s[j]] += 1
            if all(have[c] >= n for c, n in need.items()):
                L = j - i + 1
                if best_len is None or L < best_len:
                    best_len, wins = L, [s[i : j + 1]]
                elif L == best_len:
                    wins.append(s[i : j + 1])
                break
    return wins


def min_window(s, t):
    need = Counter(t)
    missing = len(t)
    start = best_s = 0
    best_e = None
    for end, c in enumerate(s, 1):
        if need[c] > 0:
            missing -= 1
        need[c] -= 1
        if missing == 0:
            while need[s[start]] < 0:
                need[s[start]] += 1
                start += 1
            if best_e is None or end - start < best_e - best_s:
                best_s, best_e = start, end
            need[s[start]] += 1
            missing += 1
            start += 1
    return "" if best_e is None else s[best_s:best_e]


def has_cycle(arg):
    _vals, pos = arg
    return pos >= 0


def find_duplicate(nums):
    return Counter(nums).most_common(1)[0][0]


def binary_search(nums, target):
    return nums.index(target) if target in nums else -1


def search_rotated(nums, target):
    return nums.index(target) if target in nums else -1


def find_min(nums):
    return min(nums)


def is_valid_parens(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    st = []
    for c in s:
        if c in pairs:
            if not st or st.pop() != pairs[c]:
                return False
        else:
            st.append(c)
    return not st


def daily_temperatures(t):
    out = [0] * len(t)
    st = []
    for i, x in enumerate(t):
        while st and t[st[-1]] < x:
            j = st.pop()
            out[j] = i - j
        st.append(i)
    return out


def reverse_list(head):
    return head[::-1]


def merge_two_lists(a, b):
    return sorted(a + b)


def invert_tree(vals):
    def inv(n):
        if n is None:
            return None
        n["l"], n["r"] = inv(n["r"]), inv(n["l"])
        return n

    return tree_to_list(inv(tree_from_list(vals)))


def max_depth(vals):
    def d(n):
        return 0 if n is None else 1 + max(d(n["l"]), d(n["r"]))

    return d(tree_from_list(vals))


def diameter(vals):
    best = 0

    def h(n):
        nonlocal best
        if n is None:
            return 0
        a, b = h(n["l"]), h(n["r"])
        best = max(best, a + b)
        return 1 + max(a, b)

    h(tree_from_list(vals))
    return best


def is_valid_bst(vals):
    def ok(n, lo, hi):
        if n is None:
            return True
        if not (lo < n["v"] < hi):
            return False
        return ok(n["l"], lo, n["v"]) and ok(n["r"], n["v"], hi)

    return ok(tree_from_list(vals), float("-inf"), float("inf"))


def num_islands(grid):
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0]) if g else 0
    count = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == "1":
                count += 1
                stack = [(r, c)]
                g[r][c] = "0"
                while stack:
                    y, x = stack.pop()
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        ny, nx = y + dy, x + dx
                        if 0 <= ny < R and 0 <= nx < C and g[ny][nx] == "1":
                            g[ny][nx] = "0"
                            stack.append((ny, nx))
    return count


def clone_graph(adj):
    return [list(x) for x in adj]


def can_finish(n, prereq):
    indeg = [0] * n
    out = defaultdict(list)
    for a, b in prereq:
        out[b].append(a)
        indeg[a] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    seen = 0
    while q:
        x = q.popleft()
        seen += 1
        for y in out[x]:
            indeg[y] -= 1
            if indeg[y] == 0:
                q.append(y)
    return seen == n


def climb_stairs(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a


def coin_change(coins, amount):
    INF = float("inf")
    dp = [0] + [INF] * amount
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x and dp[x - c] + 1 < dp[x]:
                dp[x] = dp[x - c] + 1
    return -1 if dp[amount] == INF else dp[amount]


def unique_paths(m, n):
    from math import comb

    return comb(m + n - 2, m - 1)


def lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) - 1, -1, -1):
        for j in range(len(b) - 1, -1, -1):
            dp[i][j] = 1 + dp[i + 1][j + 1] if a[i] == b[j] else max(dp[i + 1][j], dp[i][j + 1])
    return dp[0][0]


def max_subarray(nums):
    best = cur = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best


def merge_intervals(iv):
    iv = sorted(iv)
    out = []
    for a, b in iv:
        if out and a <= out[-1][1]:
            out[-1][1] = max(out[-1][1], b)
        else:
            out.append([a, b])
    return out


def single_number(nums):
    x = 0
    for v in nums:
        x ^= v
    return x


def largest_rectangle(h):
    st, best = [], 0
    for i, x in enumerate(h + [0]):
        start = i
        while st and st[-1][1] > x:
            j, y = st.pop()
            best = max(best, y * (i - j))
            start = j
        st.append((start, x))
    return best


def remove_nth(head, n):
    out = list(head)
    del out[len(out) - n]
    return out


def level_order(vals):
    root = tree_from_list(vals)
    if root is None:
        return []
    out, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            n = q.popleft()
            level.append(n["v"])
            if n["l"]:
                q.append(n["l"])
            if n["r"]:
                q.append(n["r"])
        out.append(level)
    return out


def subsets(nums):
    out = [[]]
    for x in nums:
        out += [s + [x] for s in out]
    return out


def rob(nums):
    a = b = 0
    for x in nums:
        a, b = b, max(b, a + x)
    return b


def kth_largest(nums, k):
    return sorted(nums, reverse=True)[k - 1]


def combination_sum(cands, target):
    cands = sorted(cands)
    out = []

    def go(i, rem, path):
        if rem == 0:
            out.append(list(path))
            return
        for j in range(i, len(cands)):
            if cands[j] > rem:
                break
            path.append(cands[j])
            go(j, rem - cands[j], path)
            path.pop()

    go(0, target, [])
    return out


def word_exist(board, word):
    R, C = len(board), len(board[0])

    def dfs(r, c, i):
        if i == len(word):
            return True
        if not (0 <= r < R and 0 <= c < C) or board[r][c] != word[i]:
            return False
        tmp, board[r][c] = board[r][c], "#"
        ok = any(dfs(r + dr, c + dc, i + 1) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        board[r][c] = tmp
        return ok

    return any(dfs(r, c, 0) for r in range(R) for c in range(C))


def oranges_rotting(grid):
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    q = deque((r, c) for r in range(R) for c in range(C) if g[r][c] == 2)
    fresh = sum(row.count(1) for row in g)
    minutes = 0
    while q and fresh:
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                    g[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
        minutes += 1
    return -1 if fresh else minutes


def can_jump(nums):
    reach = 0
    for i, x in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + x)
    return True


def hamming_weight(n):
    return bin(n).count("1")


def redundant_connection(edges):
    parent = list(range(len(edges) + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return [a, b]
        parent[ra] = rb
    raise ValueError("no redundant edge")


# design problems: simulate the operations


def sim_min_stack(ops, args):
    st, out = [], []
    for op, a in zip(ops, args):
        if op == "MinStack":
            st = []
            out.append(None)
        elif op == "push":
            st.append(a[0])
            out.append(None)
        elif op == "pop":
            st.pop()
            out.append(None)
        elif op == "top":
            out.append(st[-1])
        elif op == "getMin":
            out.append(min(st))
    return out


def sim_lru(ops, args):
    from collections import OrderedDict

    out, cache, cap = [], OrderedDict(), 0
    for op, a in zip(ops, args):
        if op == "LRUCache":
            cap = a[0]
            cache = OrderedDict()
            out.append(None)
        elif op == "get":
            if a[0] in cache:
                cache.move_to_end(a[0])
                out.append(cache[a[0]])
            else:
                out.append(-1)
        elif op == "put":
            cache[a[0]] = a[1]
            cache.move_to_end(a[0])
            if len(cache) > cap:
                cache.popitem(last=False)
            out.append(None)
    return out


def sim_trie(ops, args):
    words, out = set(), []
    for op, a in zip(ops, args):
        if op == "Trie":
            words = set()
            out.append(None)
        elif op == "insert":
            words.add(a[0])
            out.append(None)
        elif op == "search":
            out.append(a[0] in words)
        elif op == "startsWith":
            out.append(any(w.startswith(a[0]) for w in words))
    return out


def sim_median(ops, args):
    data, out = [], []
    for op, a in zip(ops, args):
        if op == "MedianFinder":
            data = []
            out.append(None)
        elif op == "addNum":
            data.append(a[0])
            out.append(None)
        elif op == "findMedian":
            s = sorted(data)
            n = len(s)
            out.append(float(s[n // 2]) if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2.0)
    return out


# ---------------------------------------------------------------- hidden test generators
# Each returns a list of argument lists (function problems) or (ops, args) pairs (design).


def rand_ints(rng, n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def gen_two_sum(rng):
    cases = [[[1, 5, 9, -3, 7], 16], [[-1, -2, -3, -4, -5], -8], [[0, 4, 3, 0], 0], [[1000000000, -1000000000, 3], 0]]
    for n in (10, 200, 4000):
        while True:
            nums = rng.sample(range(-10**6, 10**6), n)
            i, j = sorted(rng.sample(range(n), 2))
            target = nums[i] + nums[j]
            seen, pairs = Counter(), 0
            for x in nums:
                pairs += seen[target - x]
                seen[x] += 1
            if pairs == 1:
                cases.append([nums, target])
                break
    return cases


def gen_anagram(rng):
    cases = [["a", "a"], ["a", "b"], ["ab", "a"], ["aacc", "ccac"], ["listen", "silent"]]
    for n in (8, 500, 5000):
        s = "".join(rng.choice("abcdefghij") for _ in range(n))
        t = list(s)
        rng.shuffle(t)
        cases.append([s, "".join(t)])
        t[rng.randrange(n)] = "z"
        cases.append([s, "".join(t)])
    return cases


def gen_group_anagrams(rng):
    cases = [[["a"]], [["", ""]], [["abc", "bca", "cab", "xyz", "zyx", "a"]], [["ab", "ba", "abc"]]]
    for n in (20, 300):
        base = ["".join(rng.choice("abcd") for _ in range(rng.randint(1, 4))) for _ in range(n // 3)]
        words = []
        for _ in range(n):
            w = list(rng.choice(base))
            rng.shuffle(w)
            words.append("".join(w))
        cases.append([words])
    return cases


def gen_top_k(rng):
    cases = [[[4, 4, 4, 5, 5, 6], 1], [[-1, -1, 2], 1], [[3, 0, 1, 0], 1], [[5, 3, 1, 1, 1, 3, 73, 1], 2]]
    for distinct, k in ((10, 3), (200, 10), (1000, 25)):
        values = rng.sample(range(-10**4, 10**4), distinct)
        freqs = rng.sample(range(1, distinct * 2), distinct)
        nums = [v for v, f in zip(values, freqs) for _ in range(max(1, f // 40 + (1 if f > distinct else 0)))]
        c = Counter(nums).most_common()
        if k < len(c) and c[k - 1][1] == c[k][1]:
            # make the k-th frequency strictly larger than the next one
            nums += [c[k - 1][0]] * 1
            c = Counter(nums).most_common()
            if c[k - 1][1] == c[k][1]:
                continue
        rng.shuffle(nums)
        cases.append([nums, k])
    return cases


def gen_product(rng):
    cases = [[[2, 3]], [[0, 0]], [[1, 0]], [[-1, -1, -1, -1]], [[5, 0, 2, 0, 3]]]
    for n in (10, 1000, 5000):
        nums = [rng.choice([1, -1, 1, 1, -1]) for _ in range(n)]
        for idx in rng.sample(range(n), min(12, n // 2)):
            nums[idx] = rng.choice([2, -2, 3])
        if n == 1000:
            nums[rng.randrange(n)] = 0
        cases.append([nums])
    return cases


def gen_consecutive(rng):
    cases = [[[]], [[1]], [[1, 2, 0, 1]], [[9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6]], [[-3, -2, -1, 10, 11]]]
    for n in (50, 3000):
        cases.append([rand_ints(rng, n, -n, n)])
    cases.append([rng.sample(range(-10**9, -10**9 + 5000), 4000)])
    return cases


def gen_palindrome(rng):
    cases = [[" "], ["a."], ["0P"], ["ab_a"], [".,"], ["Was it a car or a cat I saw?"], ["No 'x' in Nixon"]]
    for n in (30, 2000):
        half = "".join(rng.choice("abcXYZ019 ,.:") for _ in range(n))
        cases.append([half + half[::-1]])
        cases.append([half + "q" + half])
    return cases


def gen_two_sum_ii(rng):
    cases = [[[-1, 0], -1], [[1, 2, 3, 4, 4, 9, 56, 90], 8], [[5, 25, 75], 100], [[-3, 3, 4, 90], 0]]
    for n in (20, 3000):
        while True:
            nums = sorted(rng.sample(range(-10**5, 10**5), n))
            i, j = sorted(rng.sample(range(n), 2))
            target = nums[i] + nums[j]
            s = set(nums)
            if sum(1 for x in nums if target - x in s and target - x > x) == 1:
                cases.append([nums, target])
                break
    return cases


def gen_three_sum(rng):
    cases = [[[0, 0, 0]], [[0, 0, 0, 0]], [[-2, 0, 1, 1, 2]], [[1, 2, -2, -1]], [[3, 0, -2, -1, 1, 2]]]
    for n in (30, 300, 1500):
        cases.append([rand_ints(rng, n, -60, 60)])
    return cases


def gen_container(rng):
    cases = [[[1, 2]], [[4, 3, 2, 1, 4]], [[1, 2, 1]], [[2, 3, 10, 5, 7, 8, 9]]]
    for n in (100, 5000):
        cases.append([rand_ints(rng, n, 0, 10**4)])
    return cases


def gen_trap(rng):
    cases = [[[0]], [[5, 4, 1, 2]], [[5, 2, 1, 2, 1, 5]], [[0, 0, 0]], [[1, 2, 3, 4]]]
    for n in (100, 5000):
        cases.append([rand_ints(rng, n, 0, 10**4)])
    return cases


def gen_profit(rng):
    cases = [[[1]], [[1, 2]], [[2, 1, 2, 1, 0, 1, 2]], [[3, 3, 3]]]
    for n in (100, 5000):
        cases.append([rand_ints(rng, n, 0, 10**4)])
    return cases


def gen_longest_sub(rng):
    cases = [[""], [" "], ["au"], ["dvdf"], ["abba"], ["pwwkew"], ["tmmzuxt"]]
    for n in (50, 5000):
        cases.append(["".join(rng.choice("abcdefghijklmnopqrstuvwxyz0123456789 !") for _ in range(n))])
    return cases


def gen_char_replace(rng):
    cases = [["A", 0], ["AAAA", 2], ["ABCDE", 1], ["ABBB", 2], ["BAAAB", 2]]
    for n, k in ((60, 3), (5000, 40)):
        cases.append(["".join(rng.choice("ABCD") for _ in range(n)), k])
    return cases


def gen_min_window(rng):
    cases = [["a", "a"], ["a", "aa"], ["ab", "b"], ["bba", "ab"], ["aaflslflsldkalskaaa", "aaa"], ["cabwefgewcwaefgcf", "cae"]]
    tries = 0
    while len(cases) < 12 and tries < 2000:
        tries += 1
        n = rng.choice([12, 30, 80])
        s = "".join(rng.choice("ABCDE") for _ in range(n))
        t = "".join(rng.choice("ABCDE") for _ in range(rng.randint(2, 4)))
        wins = min_window_all(s, t)
        if len(wins) == 1 or (not wins and rng.random() < 0.2):
            cases.append([s, t])
    return cases


def gen_cycle(rng):
    cases = [[[[1], -1]], [[[], -1]], [[[1], 0]], [[[1, 2, 3, 4], -1]], [[[1, 2, 3, 4], 3]]]
    for n in (50, 3000):
        vals = rand_ints(rng, n, -10**5, 10**5)
        cases.append([[vals, rng.randrange(n)]])
        cases.append([[vals, -1]])
    return cases


def gen_duplicate(rng):
    cases = [[[1, 1]], [[1, 1, 2]], [[2, 2, 2, 2, 2]], [[1, 4, 4, 2, 4]]]
    for n in (10, 5000):
        nums = list(range(1, n + 1))
        dup = rng.randint(1, n)
        nums.append(dup)
        for _ in range(rng.randint(0, 3)):
            nums[rng.choice([i for i, v in enumerate(nums) if v != dup])] = dup
        rng.shuffle(nums)
        cases.append([nums])
    return cases


def gen_binary_search(rng):
    cases = [[[5], 5], [[5], -5], [[2, 5], 0], [[2, 5], 5], [[-10, -5, 0, 3, 7, 9, 12], -10]]
    for n in (100, 5000):
        nums = sorted(rng.sample(range(-10**4 * 2, 10**4 * 2), n))
        cases.append([nums, rng.choice(nums)])
        cases.append([nums, nums[-1] + 1])
    return cases


def gen_rotated(rng):
    cases = [[[1], 0], [[1], 1], [[1, 3], 3], [[3, 1], 1], [[5, 1, 3], 5], [[4, 5, 6, 7, 8, 1, 2, 3], 8]]
    for n in (50, 4000):
        nums = sorted(rng.sample(range(-10**4, 10**4), n))
        k = rng.randrange(n)
        nums = nums[k:] + nums[:k]
        cases.append([nums, rng.choice(nums)])
        cases.append([nums, 10**4 + 7])
    return cases


def gen_find_min(rng):
    cases = [[[1]], [[2, 1]], [[1, 2]], [[11, 13, 15, 17]], [[5, 1, 2, 3, 4]]]
    for n in (50, 4000):
        nums = sorted(rng.sample(range(-5000, 5000), n))
        k = rng.randrange(n)
        cases.append([nums[k:] + nums[:k]])
    return cases


def gen_parens(rng):
    cases = [["("], [")"], ["([)]"], ["{[]}"], ["(("], ["]"], ["(){}}{"]]
    for n in (50, 5000):
        st, s = [], []
        for _ in range(n):
            if st and rng.random() < 0.5:
                s.append({"(": ")", "[": "]", "{": "}"}[st.pop()])
            else:
                c = rng.choice("([{")
                st.append(c)
                s.append(c)
        while st:
            s.append({"(": ")", "[": "]", "{": "}"}[st.pop()])
        cases.append(["".join(s)])
        bad = list(s)
        bad[rng.randrange(len(bad))] = rng.choice(")]}")
        cases.append(["".join(bad)])
    return cases


def gen_temps(rng):
    cases = [[[30, 60, 90]], [[90, 80, 70]], [[50]], [[55, 38, 53, 81, 61, 93, 97, 32, 43, 78]]]
    for n in (100, 5000):
        cases.append([rand_ints(rng, n, 30, 100)])
    return cases


def gen_reverse(rng):
    cases = [[[]], [[1]], [[1, 1, 2]]]
    for n in (50, 3000):
        cases.append([rand_ints(rng, n, -5000, 5000)])
    return cases


def gen_merge_lists(rng):
    cases = [[[], []], [[], [0]], [[5], [1, 2, 4]], [[-3, -1], [-2, 0, 0]]]
    for n in (20, 2000):
        cases.append([sorted(rand_ints(rng, n, -100, 100)), sorted(rand_ints(rng, n // 2, -100, 100))])
    return cases


def gen_tree_basic(rng):
    cases = [[[]], [[1]], [[1, 2]], [[1, None, 2, None, 3]], [tree_to_list(skewed_tree(500))]]
    for n in (15, 300, 2000):
        cases.append([tree_to_list(random_tree(rng, n))])
    return cases


def gen_bst(rng):
    cases = [[[1]], [[2, 2, 2]], [[5, 4, 6, None, None, 3, 7]], [[2147483647]], [[-2147483648, None, 2147483647]], [[1, 1]], [[0, -1]], [[3, 1, 5, 0, 2, 4, 6]], [[32, 26, 47, 19, None, None, 56, None, 27]]]
    for n in (30, 1000):
        root = None
        for v in rng.sample(range(-10**6, 10**6), n):
            root = bst_insert(root, v)
        valid = tree_to_list(root)
        cases.append([valid])
        broken = list(valid)
        idxs = [i for i, v in enumerate(broken) if v is not None]
        a, b = rng.sample(idxs, 2)
        broken[a], broken[b] = broken[b], broken[a]
        cases.append([broken])
    return cases


def gen_islands(rng):
    cases = [[[["1"]]], [[["0"]]], [[["1", "0", "1", "0", "1"]]], [[["1"], ["1"], ["0"], ["1"]]], [[["1", "1", "0", "0", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "1"]]]]
    for R, C, p in ((10, 10, 0.4), (60, 60, 0.45), (120, 100, 0.55)):
        cases.append([[["1" if rng.random() < p else "0" for _ in range(C)] for _ in range(R)]])
    return cases


def gen_clone(rng):
    cases = [[[]], [[[]]], [[[2], [1]]], [[[2, 3], [1, 3], [1, 2]]]]
    for n in (10, 100):
        edges = set()
        for v in range(2, n + 1):
            edges.add((rng.randint(1, v - 1), v))
        for _ in range(n):
            a, b = rng.sample(range(1, n + 1), 2)
            edges.add((min(a, b), max(a, b)))
        adj = [[] for _ in range(n)]
        for a, b in sorted(edges, key=lambda e: rng.random()):
            adj[a - 1].append(b)
            adj[b - 1].append(a)
        cases.append([adj])
    return cases


def gen_course(rng):
    cases = [[1, []], [3, [[1, 0], [2, 1]]], [3, [[0, 1], [1, 2], [2, 0]]], [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], [2, []], [5, [[1, 4], [2, 4], [3, 1], [3, 2]]]]
    for n in (50, 2000):
        order = list(range(n))
        rng.shuffle(order)
        pos = {c: i for i, c in enumerate(order)}
        edges = []
        for _ in range(n * 2):
            a, b = rng.sample(range(n), 2)
            if pos[a] > pos[b]:
                edges.append([a, b])
        cases.append([n, edges])
        cyc = list(edges)
        a, b = rng.sample(range(n), 2)
        path = sorted([a, b], key=lambda c: pos[c])
        cyc += [[path[1], path[0]], [path[0], path[1]]]
        cases.append([n, cyc])
    return cases


def gen_climb(rng):
    return [[1], [4], [5], [10], [30], [44], [45]]


def gen_coins(rng):
    cases = [[[1], 0], [[1], 1], [[1], 2], [[2, 5, 10, 1], 27], [[186, 419, 83, 408], 6249], [[3, 7, 405, 436], 8839], [[2], 1]]
    for _ in range(3):
        cases.append([rng.sample(range(1, 60), rng.randint(2, 6)), rng.randint(100, 10000)])
    return cases


def gen_paths(rng):
    return [[1, 1], [1, 10], [10, 1], [2, 2], [7, 3], [10, 10], [23, 12], [16, 16], [51, 9]]


def gen_lcs(rng):
    cases = [["abc", "abc"], ["abc", "def"], ["a", "a"], ["bl", "yby"], ["oxcpqrsvwf", "shmtulqrypy"]]
    for n in (50, 1000):
        cases.append(["".join(rng.choice("abcde") for _ in range(n)), "".join(rng.choice("abcde") for _ in range(n))])
    return cases


def gen_max_sub(rng):
    cases = [[[1]], [[-1]], [[5, 4, -1, 7, 8]], [[-2, -1]], [[-3, -2, -5, -1]]]
    for n in (100, 5000):
        cases.append([rand_ints(rng, n, -10**4, 10**4)])
    return cases


def gen_intervals(rng):
    cases = [[[[1, 4], [4, 5]]], [[[1, 4], [0, 4]]], [[[1, 4], [2, 3]]], [[[1, 4], [0, 0]]], [[[4, 7], [1, 4]]], [[[2, 3], [4, 5], [6, 7], [8, 9], [1, 10]]]]
    for n in (20, 3000):
        iv = []
        for _ in range(n):
            a = rng.randint(0, 10**4)
            iv.append([a, a + rng.randint(0, 30)])
        cases.append([iv])
    return cases


def gen_single(rng):
    cases = [[[1]], [[-1]], [[0, 1, 0]], [[-3, 7, 7, -3, 30000]]]
    for n in (51, 4001):
        vals = rng.sample(range(-3 * 10**4, 3 * 10**4), n // 2 + 1)
        nums = vals[:-1] * 2 + [vals[-1]]
        rng.shuffle(nums)
        cases.append([nums])
    return cases


def gen_histogram(rng):
    cases = [[[1]], [[0]], [[2, 2, 2]], [[6, 2, 5, 4, 5, 1, 6]], [[1, 2, 3, 4, 5]], [[5, 4, 3, 2, 1]]]
    for n in (100, 5000):
        cases.append([rand_ints(rng, n, 0, 10**4)])
    return cases


def gen_remove_nth(rng):
    cases = [[[1, 2, 3], 3], [[1, 2, 3], 1], [[5, 6], 2]]
    for n in (20, 3000):
        cases.append([rand_ints(rng, n, 0, 100), rng.randint(1, n)])
        cases.append([rand_ints(rng, n, 0, 100), n])
    return cases


def gen_subsets(rng):
    return [[[]], [[1, 2]], [[-1, 5, 3]], [[0, 1, 2, 3, 4]], [rng.sample(range(-10, 11), 10)]]


def gen_rob(rng):
    cases = [[[0]], [[5]], [[2, 1]], [[2, 1, 1, 2]], [[1, 3, 1, 3, 100]]]
    for n in (100, 5000):
        cases.append([rand_ints(rng, n, 0, 400)])
    return cases


def gen_kth(rng):
    cases = [[[1], 1], [[2, 1], 2], [[-1, -1], 2], [[7, 6, 5, 4, 3, 2, 1], 5], [[3, 3, 3, 3, 3, 3], 3]]
    for n in (100, 5000):
        nums = rand_ints(rng, n, -10**4, 10**4)
        cases.append([nums, rng.randint(1, n)])
    return cases


def gen_comb_sum(rng):
    cases = [[[2], 1], [[1], 1], [[1], 2], [[7, 3, 2], 18], [[8, 7, 4, 3], 11]]
    for _ in range(3):
        cases.append([rng.sample(range(2, 40), rng.randint(3, 7)), rng.randint(15, 32)])
    return cases


def gen_word(rng):
    cases = [[[["a"]], "a"], [[["a"]], "b"], [[["a", "a"]], "aaa"], [[["C", "A", "A"], ["A", "A", "A"], ["B", "C", "D"]], "AAB"], [[["A", "B", "C", "E"], ["S", "F", "E", "S"], ["A", "D", "E", "E"]], "ABCESEEEFS"]]
    for R, C in ((4, 5), (6, 6)):
        board = [[rng.choice("ABCD") for _ in range(C)] for _ in range(R)]
        r, c = rng.randrange(R), rng.randrange(C)
        path = [board[r][c]]
        seen = {(r, c)}
        for _ in range(7):
            opts = [(r + dr, c + dc) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= r + dr < R and 0 <= c + dc < C and (r + dr, c + dc) not in seen]
            if not opts:
                break
            r, c = rng.choice(opts)
            seen.add((r, c))
            path.append(board[r][c])
        cases.append([board, "".join(path)])
        cases.append([board, "".join(rng.choice("ABCD") for _ in range(9))])
    return cases


def gen_oranges(rng):
    cases = [[[[0]]], [[[1]]], [[[2]]], [[[2, 2], [1, 1], [0, 0], [2, 0]]], [[[1, 2]]], [[[2, 1, 1], [1, 1, 1], [0, 1, 2]]]]
    for R, C in ((8, 8), (10, 10)):
        cases.append([[[rng.choice([0, 1, 1, 1, 2]) for _ in range(C)] for _ in range(R)]])
    return cases


def gen_jump(rng):
    cases = [[[0]], [[1, 0]], [[0, 1]], [[2, 0, 0]], [[1, 1, 0, 1]], [[2, 5, 0, 0]]]
    for n in (100, 5000):
        cases.append([[rng.randint(1, 3) if rng.random() < 0.8 else 0 for _ in range(n)]])
    return cases


def gen_bits(rng):
    return [[1], [2147483645], [2**31 - 1], [1 << 30], [255], [rng.randint(1, 2**31 - 1)], [rng.randint(1, 2**31 - 1)]]


def gen_redundant(rng):
    cases = [[[[1, 2], [2, 3], [3, 1]]], [[[1, 4], [3, 4], [1, 3], [1, 2], [4, 5]]], [[[2, 1], [3, 1], [4, 2], [1, 4]]]]
    for n in (10, 1000):
        edges = []
        for v in range(2, n + 1):
            edges.append([rng.randint(1, v - 1), v])
        a, b = rng.sample(range(1, n + 1), 2)
        while [min(a, b), max(a, b)] in [sorted(e) for e in edges]:
            a, b = rng.sample(range(1, n + 1), 2)
        edges.append([min(a, b), max(a, b)])
        rng.shuffle(edges)
        cases.append([edges])
    return cases


def gen_min_stack(rng):
    cases = [(["MinStack", "push", "getMin", "top"], [[], [5], [], []]), (["MinStack", "push", "push", "push", "getMin", "pop", "getMin", "pop", "getMin"], [[], [0], [1], [0], [], [], [], [], []]), (["MinStack", "push", "push", "getMin", "pop", "getMin"], [[], [-2147483648], [2147483647], [], [], []])]
    for n in (40, 3000):
        ops, args, size = ["MinStack"], [[]], 0
        for _ in range(n):
            choice = rng.random()
            if size == 0 or choice < 0.45:
                ops.append("push")
                args.append([rng.randint(-1000, 1000)])
                size += 1
            elif choice < 0.65:
                ops.append("pop")
                args.append([])
                size -= 1
            elif choice < 0.82:
                ops.append("top")
                args.append([])
            else:
                ops.append("getMin")
                args.append([])
        cases.append((ops, args))
    return cases


def gen_lru(rng):
    cases = [(["LRUCache", "put", "get", "put", "get", "get"], [[1], [2, 1], [2], [3, 2], [2], [3]]), (["LRUCache", "put", "put", "put", "put", "get", "get"], [[2], [2, 1], [1, 1], [2, 3], [4, 1], [1], [2]]), (["LRUCache", "get", "put", "get", "put", "put", "get", "get"], [[2], [2], [2, 6], [1], [1, 5], [1, 2], [1], [2]])]
    for cap, n in ((3, 60), (50, 3000)):
        ops, args = ["LRUCache"], [[cap]]
        for _ in range(n):
            if rng.random() < 0.5:
                ops.append("put")
                args.append([rng.randint(0, cap * 3), rng.randint(0, 10**4)])
            else:
                ops.append("get")
                args.append([rng.randint(0, cap * 3)])
        cases.append((ops, args))
    return cases


def gen_trie(rng):
    cases = [(["Trie", "search", "startsWith"], [[], ["a"], ["a"]]), (["Trie", "insert", "insert", "search", "search", "startsWith", "startsWith"], [[], ["ab"], ["abc"], ["a"], ["abc"], ["abcd"], ["ab"]])]
    for n in (60, 2000):
        ops, args, words = ["Trie"], [[]], []
        for _ in range(n):
            r = rng.random()
            w = "".join(rng.choice("abcd") for _ in range(rng.randint(1, 6)))
            if r < 0.4:
                ops.append("insert")
                words.append(w)
                args.append([w])
            elif r < 0.7:
                ops.append("search")
                args.append([rng.choice(words) if words and rng.random() < 0.5 else w])
            else:
                ops.append("startsWith")
                args.append([w[: rng.randint(1, len(w))]])
        cases.append((ops, args))
    return cases


def gen_median(rng):
    cases = [(["MedianFinder", "addNum", "findMedian"], [[], [-1], []]), (["MedianFinder", "addNum", "addNum", "findMedian", "addNum", "findMedian", "addNum", "findMedian"], [[], [-1], [-2], [], [-3], [], [-4], []])]
    for n in (60, 2000):
        ops, args = ["MedianFinder"], [[]]
        for i in range(n):
            ops.append("addNum")
            args.append([rng.randint(-10**5, 10**5)])
            if rng.random() < 0.4 or i == n - 1:
                ops.append("findMedian")
                args.append([])
        cases.append((ops, args))
    return cases


# ---------------------------------------------------------------- the catalogue
# returns: the value type the method returns. compare: exact | sorted | nested | float.

P = lambda *pairs: [list(p) for p in pairs]  # noqa: E731

PROBLEMS = {
    "dsa-two-sum": dict(fn="twoSum", params=P(("nums", "int[]"), ("target", "int")), returns="int[]", compare="sorted", ref=two_sum, gen=gen_two_sum),
    "dsa-valid-anagram": dict(fn="isAnagram", params=P(("s", "string"), ("t", "string")), returns="bool", ref=is_anagram, gen=gen_anagram),
    "dsa-group-anagrams": dict(fn="groupAnagrams", params=P(("strs", "string[]")), returns="string[][]", compare="nested", ref=group_anagrams, gen=gen_group_anagrams),
    "dsa-top-k-frequent-elements": dict(fn="topKFrequent", params=P(("nums", "int[]"), ("k", "int")), returns="int[]", compare="sorted", ref=top_k, gen=gen_top_k),
    "dsa-product-of-array-except-self": dict(fn="productExceptSelf", params=P(("nums", "int[]")), returns="int[]", ref=product_except_self, gen=gen_product),
    "dsa-longest-consecutive-sequence": dict(fn="longestConsecutive", params=P(("nums", "int[]")), returns="int", ref=longest_consecutive, gen=gen_consecutive),
    "dsa-valid-palindrome": dict(fn="isPalindrome", params=P(("s", "string")), returns="bool", ref=is_palindrome, gen=gen_palindrome),
    "dsa-two-sum-ii": dict(fn="twoSum", params=P(("numbers", "int[]"), ("target", "int")), returns="int[]", ref=two_sum_ii, gen=gen_two_sum_ii),
    "dsa-3sum": dict(fn="threeSum", params=P(("nums", "int[]")), returns="int[][]", compare="nested", ref=three_sum, gen=gen_three_sum),
    "dsa-container-with-most-water": dict(fn="maxArea", params=P(("height", "int[]")), returns="int", ref=max_area, gen=gen_container),
    "dsa-trapping-rain-water": dict(fn="trap", params=P(("height", "int[]")), returns="int", ref=trap, gen=gen_trap),
    "dsa-best-time-to-buy-and-sell-stock": dict(fn="maxProfit", params=P(("prices", "int[]")), returns="int", ref=max_profit, gen=gen_profit),
    "dsa-longest-substring-without-repeating-characters": dict(fn="lengthOfLongestSubstring", params=P(("s", "string")), returns="int", ref=length_longest_substring, gen=gen_longest_sub),
    "dsa-longest-repeating-character-replacement": dict(fn="characterReplacement", params=P(("s", "string"), ("k", "int")), returns="int", ref=character_replacement, gen=gen_char_replace),
    "dsa-minimum-window-substring": dict(fn="minWindow", params=P(("s", "string"), ("t", "string")), returns="string", ref=min_window, gen=gen_min_window),
    "dsa-linked-list-cycle": dict(fn="hasCycle", params=P(("head", "CycleList")), returns="bool", ref=has_cycle, gen=gen_cycle),
    "dsa-find-the-duplicate-number": dict(fn="findDuplicate", params=P(("nums", "int[]")), returns="int", ref=find_duplicate, gen=gen_duplicate),
    "dsa-binary-search": dict(fn="search", params=P(("nums", "int[]"), ("target", "int")), returns="int", ref=binary_search, gen=gen_binary_search),
    "dsa-search-in-rotated-sorted-array": dict(fn="search", params=P(("nums", "int[]"), ("target", "int")), returns="int", ref=search_rotated, gen=gen_rotated),
    "dsa-find-minimum-in-rotated-sorted-array": dict(fn="findMin", params=P(("nums", "int[]")), returns="int", ref=find_min, gen=gen_find_min),
    "dsa-valid-parentheses": dict(fn="isValid", params=P(("s", "string")), returns="bool", ref=is_valid_parens, gen=gen_parens),
    "dsa-daily-temperatures": dict(fn="dailyTemperatures", params=P(("temperatures", "int[]")), returns="int[]", ref=daily_temperatures, gen=gen_temps),
    "dsa-reverse-linked-list": dict(fn="reverseList", params=P(("head", "ListNode")), returns="ListNode", ref=reverse_list, gen=gen_reverse),
    "dsa-merge-two-sorted-lists": dict(fn="mergeTwoLists", params=P(("list1", "ListNode"), ("list2", "ListNode")), returns="ListNode", ref=merge_two_lists, gen=gen_merge_lists),
    "dsa-invert-binary-tree": dict(fn="invertTree", params=P(("root", "TreeNode")), returns="TreeNode", ref=invert_tree, gen=gen_tree_basic),
    "dsa-maximum-depth-of-binary-tree": dict(fn="maxDepth", params=P(("root", "TreeNode")), returns="int", ref=max_depth, gen=gen_tree_basic),
    "dsa-diameter-of-binary-tree": dict(fn="diameterOfBinaryTree", params=P(("root", "TreeNode")), returns="int", ref=diameter, gen=gen_tree_basic),
    "dsa-validate-binary-search-tree": dict(fn="isValidBST", params=P(("root", "TreeNode")), returns="bool", ref=is_valid_bst, gen=gen_bst),
    "dsa-number-of-islands": dict(fn="numIslands", params=P(("grid", "char[][]")), returns="int", ref=num_islands, gen=gen_islands),
    "dsa-clone-graph": dict(fn="cloneGraph", params=P(("node", "Graph")), returns="Graph", ref=clone_graph, gen=gen_clone, label="adjList"),
    "dsa-course-schedule": dict(fn="canFinish", params=P(("numCourses", "int"), ("prerequisites", "int[][]")), returns="bool", ref=can_finish, gen=gen_course),
    "dsa-climbing-stairs": dict(fn="climbStairs", params=P(("n", "int")), returns="int", ref=climb_stairs, gen=gen_climb),
    "dsa-coin-change": dict(fn="coinChange", params=P(("coins", "int[]"), ("amount", "int")), returns="int", ref=coin_change, gen=gen_coins),
    "dsa-unique-paths": dict(fn="uniquePaths", params=P(("m", "int"), ("n", "int")), returns="int", ref=unique_paths, gen=gen_paths),
    "dsa-longest-common-subsequence": dict(fn="longestCommonSubsequence", params=P(("text1", "string"), ("text2", "string")), returns="int", ref=lcs, gen=gen_lcs),
    "dsa-maximum-subarray": dict(fn="maxSubArray", params=P(("nums", "int[]")), returns="int", ref=max_subarray, gen=gen_max_sub),
    "dsa-merge-intervals": dict(fn="merge", params=P(("intervals", "int[][]")), returns="int[][]", compare="sorted", ref=merge_intervals, gen=gen_intervals),
    "dsa-single-number": dict(fn="singleNumber", params=P(("nums", "int[]")), returns="int", ref=single_number, gen=gen_single),
    "dsa-min-stack": dict(design=dict(cls="MinStack", ctor=[], methods={"push": [["int"], "void"], "pop": [[], "void"], "top": [[], "int"], "getMin": [[], "int"]}), ref=sim_min_stack, gen=gen_min_stack),
    "dsa-largest-rectangle-in-histogram": dict(fn="largestRectangleArea", params=P(("heights", "int[]")), returns="int", ref=largest_rectangle, gen=gen_histogram),
    "dsa-remove-nth-node-from-end-of-list": dict(fn="removeNthFromEnd", params=P(("head", "ListNode"), ("n", "int")), returns="ListNode", ref=remove_nth, gen=gen_remove_nth),
    "dsa-lru-cache": dict(design=dict(cls="LRUCache", ctor=["int"], methods={"get": [["int"], "int"], "put": [["int", "int"], "void"]}), ref=sim_lru, gen=gen_lru),
    "dsa-binary-tree-level-order-traversal": dict(fn="levelOrder", params=P(("root", "TreeNode")), returns="int[][]", ref=level_order, gen=gen_tree_basic),
    "dsa-implement-trie-prefix-tree": dict(design=dict(cls="Trie", ctor=[], methods={"insert": [["string"], "void"], "search": [["string"], "bool"], "startsWith": [["string"], "bool"]}), ref=sim_trie, gen=gen_trie),
    "dsa-subsets": dict(fn="subsets", params=P(("nums", "int[]")), returns="int[][]", compare="nested", ref=subsets, gen=gen_subsets),
    "dsa-house-robber": dict(fn="rob", params=P(("nums", "int[]")), returns="int", ref=rob, gen=gen_rob),
    "dsa-kth-largest-element-in-an-array": dict(fn="findKthLargest", params=P(("nums", "int[]"), ("k", "int")), returns="int", ref=kth_largest, gen=gen_kth),
    "dsa-find-median-from-data-stream": dict(design=dict(cls="MedianFinder", ctor=[], methods={"addNum": [["int"], "void"], "findMedian": [[], "double"]}), ref=sim_median, gen=gen_median),
    "dsa-combination-sum": dict(fn="combinationSum", params=P(("candidates", "int[]"), ("target", "int")), returns="int[][]", compare="nested", ref=combination_sum, gen=gen_comb_sum),
    "dsa-word-search": dict(fn="exist", params=P(("board", "char[][]"), ("word", "string")), returns="bool", ref=word_exist, gen=gen_word),
    "dsa-rotting-oranges": dict(fn="orangesRotting", params=P(("grid", "int[][]")), returns="int", ref=oranges_rotting, gen=gen_oranges),
    "dsa-jump-game": dict(fn="canJump", params=P(("nums", "int[]")), returns="bool", ref=can_jump, gen=gen_jump),
    "dsa-number-of-1-bits": dict(fn="hammingWeight", params=P(("n", "uint32")), returns="int", ref=hamming_weight, gen=gen_bits),
    "dsa-redundant-connection": dict(fn="findRedundantConnection", params=P(("edges", "int[][]")), returns="int[]", ref=redundant_connection, gen=gen_redundant),
}

# ---------------------------------------------------------------- example parsing


def split_top_level(text):
    parts, depth, cur, quote = [], 0, "", False
    for ch in text:
        if ch == '"':
            quote = not quote
        if not quote:
            if ch in "[{":
                depth += 1
            elif ch in "]}":
                depth -= 1
            elif ch == "," and depth == 0:
                parts.append(cur)
                cur = ""
                continue
        cur += ch
    if cur.strip():
        parts.append(cur)
    return parts


def parse_value(text):
    text = text.strip()
    return json.loads(text)


def parse_example(spec, example):
    raw = example["input"].strip()
    if "design" in spec:
        lines = [l for l in raw.split("\n") if l.strip()]
        ops = parse_value(lines[0])
        args = parse_value("".join(lines[1:]))
        return {"ops": ops, "args": args}
    named = {}
    for part in split_top_level(raw):
        name, _, value = part.partition("=")
        named[name.strip()] = parse_value(value)
    args = []
    for name, typ in spec["params"]:
        if typ == "CycleList":
            args.append([named["head"], named["pos"]])
        elif typ == "Graph":
            args.append(named.get("adjList", named.get(name)))
        else:
            args.append(named[name])
    return {"args": args}


def normalize(value, compare):
    if compare == "sorted":
        return sorted(value, key=lambda v: json.dumps(v))
    if compare == "nested":
        return sorted((sorted(v, key=lambda x: json.dumps(x)) for v in value), key=lambda v: json.dumps(v))
    return value


def same(a, b, compare):
    if compare == "float" or isinstance(a, float) or isinstance(b, float):
        if isinstance(a, list) and isinstance(b, list):
            return len(a) == len(b) and all(same(x, y, "float") for x, y in zip(a, b))
        if isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool) and not isinstance(b, bool):
            return abs(a - b) <= 1e-5
    return normalize(a, compare) == normalize(b, compare)


def run_ref(spec, case):
    if "design" in spec:
        return spec["ref"](case["ops"], case["args"])
    args = json.loads(json.dumps(case["args"]))  # references may mutate their input
    return spec["ref"](*args)


def main():
    text = SEED.read_text()
    seed = json.loads(text[text.index("= [") + 2 : text.rindex("]") + 1])
    by_id = {p["id"]: p for p in seed}
    missing = set(by_id) - set(PROBLEMS)
    if missing:
        sys.exit(f"No judge spec for: {sorted(missing)}")

    specs, tests = {}, {}
    problems_failed = []
    for pid, spec in PROBLEMS.items():
        problem = by_id[pid]
        compare = spec.get("compare", "exact")
        rng = random.Random(f"prep-judge:{pid}")
        cases = []
        for ex in problem.get("examples", []):
            case = parse_example(spec, ex)
            expected_text = str(ex["output"]).strip()
            want = json.loads(expected_text)
            got = run_ref(spec, case)
            if not same(got, want, compare):
                problems_failed.append(f"{pid}: example {ex['input']!r} expects {want!r}, reference gives {got!r}")
            case["expected"] = got
            case["visible"] = True
            cases.append(case)
        for raw in spec["gen"](rng):
            case = {"ops": raw[0], "args": raw[1]} if "design" in spec else {"args": raw}
            case["expected"] = run_ref(spec, case)
            case["visible"] = False
            cases.append(case)
        entry = {"compare": compare}
        if "design" in spec:
            entry["design"] = spec["design"]
        else:
            entry.update(fn=spec["fn"], params=spec["params"], returns=spec["returns"])
            if spec.get("label"):
                entry["label"] = spec["label"]
        specs[pid] = entry
        tests[pid] = cases

    if problems_failed:
        sys.exit("Reference solutions disagree with the problem's own examples:\n" + "\n".join(problems_failed))

    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "specs.json").write_text(json.dumps(specs, indent=1) + "\n")
    (OUT / "tests.json").write_text(json.dumps(tests, separators=(",", ":")) + "\n")
    total = sum(len(c) for c in tests.values())
    print(f"{len(specs)} problems, {total} tests ({sum(1 for c in tests.values() for t in c if t['visible'])} visible)")
    biggest = max(tests, key=lambda k: len(json.dumps(tests[k])))
    print(f"largest test file: {biggest} {len(json.dumps(tests[biggest])) // 1024} KB; all tests {len(json.dumps(tests)) // 1024} KB")


if __name__ == "__main__":
    main()
