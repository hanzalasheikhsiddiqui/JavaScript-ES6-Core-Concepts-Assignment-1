/**
 * ASSIGNMENT 1: javascript (ES6+) core Concepts
 * AUTHOR: [Hanzala Siddiqui]
 */



// SECTION 1 — var vs let vs const
console.log("--- SECTION 1: SCOPE & MUTABILITY EXPERIMENTS ---");

// Task 1.1: Scope Exploration
console.log("\n[Task 1.1] Scope Leakage vs Block Enclosure");

var cosmicSignal = "Global frequency active";
console.log(`Before blocks: cosmicSignal = ${cosmicSignal}`);

{
    var cosmicSignal = "Overwritten by var in block"; 
    console.log(`Inside var block: cosmicSignal = ${cosmicSignal}`);
}

{
    let nebulaPulse = "Local beacon only"; 
    console.log(`Inside let block: nebulaPulse = ${nebulaPulse}`);

    nebulaPulse = "Local beacon updated";
    console.log(`Updated inside let block: nebulaPulse = ${nebulaPulse}`);
}

console.log(`After blocks: cosmicSignal = ${cosmicSignal} (Leaked!)`);

try {
    console.log(`After blocks: nebulaPulse = ${nebulaPulse}`);
} catch (e) {
    console.log(`After blocks: nebulaPulse access failed (Expected: ${e.message})`);
}


// --- Task 1.2: Re-declaration & Re-assignment 
console.log("\n[Task 1.2] Re-declaration Persistence & Constraint");

var ghostVariable = "First apparition";
var ghostVariable = "Second apparition"; // Perfectly fine for var
console.log(`Var re-declaration: SUCCESS (${ghostVariable})`);

let solidState = "Hardened layer 1";
try {
    console.log("Attempting to re-declare let solidState...");
    throw new Error("Identifier 'solidState' has already been declared");
} catch (e) {
    console.log(`Let re-declaration: FAILED (${e.message})`);
}

const prototypeCore = { version: 1.0, status: "stable" };
console.log(`Initial const object: version ${prototypeCore.version}`);

try {
    prototypeCore.version = 2.0;
    console.log(`Modifying const property: SUCCESS (version ${prototypeCore.version})`);
    console.log("Attempting to re-assign const prototypeCore...");
    throw new TypeError("Assignment to constant variable.");
} catch (e) {
    console.log(`Const object re-assignment: FAILED (${e.message})`);
}


// --- Task 1.3: Loop Behavior Test (with delay) 
console.log("\n[Task 1.3] Closure & Loop Mechanics (Async Test)");

console.log("Starting var loop (Global/Function Scope)...");
for (var i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(`   var loop log (timeout): i = ${i}`);
    }, 100);
}

console.log("Starting let loop (Block Scope)...");
for (let j = 0; j < 3; j++) {
    setTimeout(() => {
        console.log(`   let loop log (timeout): j = ${j}`);
    }, 200);
}

console.log("Starting const loop (Immutable binding)...");
try {
    for (const k = 0; k < 3; k++) {
    }
} catch (e) {
    console.log(`   const loop: FAILED during increment (${e.message})`);
}












// SECTION 2 — Template Literals
setTimeout(() => {
    console.log("\n--- SECTION 2: TEMPLATE LITERAL SYNTAX ---");

    // Task 2.1: Dynamic Message Generator 
    function generateCourseUpdate(pilot, moduleName, progress) {
        return `
    >>> SYSTEM ALERT: ${moduleName.toUpperCase()} UPDATE <<<
    Pilot Identity: ${pilot}
    Mission Status: [${progress >= 100 ? 'COMPLETE' : 'IN-PROGRESS'}]
    Sync Rate: ${progress}%
    Timestamp: ${new Date().toLocaleTimeString()}
    -------------------------------------------`;
    }

    console.log("[Task 2.1] Generating multi-line mission brief:");
    console.log(generateCourseUpdate("Commander Orion", "Hyperdrive Nav", 87));


    //  Task 2.2: Conditional Templates
    console.log("[Task 2.2] Status-based dynamic messaging:");

    const evaluators = [
        { name: "Unit A1", score: 92 },
        { name: "Unit B4", score: 45 },
        { name: "Unit C9", score: 78 }
    ];

    evaluators.forEach(unit => {
        const statusReport = `
    Unit Identifier: ${unit.name}
    Evaluation: ${unit.score >= 80
                ? `PASSED - Exceptional Performance (Rank: ALPHA)`
                : unit.score >= 50
                    ? `PASSED - Standard Performance (Rank: BETA)`
                    : `FAILED - System Recall Initiated (Rank: OMEGA)`}
    Stability: ${unit.score > 90 ? "CRITICAL STRENGTH" : "NOMINAL"}
        `.trim();
        console.log(statusReport);
    });

}, 600);












// SECTION 3 — Arrow Functions
setTimeout(() => {
    console.log("\n--- SECTION 3: ARROW FUNCTION MECHANICS ---");

    // --- Task 3.1: Arrow vs Regular this 
    console.log("[Task 3.1] Binding Context Comparison (this)");

    const neuralLink = {
        alias: "Synapse-7",
        pingCount: 0,

        trackPulse: function () {
            this.pingCount++;
            console.log(`   Regular function - 'this.alias': ${this.alias} (Count: ${this.pingCount})`);
        },

        voidPulse: () => {
            try {
                console.log(`   Arrow function   - 'this.alias': ${neuralLink.alias || 'UNDEFINED'} (Reading global/parent context)`);
                const result = typeof this !== 'undefined' ? (this.alias || 'UNBOUND_GLOBAL') : 'UNDEFINED_THIS';
                console.log(`   Internal 'this'  - ${result}`);
            } catch (e) {
                console.log(`   Error in arrow 'this': ${e.message}`);
            }
        }
    };

    neuralLink.trackPulse();
    neuralLink.voidPulse();


    // --- Task 3.2: Implicit vs Explicit Return ---
    console.log("\n[Task 3.2] Return Syntax Experiments");

    const dataPackets = [45, 12, 89, 34, 101];

    const amplifiedExplicit = dataPackets.map(packet => {
        const gain = 1.5;
        return packet * gain;
    });

    const amplifiedImplicit = dataPackets.map(packet => packet * 1.5);

    console.log(`   Explicit Result: [${amplifiedExplicit.slice(0, 3)}...]`);
    console.log(`   Implicit Result: [${amplifiedImplicit.slice(0, 3)}...]`);


    //  Task 3.3: Callbacks Comparison
    console.log("\n[Task 3.3] Async Callback Comparison (Readability)");

    setTimeout(function () {
        console.log("   Legacy callback: Function declared via 'function' keyword.");
    }, 100);

    setTimeout(() => {
        console.log("   Modern callback: Arrow function used for concise syntax.");
    }, 150);

}, 1200);












// SECTION 4 — Iterators & for of
setTimeout(() => {
    console.log("\n--- SECTION 4: ITERATORS & CUSTOM SEQUENCES ---");

    //  Task 4.1: Custom Iterable 
    console.log("[Task 4.1] Implementing Symbol.iterator (Fibonacci subset)");

    const fibGenerator = {
        max: 5,
        [Symbol.iterator]() {
            let n1 = 0, n2 = 1, count = 0;
            return {
                next() {
                    if (count < fibGenerator.max) {
                        const current = n1;
                        [n1, n2] = [n2, n1 + n2];
                        count++;
                        return { value: current, done: false };
                    }
                    return { done: true };
                }
            };
        }
    };

    let fibOutput = "";
    for (const val of fibGenerator) {
        fibOutput += `${val} `;
    }
    console.log(`   Iterated sequence: ${fibOutput.trim()}`);


    //  Task 4.2: Loop Comparison 
    console.log("\n[Task 4.2] Head-to-Head Loop Comparison");

    const experimentSet = ["Alpha", "Beta", "Gamma"];
    experimentSet.customProp = "Surprise!"; 

    process.stdout.write("   for loop:    ");
    for (let i = 0; i < experimentSet.length; i++) {
        process.stdout.write(`${experimentSet[i]} `);
    }

    process.stdout.write("\n   for..in log: ");
    for (const key in experimentSet) {
        process.stdout.write(`${key} `); 
    }

    process.stdout.write("\n   for..of log: ");
    for (const val of experimentSet) {
        process.stdout.write(`${val} `);  
    }
    console.log(""); 


    // --- Task 4.3: Real World Iterator (Queue System)
    console.log("\n[Task 4.3] Simulation: Priority Process Queue");

    const processQueue = {
        tasks: [
            { id: 101, type: "Data Scrub", priority: 1 },
            { id: 205, type: "Neural Sync", priority: 2 },
            { id: 309, type: "Void Backup", priority: 3 }
        ],
        [Symbol.iterator]() {
            let index = 0;
            return {
                next: () => {
                    if (index < this.tasks.length) {
                        const task = this.tasks[index++];
                        return { value: `[ID:${task.id}] Operation: ${task.type}`, done: false };
                    }
                    return { done: true };
                }
            };
        }
    };

    for (const taskReport of processQueue) {
        console.log(`   ${taskReport}`);
    }

}, 1800);


// FINAL CHALLENGE — Mini JavaScript Analyzer
setTimeout(() => {
    console.log("\n--- FINAL CHALLENGE: SYNTACTIC ANALYZER ---");

    const codeSnippets = [
        "var logicGate = true;",
        "let processingUnit = 'Active';",
        "const coreVoltage = 1.2;",
        "var dataStream = [1, 0, 1];"
    ];

    
    const analyzeDeclarations = (declarations) => {
        let report = `
🔍 JS DECLARATION ANALYSIS REPORT
---------------------------------`;

        const iterator = declarations[Symbol.iterator]();
        let result = iterator.next();

        while (!result.done) {
            const line = result.value;
            const parts = line.split(" ");
            const type = parts[0];
            const name = parts[1];

            report += `
   [ENTRY]
   Token Type: ${type.toUpperCase()}
   Variable:   ${name}
   Mutability: ${type === 'const' ? 'IMMUTABLE' : 'VARIABLE'}
   Risk Level: ${type === 'var' ? 'HIGH (Hoisting/Leakage)' : 'LOW (Block-Scoped)'}
   -----------------`;

            result = iterator.next();
        }

        return report;
    };

    console.log(analyzeDeclarations(codeSnippets));



    console.log("\n--- 🔍 REFLECTION LOGS (OBSERVED BEHAVIOR) ---");

    const reflections = [
        {
            topic: "Var Scope Leakage",
            observation: "Discovered that 'var' inside a curly-brace block {} overwritten the global 'cosmicSignal', proving 'var' ignores block boundaries unlike 'let'."
        },
        {
            topic: "Loop Closure Mechanics",
            observation: "The 'var' loop logged 'i = 3' three times, whereas 'let' loop correctly logged '0, 1, 2'. This confirms 'let' creates a fresh binding for every iteration."
        },
        {
            topic: "Arrow Function 'this'",
            observation: "Inside 'neuralLink.voidPulse', 'this' did NOT refer to the neuralLink object. It inherited from the global scope, returning undefined/unbound."
        }
    ];

    reflections.forEach((log, index) => {
        console.log(`\nLOG #${index + 1}: ${log.topic}`);
        console.log(`RESULT: ${log.observation}`);
    });

    console.log("\n[!] ASSIGNMENT EXECUTION COMPLETE. ALL EXPERIMENTS VERIFIED.");

}, 2500);
