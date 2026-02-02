// ============ CIPHER FUNCTIONS ============

// Caesar Cipher
function caesarCipher(text, shift, decode = false) {
    shift = decode ? -shift : shift;
    let result = "";
    for (let char of text) {
        if (char >= 'a' && char <= 'z') {
            result += String.fromCharCode(((char.charCodeAt(0) - 97 + shift + 26) % 26) + 97);
        } else if (char >= 'A' && char <= 'Z') {
            result += String.fromCharCode(((char.charCodeAt(0) - 65 + shift + 26) % 26) + 65);
        } else {
            result += char;
        }
    }
    return result;
}

// Atbash Cipher (same for encode/decode)
function atbashCipher(text) {
    let result = "";
    for (let char of text) {
        if (char >= 'a' && char <= 'z') {
            result += String.fromCharCode(122 - (char.charCodeAt(0) - 97));
        } else if (char >= 'A' && char <= 'Z') {
            result += String.fromCharCode(90 - (char.charCodeAt(0) - 65));
        } else {
            result += char;
        }
    }
    return result;
}

// ROT13
function rot13Cipher(text) {
    return caesarCipher(text, 13);
}

// Affine Cipher
function affineCipher(text, a = 5, b = 8, decode = false) {
    let result = "";
    const modInverse = (a, m) => {
        for (let x = 1; x < m; x++) {
            if ((a * x) % m === 1) return x;
        }
        return 1;
    };
    
    const aInv = modInverse(a, 26);
    
    for (let char of text) {
        if (char >= 'a' && char <= 'z') {
            let x = char.charCodeAt(0) - 97;
            let y = decode ? (aInv * (x - b + 26)) % 26 : (a * x + b) % 26;
            result += String.fromCharCode(y + 97);
        } else if (char >= 'A' && char <= 'Z') {
            let x = char.charCodeAt(0) - 65;
            let y = decode ? (aInv * (x - b + 26)) % 26 : (a * x + b) % 26;
            result += String.fromCharCode(y + 65);
        } else {
            result += char;
        }
    }
    return result;
}

// Reverse Text
function reverseText(text) {
    return text.split('').reverse().join('');
}

// Rail Fence Cipher
function railFenceCipher(text, rails = 3, decode = false) {
    if (rails < 2) return text;
    
    if (!decode) {
        const fence = Array.from({ length: rails }, () => []);
        let rail = 0, direction = 1;
        
        for (let char of text) {
            fence[rail].push(char);
            rail += direction;
            if (rail === 0 || rail === rails - 1) direction = -direction;
        }
        
        return fence.flat().join('');
    } else {
        const fence = Array.from({ length: rails }, () => []);
        let rail = 0, direction = 1;
        const positions = [];
        
        for (let i = 0; i < text.length; i++) {
            positions.push(rail);
            rail += direction;
            if (rail === 0 || rail === rails - 1) direction = -direction;
        }
        
        let index = 0;
        for (let r = 0; r < rails; r++) {
            for (let i = 0; i < positions.length; i++) {
                if (positions[i] === r) {
                    fence[r].push(text[index++]);
                }
            }
        }
        
        let result = "";
        rail = 0;
        direction = 1;
        const pointers = Array(rails).fill(0);
        
        for (let i = 0; i < text.length; i++) {
            result += fence[rail][pointers[rail]++];
            rail += direction;
            if (rail === 0 || rail === rails - 1) direction = -direction;
        }
        
        return result;
    }
}

// Morse Code
const MORSE_CODE = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.',
    'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---',
    'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---',
    'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-',
    'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--',
    'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....', '6': '-....',
    '7': '--...', '8': '---..', '9': '----.'
};

const MORSE_DECODE = Object.fromEntries(
    Object.entries(MORSE_CODE).map(([k, v]) => [v, k])
);

function morseEncode(text) {
    return text.toUpperCase()
        .split('')
        .map(char => MORSE_CODE[char] || char)
        .join(' ');
}

function morseDecode(text) {
    return text.split(' ')
        .map(code => MORSE_DECODE[code] || code)
        .join('');
}

// Vigenère Cipher
function vigenereCipher(text, key, decode = false) {
    if (!key) return text;
    key = key.toUpperCase();
    let result = "";
    let keyIndex = 0;
    
    for (let char of text) {
        if (char >= 'a' && char <= 'z') {
            const shift = key.charCodeAt(keyIndex % key.length) - 65;
            result += caesarCipher(char, decode ? -shift : shift);
            keyIndex++;
        } else if (char >= 'A' && char <= 'Z') {
            const shift = key.charCodeAt(keyIndex % key.length) - 65;
            result += caesarCipher(char, decode ? -shift : shift);
            keyIndex++;
        } else {
            result += char;
        }
    }
    return result;
}

// Binary
function binaryEncode(text) {
    return text.split('')
        .map(char => char.charCodeAt(0).toString(2).padStart(8, '0'))
        .join(' ');
}

function binaryDecode(text) {
    return text.split(' ')
        .map(bin => String.fromCharCode(parseInt(bin, 2)))
        .join('');
}

// Base64
function base64Encode(text) {
    return btoa(text);
}

function base64Decode(text) {
    try {
        return atob(text);
    } catch (e) {
        return "Invalid Base64 input";
    }
}

// ============ UI FUNCTIONS ============

// Tab Switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;
        
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.querySelector(`.tab-content[data-tab="${targetTab}"]`).classList.add('active');
    });
});

// Update shift/key field visibility
function updateKeyField(cipherType, isEncrypt = false) {
    const container = isEncrypt ? 
        document.getElementById("encryptShiftContainer") : 
        document.getElementById("shiftContainer");
    const input = isEncrypt ? 
        document.getElementById("encryptShift") : 
        document.getElementById("shift");
    const label = container.querySelector('label');
    
    const needsKey = ['caesar', 'vigenere', 'railfence', 'affine'].includes(cipherType);
    
    if (needsKey) {
        container.style.display = "flex";
        if (cipherType === 'vigenere') {
            label.textContent = "Keyword";
            input.placeholder = "KEY";
            input.value = "KEY";
        } else if (cipherType === 'railfence') {
            label.textContent = "Rails";
            input.placeholder = "3";
            input.value = "3";
        } else if (cipherType === 'affine') {
            label.textContent = "Keys (a,b)";
            input.placeholder = "5,8";
            input.value = "5,8";
        } else {
            label.textContent = "Shift";
            input.placeholder = "3";
            input.value = "3";
        }
    } else {
        container.style.display = "none";
    }
}

document.getElementById("cipherType").addEventListener("change", (e) => {
    updateKeyField(e.target.value, false);
});

document.getElementById("encryptCipherType").addEventListener("change", (e) => {
    updateKeyField(e.target.value, true);
});

// DECRYPT Function
document.getElementById("decode").addEventListener("click", () => {
    const input = document.getElementById("text").value;
    const cipherType = document.getElementById("cipherType").value;
    const key = document.getElementById("shift").value;
    let output = "";

    try {
        switch(cipherType) {
            case "caesar":
                output = caesarCipher(input, parseInt(key) || 3, true);
                break;
            case "atbash":
                output = atbashCipher(input);
                break;
            case "rot13":
                output = rot13Cipher(input);
                break;
            case "affine":
                const [a, b] = key.split(',').map(x => parseInt(x.trim()));
                output = affineCipher(input, a || 5, b || 8, true);
                break;
            case "reverse":
                output = reverseText(input);
                break;
            case "railfence":
                output = railFenceCipher(input, parseInt(key) || 3, true);
                break;
            case "morse":
                output = morseDecode(input);
                break;
            case "vigenere":
                output = vigenereCipher(input, key || "KEY", true);
                break;
            case "binary":
                output = binaryDecode(input);
                break;
            case "base64":
                output = base64Decode(input);
                break;
            default:
                output = "Invalid cipher type";
        }
    } catch (error) {
        output = "Error: " + error.message;
    }

    document.getElementById("output").innerText = output || "No output generated";
});

// ENCRYPT Function
document.getElementById("encode").addEventListener("click", () => {
    const input = document.getElementById("encryptText").value;
    const cipherType = document.getElementById("encryptCipherType").value;
    const key = document.getElementById("encryptShift").value;
    let output = "";

    try {
        switch(cipherType) {
            case "caesar":
                output = caesarCipher(input, parseInt(key) || 3, false);
                break;
            case "atbash":
                output = atbashCipher(input);
                break;
            case "rot13":
                output = rot13Cipher(input);
                break;
            case "affine":
                const [a, b] = key.split(',').map(x => parseInt(x.trim()));
                output = affineCipher(input, a || 5, b || 8, false);
                break;
            case "reverse":
                output = reverseText(input);
                break;
            case "railfence":
                output = railFenceCipher(input, parseInt(key) || 3, false);
                break;
            case "morse":
                output = morseEncode(input);
                break;
            case "vigenere":
                output = vigenereCipher(input, key || "KEY", false);
                break;
            case "binary":
                output = binaryEncode(input);
                break;
            case "base64":
                output = base64Encode(input);
                break;
            default:
                output = "Invalid cipher type";
        }
    } catch (error) {
        output = "Error: " + error.message;
    }

    document.getElementById("encryptOutput").innerText = output || "No output generated";
});

// Initialize
updateKeyField('caesar', false);
updateKeyField('caesar', true);

// ============ BLOG SYSTEM ============

const blogContent = {
    substitution: {
        date: "Feb 01, 2026",
        title: "The Evolution of Substitution Ciphers",
        content: `
            <p>Substitution ciphers have been the backbone of cryptography for thousands of years. From Julius Caesar's simple shift cipher to the sophisticated polyalphabetic systems of the Renaissance, these ciphers have protected military secrets, diplomatic communications, and personal correspondence throughout history.</p>
            
            <h2>The Caesar Cipher: Ancient Beginnings</h2>
            <p>The story begins with Julius Caesar, who used a simple substitution cipher to protect his military communications around 50 BCE. By shifting each letter three positions forward in the alphabet, Caesar created one of the earliest documented encryption methods. While primitive by modern standards, it was effective against an illiterate enemy.</p>
            
            <h2>Medieval Advances</h2>
            <p>During the Middle Ages, cryptographers began to recognize the weakness of simple substitution ciphers to frequency analysis. This led to innovations like the Atbash cipher and various keyword-based substitutions used by scholars and alchemists to protect their work.</p>
            
            <h2>The Polyalphabetic Revolution</h2>
            <p>The 16th century brought a breakthrough with the Vigenère cipher, which used multiple Caesar ciphers based on a keyword. This polyalphabetic approach resisted frequency analysis for centuries and earned the nickname "le chiffre indéchiffrable" (the indecipherable cipher).</p>
            
            <h3>Key Innovations:</h3>
            <ul>
                <li><strong>Monoalphabetic to Polyalphabetic:</strong> Moving from single to multiple substitution alphabets</li>
                <li><strong>Keyword Systems:</strong> Using memorable words instead of random keys</li>
                <li><strong>Mathematical Foundations:</strong> Introducing modular arithmetic (Affine cipher)</li>
            </ul>
            
            <h2>Modern Legacy</h2>
            <p>While modern cryptography has moved far beyond classical substitution ciphers, their principles remain foundational. Understanding these ciphers helps us appreciate the mathematical elegance of modern encryption and the cat-and-mouse game between cryptographers and cryptanalysts.</p>
        `
    },
    vigenere: {
        date: "Jan 28, 2026",
        title: "Vigenère: The Unbreakable Cipher?",
        content: `
            <p>For over 300 years, the Vigenère cipher was considered unbreakable. Invented by Giovan Battista Bellaso in 1553 and later misattributed to Blaise de Vigenère, this cipher represented a quantum leap in cryptographic security.</p>
            
            <h2>How Vigenère Works</h2>
            <p>Unlike simple substitution ciphers, Vigenère uses a keyword to determine multiple Caesar shifts. Each letter of the keyword determines the shift for the corresponding plaintext letter, cycling through the keyword as needed.</p>
            
            <h3>Example:</h3>
            <p>Plaintext: <code>HELLO</code><br>
            Keyword: <code>KEY</code><br>
            Encrypted: <code>RIJVS</code></p>
            
            <h2>The Weakness Discovered</h2>
            <p>In the 1800s, Charles Babbage and Friedrich Kasiski independently discovered methods to break the Vigenère cipher. The key insight was that repeating patterns in the ciphertext could reveal the keyword length.</p>
            
            <h3>The Kasiski Examination:</h3>
            <ol>
                <li>Find repeated sequences in the ciphertext</li>
                <li>Measure distances between repetitions</li>
                <li>Calculate the GCD to determine keyword length</li>
                <li>Use frequency analysis on each shift position</li>
            </ol>
            
            <h2>Modern Perspective</h2>
            <p>While Vigenère is no longer secure, it taught cryptographers important lessons about key management and the dangers of pattern repetition. These lessons directly influenced the development of one-time pads and modern stream ciphers.</p>
        `
    },
    history: {
        date: "Jan 22, 2026",
        title: "History of Cryptography",
        content: `
            <p>Cryptography has been an essential tool for secrecy and security for over 4,000 years. From ancient Egyptian hieroglyphs to modern quantum encryption, the art and science of secret writing has shaped history in profound ways.</p>
            
            <h2>Ancient Cryptography (3000 BCE - 500 CE)</h2>
            <p>The earliest known use of cryptography dates back to ancient Egypt, where non-standard hieroglyphs were used in tomb inscriptions. The Greeks developed devices like the scytale for military communications, while Julius Caesar's cipher became famous for its simplicity and effectiveness.</p>
            
            <h2>Medieval & Renaissance (500 - 1800)</h2>
            <p>Arab mathematicians made significant contributions to cryptanalysis, with Al-Kindi's frequency analysis treatise (9th century) providing the first systematic method to break substitution ciphers. This led to more sophisticated ciphers like the Vigenère in the 1500s.</p>
            
            <h2>The Machine Age (1800 - 1945)</h2>
            <p>The invention of telegraphy and radio created new demands for cryptography. World War I saw widespread use of codebooks and ciphers. The Enigma machine, used by Nazi Germany in WWII, represented the pinnacle of mechanical encryption and its breaking at Bletchley Park changed the course of history.</p>
            
            <h2>Digital Revolution (1945 - 2000)</h2>
            <p>The development of computers transformed cryptography into a mathematical science. Key milestones include:</p>
            <ul>
                <li><strong>1976:</strong> Public-key cryptography invented (Diffie-Hellman)</li>
                <li><strong>1977:</strong> RSA algorithm published</li>
                <li><strong>1997:</strong> AES competition begins</li>
            </ul>
            
            <h2>Modern Era (2000 - Present)</h2>
            <p>Today's cryptography powers everything from online banking to secure messaging. Quantum computing threatens current systems while promising new forms of unbreakable encryption through quantum key distribution.</p>
        `
    },
    classical: {
        date: "Jan 18, 2026",
        title: "Why Classical Ciphers Still Matter",
        content: `
            <p>In an age of AES-256 and RSA encryption, why should we care about classical ciphers like Caesar and Vigenère? The answer lies not in their practical security, but in the foundational concepts they teach.</p>
            
            <h2>Educational Value</h2>
            <p>Classical ciphers are the perfect introduction to cryptography. They're simple enough to understand without advanced mathematics, yet complex enough to demonstrate core principles:</p>
            
            <ul>
                <li><strong>Confidentiality:</strong> Keeping information secret</li>
                <li><strong>Key Management:</strong> How keys are chosen and shared</li>
                <li><strong>Cryptanalysis:</strong> How ciphers can be broken</li>
                <li><strong>Security Through Obscurity:</strong> Why it fails</li>
            </ul>
            
            <h2>Mathematical Foundations</h2>
            <p>Many classical ciphers introduce mathematical concepts used in modern cryptography:</p>
            
            <h3>Affine Cipher:</h3>
            <p>Teaches modular arithmetic and the importance of mathematical properties (like coprimality) in encryption.</p>
            
            <h3>Vigenère Cipher:</h3>
            <p>Demonstrates polyalphabetic substitution and the concept of key streams, foundational to modern stream ciphers.</p>
            
            <h2>Historical Context</h2>
            <p>Understanding classical ciphers helps us appreciate how cryptography evolved. Each breakthrough and weakness led to innovations that shaped modern systems. The Enigma machine's breaking showed the importance of key length and randomness. Vigenère's fall to frequency analysis emphasized the need for perfect secrecy.</p>
            
            <h2>Practical Applications</h2>
            <p>While not secure for serious use, classical ciphers still have applications:</p>
            <ul>
                <li>Educational tools and puzzles</li>
                <li>Understanding legacy systems</li>
                <li>Geocaching and puzzle hunts</li>
                <li>Introduction to programming and algorithms</li>
            </ul>
        `
    },
    morse: {
        date: "Jan 12, 2026",
        title: "Morse Code in the Digital Age",
        content: `
            <p>Invented by Samuel Morse in the 1830s for use with the electric telegraph, Morse code has shown remarkable resilience. Despite being nearly 200 years old, it continues to find applications in our modern, digital world.</p>
            
            <h2>The Basics</h2>
            <p>Morse code represents letters and numbers as sequences of short signals (dots) and long signals (dashes). Its elegance lies in its simplicity and the fact that it can be transmitted through almost any medium that can be turned on and off.</p>
            
            <h2>Modern Applications</h2>
            
            <h3>Aviation</h3>
            <p>Aircraft navigation beacons still transmit their identification in Morse code. Pilots learn basic Morse to verify beacon identity, even though most modern aircraft have automated systems.</p>
            
            <h3>Amateur Radio</h3>
            <p>Ham radio operators continue to use Morse code (CW - Continuous Wave) because it:</p>
            <ul>
                <li>Requires less bandwidth than voice</li>
                <li>Penetrates noise better than other modes</li>
                <li>Works with minimal equipment</li>
                <li>Achieves greater range with less power</li>
            </ul>
            
            <h3>Accessibility</h3>
            <p>Morse code provides communication options for people with disabilities. Single-switch inputs can be used to type Morse code, enabling communication for those with limited mobility.</p>
            
            <h3>Emergency Signaling</h3>
            <p>The SOS signal (··· ─── ···) remains universally recognized. Flashlights, horns, and even eye blinks can transmit it when other communication is impossible.</p>
            
            <h2>Digital Integration</h2>
            <p>Modern technology has embraced Morse code in unexpected ways:</p>
            <ul>
                <li><strong>Google's Gboard:</strong> Includes Morse code input</li>
                <li><strong>Smartwatches:</strong> Some support Morse code for discrete messaging</li>
                <li><strong>Learning Apps:</strong> Gamified Morse code training</li>
            </ul>
            
            <h2>The Future</h2>
            <p>As long as humans need efficient, resilient communication methods, Morse code will remain relevant. Its simplicity is its strength - no complex protocols, no encryption overhead, just dots and dashes that can save lives.</p>
        `
    },
    frequency: {
        date: "Jan 08, 2026",
        title: "Breaking Caesar: Frequency Analysis",
        content: `
            <p>The Caesar cipher seems secure at first glance - without knowing the shift value, there are 25 possible decryptions to check. But a simple statistical technique called frequency analysis can break it in seconds.</p>
            
            <h2>How It Works</h2>
            <p>Every language has characteristic letter frequencies. In English, 'E' appears most often (about 12.7% of letters), followed by 'T', 'A', 'O', 'I', 'N', 'S', 'H', 'R'. These patterns persist even after encryption with a Caesar cipher.</p>
            
            <h3>The Process:</h3>
            <ol>
                <li><strong>Count letter frequencies</strong> in the ciphertext</li>
                <li><strong>Identify the most common letter</strong> - likely represents 'E'</li>
                <li><strong>Calculate the shift</strong> between the most common letter and 'E'</li>
                <li><strong>Decrypt using that shift</strong> and verify readability</li>
            </ol>
            
            <h2>Example</h2>
            <p>Ciphertext: <code>KHOOR ZRUOG</code></p>
            <p>Most common letter: <code>K</code> (appears twice)<br>
            Expected: <code>E</code><br>
            Shift: K is 6 positions after E, so shift = 6<br>
            Wait, let's try shift = 3 (common Caesar shift)<br>
            Result: <code>HELLO WORLD</code> ✓</p>
            
            <h2>Why It Works</h2>
            <p>The Caesar cipher is a <strong>monoalphabetic substitution</strong> - each letter always maps to the same letter. This preserves frequency patterns. Even with random text, statistical patterns emerge quickly in messages longer than a few sentences.</p>
            
            <h2>Defense</h2>
            <p>To resist frequency analysis, ciphers must:</p>
            <ul>
                <li>Use <strong>polyalphabetic substitution</strong> (like Vigenère)</li>
                <li>Employ <strong>transposition</strong> to scramble patterns</li>
                <li>Use <strong>homophonic substitution</strong> where common letters have multiple representations</li>
                <li>Add <strong>null characters</strong> to obscure frequencies</li>
            </ul>
            
            <h2>Historical Impact</h2>
            <p>Frequency analysis, first documented by Arab mathematician Al-Kindi in the 9th century, fundamentally changed cryptography. It proved that secrecy alone wasn't enough - ciphers needed mathematical strength. This realization drove centuries of innovation in cipher design.</p>
        `
    },
    transposition: {
        date: "Jan 03, 2026",
        title: "Transposition vs Substitution",
        content: `
            <p>Cryptographic ciphers fall into two fundamental categories: substitution and transposition. Understanding the difference is crucial for grasping how encryption works and how ciphers can be combined for greater security.</p>
            
            <h2>Substitution Ciphers</h2>
            <p><strong>Replace</strong> each character with another character according to a fixed system.</p>
            
            <h3>Examples:</h3>
            <ul>
                <li><strong>Caesar:</strong> Shift each letter by n positions</li>
                <li><strong>Atbash:</strong> Reverse the alphabet (A→Z, B→Y)</li>
                <li><strong>Vigenère:</strong> Multiple shifts based on keyword</li>
            </ul>
            
            <h3>Characteristics:</h3>
            <ul>
                <li>Letter frequencies are preserved (monoalphabetic)</li>
                <li>Message length stays the same</li>
                <li>Vulnerable to frequency analysis</li>
                <li>Easy to implement by hand</li>
            </ul>
            
            <h2>Transposition Ciphers</h2>
            <p><strong>Rearrange</strong> the order of characters without changing them.</p>
            
            <h3>Examples:</h3>
            <ul>
                <li><strong>Rail Fence:</strong> Write in zigzag pattern, read row by row</li>
                <li><strong>Columnar:</strong> Write in columns, read in different order</li>
                <li><strong>Route:</strong> Follow a specific path through a grid</li>
            </ul>
            
            <h3>Characteristics:</h3>
            <ul>
                <li>All original letters remain (just reordered)</li>
                <li>Frequency analysis shows normal patterns</li>
                <li>Pattern analysis can reveal structure</li>
                <li>Harder to do mentally but simple algorithmically</li>
            </ul>
            
            <h2>Combining Both: Product Ciphers</h2>
            <p>The real power comes from combining substitution and transposition. This creates what cryptographers call a <strong>product cipher</strong>.</p>
            
            <h3>Why It Works:</h3>
            <p>Substitution hides letter identities but preserves patterns. Transposition scrambles patterns but preserves letter identities. Together, they address each other's weaknesses.</p>
            
            <h3>Historical Examples:</h3>
            <ul>
                <li><strong>ADFGVX:</strong> Used by Germany in WWI, combined substitution with double transposition</li>
                <li><strong>Double Transposition:</strong> Transposing twice with different keys</li>
            </ul>
            
            <h2>Modern Relevance</h2>
            <p>Modern block ciphers like AES use both concepts extensively:</p>
            <ul>
                <li><strong>S-boxes:</strong> Sophisticated substitution</li>
                <li><strong>P-boxes:</strong> Bit-level transposition</li>
                <li><strong>Multiple rounds:</strong> Repeated application of both</li>
            </ul>
            
            <p>Understanding these classical cipher types provides insight into why modern encryption requires multiple rounds of transformation and mixing to achieve security.</p>
        `
    },
    affine: {
        date: "Dec 29, 2025",
        title: "The Mathematics of Affine Ciphers",
        content: `
            <p>The Affine cipher bridges classical and modern cryptography by introducing mathematical functions to encryption. It's simple enough to understand yet demonstrates principles used in sophisticated modern systems.</p>
            
            <h2>The Mathematical Formula</h2>
            <p>Encryption: <code>E(x) = (ax + b) mod 26</code><br>
            Decryption: <code>D(y) = a⁻¹(y - b) mod 26</code></p>
            
            <p>Where:</p>
            <ul>
                <li><strong>x</strong> = plaintext letter (A=0, B=1, ... Z=25)</li>
                <li><strong>y</strong> = ciphertext letter</li>
                <li><strong>a, b</strong> = key values</li>
                <li><strong>a⁻¹</strong> = modular multiplicative inverse of a</li>
            </ul>
            
            <h2>Example</h2>
            <p>Let's encrypt "HELLO" with a=5, b=8:</p>
            
            <h3>H (7):</h3>
            <p><code>(5 × 7 + 8) mod 26 = 43 mod 26 = 17 = R</code></p>
            
            <h3>E (4):</h3>
            <p><code>(5 × 4 + 8) mod 26 = 28 mod 26 = 2 = C</code></p>
            
            <p>Result: <code>HELLO</code> → <code>RCLLA</code></p>
            
            <h2>Why a Must Be Coprime to 26</h2>
            <p>This is crucial! For the cipher to be reversible, <code>a</code> must be coprime to 26 (their GCD = 1).</p>
            
            <h3>Valid values for a:</h3>
            <p><code>1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25</code></p>
            
            <h3>Why?</h3>
            <p>If <code>a</code> and 26 share a common factor, multiple plaintext letters will encrypt to the same ciphertext letter, making decryption impossible. For example, with a=2:</p>
            <ul>
                <li>A (0) and N (13) both encrypt to the same letter</li>
                <li>B (1) and O (14) both encrypt to the same letter</li>
            </ul>
            
            <h2>Finding the Modular Inverse</h2>
            <p>To decrypt, we need a⁻¹ such that <code>(a × a⁻¹) mod 26 = 1</code></p>
            
            <p>For a=5: Try values until <code>(5 × x) mod 26 = 1</code><br>
            <code>(5 × 21) mod 26 = 105 mod 26 = 1</code> ✓<br>
            So a⁻¹ = 21</p>
            
            <h2>Security Analysis</h2>
            
            <h3>Keyspace:</h3>
            <p>12 valid values for a × 26 values for b = 312 possible keys<br>
            Small enough to brute force!</p>
            
            <h3>Vulnerability:</h3>
            <p>Like Caesar, it's vulnerable to frequency analysis since it's monoalphabetic. However, it's more resistant than Caesar because the mathematical transformation obscures simple patterns.</p>
            
            <h2>Modern Applications</h2>
            <p>While not secure for real use, the Affine cipher teaches important concepts:</p>
            <ul>
                <li><strong>Modular arithmetic</strong> - foundation of modern cryptography</li>
                <li><strong>Mathematical invertibility</strong> - why some operations can be reversed</li>
                <li><strong>Key requirements</strong> - not all keys are valid</li>
                <li><strong>Linear transformations</strong> - used in many modern ciphers</li>
            </ul>
            
            <p>These principles extend directly to RSA (modular exponentiation), elliptic curve cryptography, and other modern systems.</p>
        `
    }
};

// Blog card click handlers
document.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const blogId = card.dataset.blog;
        showBlogDetail(blogId);
    });
});

// Back button handler
document.getElementById('backToBlogList').addEventListener('click', () => {
    document.getElementById('blogList').style.display = 'grid';
    document.getElementById('blogDetail').style.display = 'none';
});

// Show blog detail
function showBlogDetail(blogId) {
    const blog = blogContent[blogId];
    if (!blog) return;
    
    document.getElementById('blogDetailDate').textContent = blog.date;
    document.getElementById('blogDetailTitle').textContent = blog.title;
    document.getElementById('blogDetailContent').innerHTML = blog.content;
    
    document.getElementById('blogList').style.display = 'none';
    document.getElementById('blogDetail').style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}