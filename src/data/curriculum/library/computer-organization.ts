import { defineTrack } from '../define'

export const computerOrganization = defineTrack({
  id: 'track-computer-organization',
  title: 'Computer Organization and Architecture',
  description: 'How hardware runs programs, at GATE, campus-test and interview depth: number representation and arithmetic, instruction sets, datapath and control, pipelining and hazards, caches and AMAT, virtual memory and TLBs from the hardware side, I/O, interrupts and DMA, multicore coherence and performance equations, with numeric practice throughout.',
  family: 'Computer Science',
  kind: 'domain',
  icon: '🖥️',
  tags: ['computer organization', 'computer architecture', 'coa', 'pipelining', 'cache memory', 'gate', 'hardware'],
  languages: [],
  explainMode: 'cs',
  code: { label: 'pseudo-code, or short C-style snippets only where they help', id: 'cpp', fixed: true },
  supports: { practice: true },
  prerequisites: [],
  style: 'practice',
  categories: [
    {
      title: 'Number Representation and Arithmetic',
      description: 'How integers and reals are encoded in bits, and how the ALU computes with them.',
      topics: [
        {
          title: 'Signed integer representations',
          description: 'Sign-magnitude, ones\' complement and two\'s complement compared: why two\'s complement won (a single zero, and one adder for signed and unsigned values), the ranges of n-bit integers, and sign extension when widening a value.',
          concepts: ['Sign-magnitude and ones\' complement', 'Two\'s complement encoding', 'Ranges of n-bit integers', 'Sign extension'],
          quiz: [
            ['Range of an 8-bit two\'s complement integer?', '−128 to +127.'],
            ['Two\'s complement of 0101 1000 (+88)?', '1010 1000 (−88): invert all bits and add 1.'],
            ['Which representations have two zeros?', 'Sign-magnitude and ones\' complement.'],
            ['Sign-extend the 4-bit value 1011 to 8 bits.', '1111 1011, still −5.'],
          ],
        },
        {
          title: 'Addition, subtraction and overflow',
          description: 'Subtraction reuses the adder by adding the two\'s complement. Unsigned overflow shows as a carry out of the top bit; signed overflow happens when two operands of the same sign give a result of the other sign, equivalently when the carries into and out of the MSB differ.',
          concepts: ['Subtraction by adding the complement', 'Unsigned overflow and carry-out', 'Signed overflow detection', 'Ripple-carry versus carry-lookahead adders'],
          quiz: [
            ['8-bit 0111 1111 + 0000 0001: signed or unsigned overflow?', 'Signed overflow (127 + 1 gives −128); no unsigned overflow.'],
            ['Can adding a positive and a negative number overflow?', 'No; the result always lies between the two operands.'],
            ['Delay of an n-bit ripple-carry adder versus a tree carry-lookahead adder?', 'O(n) versus O(log n) gate levels.'],
          ],
          prereqs: ['Signed integer representations'],
        },
        {
          title: 'Multiplication and division algorithms',
          description: 'Shift-and-add multiplication, Booth\'s algorithm, which multiplies two\'s complement numbers directly and turns a run of 1s into one subtraction and one addition, and restoring versus non-restoring division, all common GATE tracing questions.',
          concepts: ['Shift-and-add multiplication', 'Booth\'s recoding', 'Restoring division', 'Non-restoring division'],
          quiz: [
            ['In Booth\'s algorithm, what happens when (Q0, Q−1) = (1, 0)?', 'Subtract the multiplicand from A, then arithmetic-shift A, Q and Q−1 right.'],
            ['And when (Q0, Q−1) = (0, 1)?', 'Add the multiplicand to A, then arithmetic-shift right.'],
            ['Why does Booth help with a multiplier like 0011 1100?', 'The run of 1s costs one subtraction at its low end and one addition just above its high end instead of one addition per 1.'],
            ['What distinguishes non-restoring division?', 'It skips the restore step: after a negative remainder it adds the divisor in the next step instead of restoring immediately.'],
          ],
          prereqs: ['Addition, subtraction and overflow'],
        },
        {
          title: 'IEEE 754 floating point',
          description: 'Single precision packs 1 sign bit, an 8-bit exponent biased by 127 and a 23-bit fraction with an implicit leading 1; double uses 11 and 52 bits with bias 1023. Exponent fields of all 0s and all 1s encode zero, denormals, infinities and NaN.',
          concepts: ['Sign, exponent and fraction fields', 'Exponent bias and the hidden bit', 'Denormals, infinities and NaN', 'Converting decimals to IEEE 754'],
          quiz: [
            ['Encode −6.5 in single precision.', '0xC0D00000: sign 1, exponent 129 (1000 0001), fraction 101 followed by zeros.'],
            ['Largest finite single-precision value?', '(2 − 2^−23) × 2^127 ≈ 3.4 × 10^38.'],
            ['What does an all-ones exponent with a non-zero fraction mean?', 'NaN.'],
            ['Smallest positive normalised single-precision value?', '2^−126 ≈ 1.18 × 10^−38.'],
          ],
          prereqs: ['Signed integer representations'],
        },
        {
          title: 'Floating-point arithmetic and rounding',
          description: 'Adding floats means aligning exponents, adding significands, normalising and rounding with guard, round and sticky bits under round-to-nearest-even. Rounding makes addition non-associative, and subtracting nearly equal values loses precision.',
          concepts: ['Aligning exponents before adding', 'Guard, round and sticky bits', 'Round to nearest, ties to even', 'Machine epsilon', 'Catastrophic cancellation'],
          quiz: [
            ['Is floating-point addition associative?', 'No; (a + b) + c can differ from a + (b + c) after rounding.'],
            ['Why does 0.1 + 0.2 != 0.3 in double precision?', '0.1, 0.2 and 0.3 have no exact binary representation, and the rounded sum differs from the rounded 0.3.'],
            ['Machine epsilon for double precision?', '2^−52 ≈ 2.2 × 10^−16.'],
          ],
          prereqs: ['IEEE 754 floating point'],
        },
        {
          title: 'Endianness, alignment and data layout',
          description: 'Multi-byte values are stored most significant byte first (big-endian, network byte order) or least significant byte first (little-endian, x86 and most ARM systems). Alignment rules add padding inside structs, changing their size and memory traffic.',
          concepts: ['Big-endian and little-endian layouts', 'Network byte order', 'Alignment and struct padding', 'BCD and character encodings'],
          quiz: [
            ['0x12345678 stored little-endian at address 100: which byte is at 100?', '0x78.'],
            ['Typical size of struct { char c; int i; char d; } with 4-byte ints?', '12 bytes: 3 bytes of padding after c and 3 after d.'],
            ['How do you shrink that struct?', 'Order members from largest to smallest: { int i; char c; char d; } takes 8 bytes.'],
          ],
          prereqs: ['Signed integer representations'],
        },
      ],
    },
    {
      title: 'Instruction Set Architecture',
      description: 'The contract between software and hardware: instructions, formats, addressing and procedure calls.',
      topics: [
        {
          title: 'ISA design: RISC and CISC',
          description: 'An ISA fixes registers, instruction formats, addressing modes and the memory model while leaving the microarchitecture free. RISC designs (RISC-V, ARM, MIPS) use fixed-length load-store instructions; CISC (x86) allows variable length and memory operands, which modern cores translate into micro-ops.',
          concepts: ['ISA versus microarchitecture', 'RISC design principles', 'CISC and micro-op translation', 'Load-store architectures'],
          quiz: [
            ['What is a load-store architecture?', 'Only load and store instructions access memory; arithmetic works on registers.'],
            ['Do modern x86 cores execute CISC instructions directly?', 'No; the front end decodes them into RISC-like micro-ops.'],
          ],
        },
        {
          title: 'Instruction formats and expanding opcodes',
          description: 'Encoding opcode, register and immediate fields in a fixed width: MIPS-style R, I and J formats, zero- to three-address instructions, and expanding opcodes, where unused opcode patterns extend into the address bits of instructions with fewer operands.',
          concepts: ['Opcode, register and immediate fields', 'MIPS R, I and J formats', 'Zero- to three-address instructions', 'Expanding opcode calculations'],
          quiz: [
            ['Field widths of a MIPS R-type instruction?', 'op 6, rs 5, rt 5, rd 5, shamt 5 and funct 6 bits.'],
            ['A 12-bit instruction has 4-bit address fields and 14 two-address instructions. Maximum one-address instructions?', '32: the 2 unused 4-bit opcodes each extend by 4 bits (2 × 16), if no zero-address instructions are needed.'],
            ['With 64 registers, how many bits does a register field need?', '6.'],
          ],
          prereqs: ['ISA design: RISC and CISC'],
        },
        {
          title: 'Addressing modes',
          description: 'How an instruction names its operand: immediate, register, direct, indirect, register indirect, base plus displacement, indexed, PC-relative and auto-increment. Each mode changes the effective-address calculation and the number of memory accesses.',
          concepts: ['Immediate and register modes', 'Direct and indirect addressing', 'Base, index and displacement modes', 'PC-relative addressing', 'Auto-increment and auto-decrement'],
          quiz: [
            ['Memory accesses to fetch an operand in memory-indirect mode, after instruction fetch?', 'Two: one to read the operand\'s address, one to read the operand.'],
            ['Which mode makes code position-independent?', 'PC-relative addressing.'],
            ['Which modes suit walking through an array element by element?', 'Indexed or auto-increment addressing.'],
          ],
          prereqs: ['Instruction formats and expanding opcodes'],
        },
        {
          title: 'Procedure calls and the stack',
          description: 'Calling a function saves a return address (in a link register or on the stack), passes arguments in registers or memory and builds a stack frame. The calling convention splits registers into caller-saved and callee-saved so each side knows what to preserve.',
          concepts: ['Call and return mechanics', 'Stack frames and frame pointers', 'Caller-saved and callee-saved registers', 'Argument passing conventions'],
          quiz: [
            ['Where does the MIPS jal instruction store the return address?', 'In register $ra ($31).'],
            ['Who saves a callee-saved register?', 'The called function, if it uses that register, restoring it before returning.'],
          ],
          prereqs: ['Addressing modes'],
        },
        {
          title: 'Branches, flags and control flow',
          description: 'Loops and conditionals compile to compares and branches, either on condition-code flags (x86 and ARM) or by comparing registers directly (MIPS beq, RISC-V blt). Branch targets are usually PC-relative offsets.',
          concepts: ['Zero, negative, carry and overflow flags', 'Compare-and-branch instructions', 'Computing PC-relative targets', 'Translating loops into branches'],
          quiz: [
            ['Target address of a MIPS beq?', 'PC + 4 + (sign-extended 16-bit offset × 4).'],
            ['Which flag signals unsigned overflow after an add?', 'The carry flag.'],
            ['Which flag signals signed overflow?', 'The overflow flag (V on ARM, OF on x86).'],
          ],
          prereqs: ['Addressing modes'],
        },
      ],
    },
    {
      title: 'Datapath and Control',
      description: 'How instructions flow through registers, the ALU and memory, and how the control unit drives them.',
      topics: [
        {
          title: 'Register transfers and the instruction cycle',
          description: 'Fetch, decode, operand fetch, execute and write back written as register transfers through PC, MAR, MDR and IR (MAR ← PC; MDR ← M[MAR], PC ← PC + 1; IR ← MDR), and how bus organisation limits how many transfers happen per cycle.',
          concepts: ['Register transfer notation', 'Fetch micro-operations', 'PC, MAR, MDR and IR roles', 'Single-bus versus multi-bus datapaths'],
          quiz: [
            ['What does the MAR hold?', 'The memory address being read or written.'],
            ['Why does a single-bus CPU need more cycles per instruction?', 'Only one register transfer can use the bus at a time.'],
          ],
          prereqs: ['ISA design: RISC and CISC'],
        },
        {
          title: 'Single-cycle datapath',
          description: 'A datapath where every instruction finishes in one clock: PC and instruction memory, register file, ALU, data memory and write-back multiplexers. CPI is 1, but the clock must fit the slowest instruction, typically a load.',
          concepts: ['Instruction fetch and PC update', 'Register file reads and writes', 'ALU and data memory paths', 'Critical path of a load'],
          quiz: [
            ['Why is the single-cycle design slow despite CPI = 1?', 'The clock period must fit the slowest instruction, so faster ones waste time.'],
            ['Which instruction usually sets the single-cycle critical path?', 'Load: instruction memory, register read, ALU, data memory and register write.'],
          ],
          prereqs: ['Register transfers and the instruction cycle'],
        },
        {
          title: 'Multi-cycle datapath and CPI',
          description: 'Splitting each instruction into steps of one short clock each lets units such as the ALU and memory be reused within an instruction, and different instructions take different numbers of cycles. Average CPI then comes from the instruction mix.',
          concepts: ['Breaking instructions into steps', 'Sharing units across cycles', 'Finite-state control', 'CPI from an instruction mix'],
          quiz: [
            ['Mix: 20% loads (5 cycles), 10% stores (4), 50% ALU (4), 20% branches (3). CPI?', '0.2×5 + 0.1×4 + 0.5×4 + 0.2×3 = 4.0.'],
            ['Advantage over the single-cycle design?', 'A shorter clock, and each instruction uses only the cycles it needs.'],
          ],
          prereqs: ['Single-cycle datapath'],
        },
        {
          title: 'Hardwired and microprogrammed control',
          description: 'Hardwired control generates signals with combinational logic and is fast but hard to change; microprogrammed control stores signal patterns as microinstructions in a control memory. Horizontal microcode uses one bit per signal, vertical microcode encodes signals and needs decoders.',
          concepts: ['Control signals from the opcode', 'Hardwired control units', 'Control memory and microinstructions', 'Horizontal versus vertical microcode', 'Microprogram sequencing'],
          quiz: [
            ['Control-field bits in a horizontal microinstruction driving 48 signals?', '48, one per signal.'],
            ['Bits to encode 48 mutually exclusive signals vertically?', '6, since 2^6 = 64 ≥ 48.'],
            ['Which style do RISC processors usually use?', 'Hardwired control.'],
          ],
          prereqs: ['Multi-cycle datapath and CPI'],
        },
      ],
    },
    {
      title: 'Pipelining and Hazards',
      description: 'Overlapping instruction execution, the hazards that break the overlap, and the arithmetic of pipeline performance.',
      topics: [
        {
          title: 'Pipelining fundamentals',
          description: 'The classic five stages (IF, ID, EX, MEM, WB) overlap so that ideally one instruction completes per cycle. Pipelining raises throughput, not single-instruction latency, and k balanced stages give at most k-fold speedup once the pipeline is full.',
          concepts: ['Five-stage RISC pipeline', 'Pipeline registers between stages', 'Throughput versus latency', 'Ideal speedup and fill time'],
          quiz: [
            ['Cycles for n instructions on a k-stage pipeline with no stalls?', 'k + n − 1.'],
            ['Does pipelining reduce the latency of one instruction?', 'No; pipeline register overhead usually increases it slightly.'],
            ['Speedup limit as n grows, ignoring hazards?', 'k, the number of stages, if the stages are balanced.'],
          ],
          prereqs: ['Multi-cycle datapath and CPI'],
        },
        {
          title: 'Pipeline timing calculations',
          description: 'GATE-style numeric practice: the clock is the slowest stage plus latch delay, n instructions take (k + n − 1) clocks, and speedup is measured against a non-pipelined design whose time per instruction is the sum of the stage delays.',
          concepts: ['Clock period from the slowest stage', 'Latch and register overhead', 'Execution time for n instructions', 'Speedup over non-pipelined designs'],
          quiz: [
            ['Stages of 150, 120, 160 and 140 ns with 10 ns latches: clock period?', '170 ns.'],
            ['Time for 1000 instructions on that pipeline?', '(4 + 999) × 170 = 170,510 ns.'],
            ['Speedup over the 570 ns non-pipelined design for those 1000 instructions?', '570,000 / 170,510 ≈ 3.34.'],
          ],
          prereqs: ['Pipelining fundamentals'],
        },
        {
          title: 'Data hazards and forwarding',
          description: 'Read-after-write dependences stall a pipeline until the value exists; forwarding paths feed ALU results straight to later instructions, but a load followed by a dependent instruction still needs one stall in the classic five-stage pipeline.',
          concepts: ['RAW, WAR and WAW dependences', 'Stalls and pipeline bubbles', 'Forwarding paths', 'The load-use hazard', 'Compiler scheduling to fill stalls'],
          quiz: [
            ['Which data hazards occur in the classic in-order five-stage pipeline?', 'Only RAW; WAR and WAW appear with out-of-order or variable-latency execution.'],
            ['Stalls for a load followed immediately by a dependent ALU instruction, with forwarding?', 'One.'],
            ['Stalls between back-to-back dependent ALU instructions without forwarding, if registers are written in the first half-cycle and read in the second?', 'Two.'],
          ],
          prereqs: ['Pipelining fundamentals'],
        },
        {
          title: 'Structural and control hazards',
          description: 'Structural hazards arise when two stages need the same unit, such as a single shared memory. Branches cause control hazards because the next PC is unknown until the branch resolves; flushing, delayed branches and resolving in ID reduce the penalty.',
          concepts: ['Structural hazards and resource conflicts', 'Branch penalty and flushing', 'Delayed branches', 'Resolving branches earlier'],
          quiz: [
            ['How do split instruction and data caches remove a structural hazard?', 'IF and MEM can then access memory in the same cycle.'],
            ['What is a branch delay slot?', 'The instruction after a branch, which always executes; the compiler fills it with useful work.'],
          ],
          prereqs: ['Pipelining fundamentals'],
        },
        {
          title: 'Branch prediction',
          description: 'Static schemes predict not-taken or backward-taken; dynamic predictors learn from history with 1-bit or 2-bit saturating counters, and a branch target buffer supplies the target address during fetch. Misprediction cost grows with pipeline depth.',
          concepts: ['Static prediction schemes', 'One-bit predictors', 'Two-bit saturating counters', 'Branch target buffers', 'Correlating predictors'],
          quiz: [
            ['A loop branch is taken 9 times then not taken, and the loop runs repeatedly. Mispredictions per run with a 1-bit predictor?', '2: at the exit and at the first iteration of the next run.'],
            ['With a 2-bit saturating counter?', '1, only at the exit.'],
            ['What does a BTB provide?', 'The predicted target address of a branch, looked up by PC during fetch.'],
          ],
          prereqs: ['Structural and control hazards'],
        },
        {
          title: 'Pipeline performance with stalls',
          description: 'Effective CPI = 1 + stall cycles per instruction, summing data stalls and branch penalties weighted by frequency, and speedup = depth / (1 + stalls per instruction) for balanced stages. These formulas answer most numeric pipeline questions.',
          concepts: ['Stall cycles per instruction', 'Branch frequency times penalty', 'Speedup with hazards', 'Deeper versus shallower pipelines'],
          quiz: [
            ['25% branches, predict not-taken, 60% of branches taken, 3-cycle penalty: CPI?', '1 + 0.25 × 0.6 × 3 = 1.45.'],
            ['A 5-stage pipeline averages 0.5 stall cycles per instruction. Speedup over non-pipelined?', '5 / 1.5 ≈ 3.33, assuming balanced stages and no latch overhead.'],
          ],
          prereqs: ['Data hazards and forwarding', 'Branch prediction'],
        },
        {
          title: 'Instruction-level parallelism',
          description: 'Superscalar cores issue several instructions per cycle; out-of-order execution with register renaming removes WAR and WAW hazards, Tomasulo-style reservation stations wait for operands, and a reorder buffer retires in order for precise exceptions. VLIW leaves scheduling to the compiler.',
          concepts: ['Superscalar issue', 'Register renaming', 'Reservation stations and Tomasulo', 'Reorder buffer and in-order commit', 'VLIW and static scheduling'],
          quiz: [
            ['Which hazards does register renaming remove?', 'WAR and WAW (name dependences); true RAW dependences remain.'],
            ['Why does an out-of-order core need a reorder buffer?', 'To commit results in program order, so exceptions are precise and mispredicted work can be discarded.'],
            ['Minimum CPI of a 4-wide superscalar core?', '0.25, an IPC of 4.'],
          ],
          prereqs: ['Pipeline performance with stalls'],
        },
      ],
    },
    {
      title: 'Memory Hierarchy and Caches',
      description: 'Why caches work, how they are organised, and the numeric questions built on them.',
      topics: [
        {
          title: 'Locality and the memory hierarchy',
          description: 'Programs reuse recent data (temporal locality) and touch nearby data (spatial locality), so small fast memories near the core serve most accesses. Each level, from registers through L1, L2, L3 and DRAM to SSD, trades capacity for latency.',
          concepts: ['Temporal and spatial locality', 'Levels and their latencies', 'Inclusive and exclusive cache levels', 'The processor-memory gap'],
          quiz: [
            ['Which kind of locality does a larger block size exploit?', 'Spatial locality.'],
            ['Rough latency of an L1 hit versus a DRAM access?', 'A few cycles (about 1 ns) versus on the order of 100 ns.'],
          ],
        },
        {
          title: 'Cache organisation and address fields',
          description: 'A byte address splits into tag, index and offset: offset bits pick a byte in the block, index bits pick a set, and the tag identifies which block is there. Direct-mapped, set-associative and fully associative caches differ only in how many lines a set holds.',
          concepts: ['Tag, index and offset bits', 'Direct-mapped caches', 'Set-associative caches', 'Fully associative caches', 'Valid and dirty bits'],
          quiz: [
            ['32-bit addresses, 64 KB 4-way cache, 64-byte blocks: offset, index and tag bits?', 'Offset 6, index 8 (256 sets), tag 18.'],
            ['Tag storage for that cache, ignoring valid and dirty bits?', '1024 lines × 18 bits = 18 Kbit.'],
            ['Index bits in a fully associative cache?', 'None; the whole block address is the tag.'],
          ],
          prereqs: ['Locality and the memory hierarchy'],
        },
        {
          title: 'Cache mapping and hit-miss traces',
          description: 'Tracing an address or block sequence through a direct-mapped or set-associative cache to count hits and misses, finding the set for an address, and sizing the tag directory and comparators, the most frequent cache questions in GATE and campus tests.',
          concepts: ['Mapping block addresses to sets', 'Tracing hits and misses', 'Tag directory size', 'Comparators per associativity'],
          quiz: [
            ['Direct-mapped cache with 8 blocks, block sequence 0, 8, 0, 8: hits?', '0: blocks 0 and 8 both map to line 0 and evict each other.'],
            ['Same sequence on a 2-way set-associative cache with 4 sets and LRU?', '2 hits: both blocks fit in set 0 after the first two misses.'],
            ['Comparators needed for a k-way set-associative lookup?', 'k, one per way.'],
          ],
          prereqs: ['Cache organisation and address fields'],
        },
        {
          title: 'Replacement policies',
          description: 'When a set is full, LRU evicts the least recently used line but needs ordering state per set; FIFO and random are cheaper, tree pseudo-LRU approximates LRU with k − 1 bits per set, and Belady\'s optimal policy, evicting the line used furthest in the future, is the benchmark.',
          concepts: ['Least recently used replacement', 'FIFO and random replacement', 'Tree pseudo-LRU', 'Belady\'s optimal policy'],
          quiz: [
            ['Minimum state bits for true LRU in a 4-way set?', '5, since there are 4! = 24 orderings and ⌈log₂ 24⌉ = 5.'],
            ['Bits per set for tree pseudo-LRU in a 4-way cache?', '3 (k − 1).'],
            ['Why can\'t real caches use the optimal policy?', 'It needs knowledge of future accesses.'],
          ],
          prereqs: ['Cache mapping and hit-miss traces'],
        },
        {
          title: 'Write policies',
          description: 'Write-through updates memory on every write and relies on a write buffer; write-back updates only the cache, marks the line dirty and writes it back on eviction. On a write miss, write-allocate fetches the block and no-write-allocate writes around the cache.',
          concepts: ['Write-through and write buffers', 'Write-back and dirty bits', 'Write-allocate versus no-write-allocate', 'Common policy pairings'],
          quiz: [
            ['Usual policy pairings?', 'Write-back with write-allocate; write-through with no-write-allocate.'],
            ['When does a write-back cache write to memory?', 'When a dirty line is evicted or explicitly flushed.'],
            ['Why does write-through need a write buffer?', 'So the processor does not stall for memory on every store.'],
          ],
          prereqs: ['Cache organisation and address fields'],
        },
        {
          title: 'Average memory access time',
          description: 'AMAT = hit time + miss rate × miss penalty, applied recursively for multi-level caches, with the distinctions between local and global miss rates and between hierarchical and simultaneous lookup that change the formula in exam questions.',
          concepts: ['The AMAT formula', 'Multi-level AMAT', 'Local versus global miss rates', 'Hierarchical versus simultaneous access'],
          quiz: [
            ['L1 hit 1 cycle, L1 miss rate 5%, L2 hit 10 cycles, L2 local miss rate 20%, memory 100 cycles: AMAT?', '1 + 0.05 × (10 + 0.2 × 100) = 2.5 cycles.'],
            ['Global L2 miss rate in that example?', '0.05 × 0.2 = 1%.'],
            ['Cache 2 ns, memory 100 ns, hit ratio 0.9, simultaneous access: average time?', '0.9 × 2 + 0.1 × 100 = 11.8 ns.'],
          ],
          prereqs: ['Cache organisation and address fields'],
        },
        {
          title: 'Classifying and reducing misses',
          description: 'Misses are compulsory (first touch), capacity (the working set does not fit) or conflict (too many blocks map to one set), plus coherence misses on multicores. Bigger blocks, higher associativity, victim caches, prefetching and loop transformations each target a different class.',
          concepts: ['Compulsory, capacity and conflict misses', 'Block size trade-offs', 'Victim caches', 'Hardware and software prefetching', 'Loop interchange and blocking'],
          quiz: [
            ['Which miss type does higher associativity reduce?', 'Conflict misses.'],
            ['Why can very large blocks raise the miss rate?', 'Fewer blocks fit in the cache, so useful data is evicted sooner.'],
            ['Which misses remain even with an infinite cache?', 'Compulsory (cold) misses.'],
          ],
          prereqs: ['Average memory access time', 'Replacement policies'],
        },
        {
          title: 'Main memory and interleaving',
          description: 'DRAM stores bits as charge on capacitors and must be refreshed; an access opens a row into the row buffer, then reads columns. Wider buses and interleaved banks overlap accesses and cut the miss penalty for multi-word blocks.',
          concepts: ['SRAM versus DRAM cells', 'Rows, columns and the row buffer', 'DRAM refresh', 'Memory interleaving and bank parallelism'],
          quiz: [
            ['Why does DRAM need refresh?', 'Each bit is charge on a capacitor that leaks.'],
            ['4-word block; 1 cycle to send the address, 15 per DRAM access, 1 per word transferred. Miss penalty with one-word-wide memory?', '1 + 4 × 15 + 4 × 1 = 65 cycles.'],
            ['With 4 interleaved banks?', '1 + 15 + 4 × 1 = 20 cycles.'],
            ['Why is SRAM used for caches?', 'It is much faster and needs no refresh, though each bit takes more area (six transistors).'],
          ],
          prereqs: ['Average memory access time'],
        },
      ],
    },
    {
      title: 'Virtual Memory Hardware',
      description: 'Address translation as the hardware performs it. Page replacement and other OS policy live in the operating systems track.',
      topics: [
        {
          title: 'Address translation and page tables',
          description: 'A virtual address splits into a virtual page number and an offset; the page table maps each page number to a physical frame plus valid, dirty, referenced and protection bits. A missing mapping raises a page fault for the OS to handle.',
          concepts: ['Virtual page number and offset', 'Page table entry fields', 'Page table size calculations', 'Page faults as exceptions'],
          quiz: [
            ['32-bit virtual addresses, 4 KB pages, 4-byte PTEs: size of a single-level page table?', '2^20 entries × 4 B = 4 MB per process.'],
            ['Offset bits for 8 KB pages?', '13.'],
            ['Who sets the dirty bit in a PTE on x86?', 'The hardware (MMU), on the first write to the page.'],
          ],
          prereqs: ['Cache organisation and address fields'],
        },
        {
          title: 'Multi-level and inverted page tables',
          description: 'Hierarchical page tables allocate only the pieces that map memory actually in use; x86-64 with 4 KB pages splits a 48-bit address into four 9-bit indices and a 12-bit offset. Inverted page tables keep one entry per physical frame and are searched by hashing.',
          concepts: ['Hierarchical page tables', 'Bits per level calculations', 'Four-level x86-64 paging', 'Inverted page tables'],
          quiz: [
            ['How is a 48-bit x86-64 virtual address split with 4 KB pages?', 'Four 9-bit table indices and a 12-bit offset.'],
            ['Memory accesses for one load after a TLB miss with a 4-level table and no caching of table entries?', '5: four for the page-table walk and one for the data.'],
            ['Why does each x86-64 level index 9 bits?', 'A 4 KB table page holds 512 eight-byte entries, and 512 = 2^9.'],
          ],
          prereqs: ['Address translation and page tables'],
        },
        {
          title: 'TLBs and effective access time',
          description: 'A TLB caches recent translations so most accesses skip the page-table walk. Effective access time weights hits and misses by the TLB hit ratio; TLB reach is entries × page size, and ASIDs avoid flushing the TLB on every context switch.',
          concepts: ['TLB lookup and reach', 'Effective access time with a TLB', 'ASIDs and context switches', 'Hardware and software TLB refill'],
          quiz: [
            ['TLB 20 ns, memory 100 ns, hit ratio 80%, single-level page table: effective access time?', '0.8 × 120 + 0.2 × 220 = 140 ns.'],
            ['Reach of a 64-entry TLB with 4 KB pages?', '256 KB.'],
            ['How do huge pages help?', 'Each TLB entry covers more memory, so reach rises and TLB misses fall.'],
          ],
          prereqs: ['Multi-level and inverted page tables'],
        },
        {
          title: 'Caches and address translation together',
          description: 'Physically indexed caches must wait for translation; virtually indexed, physically tagged (VIPT) L1 caches look up the set in parallel with the TLB, which avoids aliasing only if the index and offset bits fit inside the page offset.',
          concepts: ['Physically indexed, physically tagged caches', 'Virtually indexed, physically tagged caches', 'Synonyms and homonyms', 'Page size limits on VIPT caches'],
          quiz: [
            ['Largest VIPT cache without aliasing for 4 KB pages and 8 ways?', '32 KB (page size × associativity).'],
            ['What is a synonym?', 'Two virtual addresses that map to the same physical address.'],
            ['Why are purely virtually addressed caches awkward?', 'Synonyms and homonyms force flushes on context switches or need extra hardware.'],
          ],
          prereqs: ['TLBs and effective access time'],
        },
      ],
    },
    {
      title: 'I/O, Interrupts and DMA',
      description: 'How the processor talks to devices, and how data moves without wasting CPU cycles.',
      topics: [
        {
          title: 'I/O addressing and device interfaces',
          description: 'Devices expose status, control and data registers either in the memory address space (memory-mapped I/O, ordinary loads and stores) or in a separate I/O space (port-mapped I/O with instructions such as x86 IN and OUT), connected over buses with arbitration.',
          concepts: ['Memory-mapped I/O', 'Port-mapped I/O', 'Device status and control registers', 'Bus arbitration'],
          quiz: [
            ['Why must memory-mapped device registers bypass the cache?', 'Reads must see the device\'s current state and writes must reach it immediately.'],
            ['Which instructions access x86 I/O ports?', 'IN and OUT.'],
          ],
          prereqs: ['Addressing modes'],
        },
        {
          title: 'Programmed I/O and interrupts',
          description: 'With polling the CPU repeatedly checks a status register, wasting cycles when devices are slow; interrupts let the device signal readiness instead. Vectored interrupts, priority schemes such as daisy chaining, and masking decide which device is served when.',
          concepts: ['Polling and busy waiting', 'Interrupt-driven I/O', 'Vectored interrupts', 'Daisy-chain priority', 'Maskable and non-maskable interrupts'],
          quiz: [
            ['A 1 GHz CPU polls a mouse 30 times a second at 400 cycles per poll. CPU fraction used?', '12,000 cycles per second, about 0.0012%.'],
            ['In a daisy chain, which device has the highest priority?', 'The one closest to the CPU on the acknowledge line.'],
            ['What is a vectored interrupt?', 'The device supplies an identifier that selects the handler address from a vector table.'],
          ],
          prereqs: ['I/O addressing and device interfaces'],
        },
        {
          title: 'Exceptions and precise interrupts',
          description: 'Interrupts come from devices, traps are deliberate (system calls) and faults come from the instruction itself (page fault, divide by zero). The hardware saves the PC and cause and switches to kernel mode, and a pipeline must make the exception precise.',
          concepts: ['Interrupts, traps and faults', 'Saving the PC and cause', 'Precise exceptions in pipelines', 'Returning from an exception'],
          quiz: [
            ['What does a precise exception guarantee?', 'All earlier instructions have completed and none after the faulting one has changed state.'],
            ['After a page fault is handled, which instruction runs next?', 'The faulting instruction, re-executed.'],
            ['Is a system call an interrupt or a trap?', 'A trap: an instruction causes it deliberately.'],
          ],
          prereqs: ['Programmed I/O and interrupts', 'Data hazards and forwarding'],
        },
        {
          title: 'Direct memory access',
          description: 'A DMA controller, given a memory address, a byte count and a direction, moves a block between device and memory by itself and interrupts the CPU once at the end. Burst mode holds the bus for the whole block; cycle stealing takes one bus cycle at a time.',
          concepts: ['DMA controller registers', 'Burst mode transfers', 'Cycle-stealing mode', 'DMA and cache coherence'],
          quiz: [
            ['1,000 DMA blocks per second, each costing 2,000 CPU cycles of setup and completion handling, on a 1 GHz CPU. Overhead?', '2 × 10^6 cycles per second, 0.2% of the CPU.'],
            ['Why can DMA leave stale data in caches?', 'The device writes memory directly, so cached copies must be invalidated or the transfer must be coherent.'],
            ['How many interrupts does a DMA block transfer usually raise?', 'One, at completion.'],
          ],
          prereqs: ['Programmed I/O and interrupts'],
        },
        {
          title: 'Disk access time calculations',
          description: 'Disk access time = seek time + rotational latency + transfer time, where average rotational latency is half a revolution, and capacity = surfaces × tracks × sectors × bytes per sector. Standard GATE and campus numericals.',
          concepts: ['Seek time', 'Average rotational latency', 'Transfer time per sector', 'Disk capacity calculations'],
          quiz: [
            ['Average rotational latency at 7200 RPM?', 'Half of 60/7200 s, about 4.17 ms.'],
            ['16 surfaces, 512 tracks per surface, 64 sectors per track, 512-byte sectors: capacity?', '2^4 × 2^9 × 2^6 × 2^9 = 2^28 bytes = 256 MB.'],
            ['Why does an SSD avoid most of this cost?', 'It has no moving parts, so there is no seek or rotational delay.'],
          ],
          prereqs: ['Direct memory access'],
        },
      ],
    },
    {
      title: 'Multicore and Cache Coherence',
      description: 'Sharing memory between cores: coherence protocols, false sharing and memory ordering.',
      topics: [
        {
          title: 'Parallel architectures',
          description: 'Flynn\'s taxonomy (SISD, SIMD, MISD, MIMD), shared-memory multiprocessors with uniform or non-uniform memory access (UMA, NUMA), multicore chips, and simultaneous multithreading, which shares one core\'s pipeline among hardware threads.',
          concepts: ['Flynn\'s taxonomy', 'UMA versus NUMA', 'Simultaneous multithreading', 'SIMD vector units'],
          quiz: [
            ['Which Flynn class are vector units and GPUs closest to?', 'SIMD; GPUs are often described as SIMT.'],
            ['What is NUMA?', 'Memory attached to different sockets has different access latency depending on which core accesses it.'],
            ['Does SMT duplicate the execution units?', 'No; it duplicates architectural state such as registers and the PC and shares the pipeline.'],
          ],
          prereqs: ['Instruction-level parallelism'],
        },
        {
          title: 'The cache coherence problem',
          description: 'Private caches can hold stale copies of a line after another core writes it. Coherence ensures writes to one location become visible and are seen in the same order by all cores, using snooping on a shared bus or a directory that tracks sharers.',
          concepts: ['Stale copies in private caches', 'Write-invalidate versus write-update', 'Snooping protocols', 'Directory-based coherence'],
          quiz: [
            ['Why do most protocols invalidate rather than update?', 'Repeated writes by one core then cost one invalidation instead of a broadcast per write.'],
            ['Why do large systems use directories instead of snooping?', 'Broadcasting every miss to all cores does not scale; a directory messages only the sharers.'],
          ],
          prereqs: ['Parallel architectures', 'Write policies'],
        },
        {
          title: 'The MESI protocol',
          description: 'MESI tags each line Modified, Exclusive, Shared or Invalid. Exclusive lets a core write a line nobody else holds without a bus transaction; writing a Shared line invalidates the other copies. MOESI and MESIF add states for cache-to-cache sharing.',
          concepts: ['Modified, Exclusive, Shared and Invalid', 'Read-miss and write-miss transitions', 'Silent upgrade from Exclusive', 'MOESI and MESIF variants'],
          quiz: [
            ['A core reads a line no other cache holds. Resulting state?', 'Exclusive.'],
            ['A core writes a line it holds in Shared. What happens?', 'It broadcasts an invalidation; other copies become Invalid and its own becomes Modified.'],
            ['Another core reads a line held Modified elsewhere (plain MESI)?', 'The owner supplies or writes back the data and both copies end in Shared.'],
          ],
          prereqs: ['The cache coherence problem'],
        },
        {
          title: 'False sharing',
          description: 'Coherence works on whole lines, so two cores writing different variables in the same 64-byte line invalidate each other repeatedly, a slowdown with no logical sharing at all. Padding or aligning per-thread data to the line size removes it.',
          concepts: ['Coherence at line granularity', 'Detecting false sharing', 'Padding to cache-line size', 'Coherence misses'],
          quiz: [
            ['Two threads increment counters a[0] and a[1] in the same line. Why is it slow?', 'Each write invalidates the other core\'s copy, so the line ping-pongs between caches.'],
            ['Common fix?', 'Pad or align each counter to its own cache line, often 64 bytes.'],
          ],
          prereqs: ['The MESI protocol'],
        },
        {
          title: 'Memory consistency and atomics',
          description: 'Coherence covers one address; consistency covers ordering across addresses. Sequential consistency is simplest but slow, x86 uses total store order (a later load may pass an earlier store), ARM is weaker, and fences plus atomic read-modify-write instructions restore order.',
          concepts: ['Sequential consistency in hardware', 'Total store order on x86', 'Weak ordering and fences', 'Test-and-set, CAS and LL/SC'],
          quiz: [
            ['Which reordering does x86-TSO allow?', 'A later load may complete before an earlier store to a different address, because of the store buffer.'],
            ['Coherence versus consistency?', 'Coherence orders writes to a single location; consistency defines the order of accesses to different locations.'],
            ['What does compare-and-swap do?', 'Atomically writes a new value only if memory still holds the expected value, reporting success or failure.'],
          ],
          prereqs: ['The MESI protocol'],
        },
      ],
    },
    {
      title: 'Performance Equations',
      description: 'Quantifying performance, and predicting the effect of a change before building it.',
      topics: [
        {
          title: 'The CPU performance equation',
          description: 'CPU time = instruction count × CPI × clock period. The ISA and compiler shape instruction count, the microarchitecture shapes CPI and circuit technology sets the clock, which is why one factor alone, such as GHz or MIPS, can mislead.',
          concepts: ['Instruction count, CPI and clock rate', 'What changes each factor', 'Comparing two machines', 'Pitfalls of MIPS ratings'],
          quiz: [
            ['10^9 instructions, CPI 2, 2 GHz clock: CPU time?', '1 second.'],
            ['Why is MIPS a poor comparison across ISAs?', 'It ignores instruction count: a machine can have high MIPS yet need more instructions.'],
            ['Machine A: 2 GHz, CPI 2. Machine B: 3 GHz, CPI 4. Same program and instruction count: which is faster?', 'A: 1 ns per instruction versus about 1.33 ns for B.'],
          ],
          prereqs: ['Multi-cycle datapath and CPI'],
        },
        {
          title: 'CPI with memory stalls',
          description: 'Effective CPI = base CPI + memory stall cycles per instruction, where stalls = memory accesses per instruction × miss rate × miss penalty. It shows why a faster clock gains less than expected when memory latency in nanoseconds stays fixed.',
          concepts: ['Memory stall cycles per instruction', 'Instruction and data miss contributions', 'Faster clocks and miss penalties'],
          quiz: [
            ['Base CPI 1, 1.3 memory accesses per instruction, 2% miss rate, 100-cycle penalty: CPI?', '1 + 1.3 × 0.02 × 100 = 3.6.'],
            ['The clock rate doubles but memory latency in ns is unchanged. What happens to the miss penalty in cycles?', 'It doubles, so the overall speedup is well below 2.'],
          ],
          prereqs: ['The CPU performance equation', 'Average memory access time'],
        },
        {
          title: 'Amdahl\'s law',
          description: 'Speedup = 1 / ((1 − f) + f/s) when a fraction f of execution time is sped up by s, so the untouched part caps the gain at 1/(1 − f). Gustafson\'s law instead grows the problem with the number of processors.',
          concepts: ['Amdahl\'s law formula', 'The serial-fraction ceiling', 'Gustafson\'s scaled speedup', 'Choosing what to optimise'],
          quiz: [
            ['80% of a program parallelises perfectly over 4 cores. Speedup?', '1 / (0.2 + 0.8/4) = 2.5.'],
            ['Maximum speedup if 90% is parallelisable?', '10.'],
            ['Making 40% of the run time 2× faster gives what speedup?', '1 / (0.6 + 0.2) = 1.25.'],
          ],
          prereqs: ['The CPU performance equation'],
        },
        {
          title: 'Benchmarks, averages and power',
          description: 'SPEC reports the geometric mean of speed ratios; arithmetic means suit times and harmonic means suit rates. Dynamic power proportional to activity × capacitance × V² × f explains the power wall that ended frequency scaling and pushed designs to multicore.',
          concepts: ['SPEC benchmark ratios', 'Arithmetic, harmonic and geometric means', 'Dynamic power and the power wall', 'Energy versus power'],
          quiz: [
            ['Which mean is used for normalised ratios such as SPEC scores?', 'The geometric mean.'],
            ['Dynamic power formula?', 'P ≈ α · C · V² · f (activity factor, capacitance, voltage squared, frequency).'],
            ['Two equal-distance legs at 30 and 60 km/h: average speed?', '40 km/h, the harmonic mean.'],
          ],
          prereqs: ['The CPU performance equation'],
        },
      ],
    },
    {
      title: 'Interview and GATE Preparation',
      description: 'Turning the formulas into fast, reliable answers for GATE, campus tests and interviews.',
      style: 'reading',
      topics: [
        {
          title: 'Numeric problem-solving habits',
          description: 'Most COA marks are lost on units rather than concepts: KB as 2^10 for sizes versus 10^3 for rates, bits versus bytes, word versus byte addressing. Writing the formula first and sanity-checking magnitudes catches most errors.',
          concepts: ['Powers of two and unit prefixes', 'Byte versus word addressing', 'Formula before numbers', 'Sanity-checking magnitudes'],
          quiz: [
            ['Address bits for 64 MB of byte-addressable memory?', '26.'],
            ['Cycle time of a 2.5 GHz clock?', '0.4 ns.'],
            ['Address bits for 64 MB with 4-byte word addressing?', '24.'],
          ],
          prereqs: ['Cache organisation and address fields'],
        },
        {
          title: 'Mixed GATE problem sets',
          description: 'Timed sets that combine topics the way exams do: a pipeline with branch penalties and cache misses, a cache trace followed by AMAT, a TLB plus page-table effective access time, and IEEE 754 or Booth tracing.',
          concepts: ['Pipeline plus cache problems', 'Cache traces followed by AMAT', 'Combined TLB and cache questions', 'Previous-year question patterns'],
          quiz: [
            ['In a combined question, where do cache misses enter the pipeline CPI?', 'As extra stall cycles per instruction: accesses per instruction × miss rate × penalty.'],
            ['Two-level page table with a TLB: memory accesses on a TLB miss with no other caching, including the data access?', '3.'],
          ],
          prereqs: ['Pipeline performance with stalls', 'CPI with memory stalls', 'TLBs and effective access time'],
        },
        {
          title: 'Conceptual interview questions',
          description: 'Questions interviewers use to check understanding: what happens when an instruction executes, why two\'s complement, why pipelining improves throughput but not latency, why caches work at all, and coherence versus consistency.',
          concepts: ['Walking through instruction execution', 'Why two\'s complement won', 'Explaining caches simply', 'Throughput and latency questions'],
          quiz: [
            ['Why is two\'s complement used for signed integers?', 'It has one zero, and the same adder handles signed and unsigned addition and subtraction.'],
            ['Why do caches work at all?', 'Programs show temporal and spatial locality, so a small fast memory captures most accesses.'],
          ],
          prereqs: ['Pipelining fundamentals', 'Locality and the memory hierarchy'],
        },
        {
          title: 'Performance-aware coding questions',
          description: 'Hardware questions asked in coding rounds: why row-major traversal of a C array is faster, how struct layout and padding affect cache use, why sorting data can speed up a branchy loop, and how false sharing slows multithreaded counters.',
          concepts: ['Row-major versus column-major traversal', 'Struct-of-arrays layouts', 'Branch-predictable loops', 'Measuring with hardware counters'],
          quiz: [
            ['Why is summing a C 2D array row by row faster than column by column?', 'C stores arrays row-major, so row order touches consecutive addresses and uses each cache line fully.'],
            ['Why can a branchy loop run faster on sorted data?', 'The branch becomes predictable, so mispredictions mostly disappear.'],
            ['Which Linux tool reads hardware performance counters?', 'perf, for example perf stat.'],
          ],
          prereqs: ['False sharing', 'Branch prediction'],
        },
      ],
    },
  ],
})
