import readline from "readline/promises";

import { stdin, stdout } from "process";

import axios from "axios";

import https from "https";

// =======================

// NULLS.GG AUTH & TOKEN EXTRACTION

// =======================

const rl = readline.createInterface({

    input: stdin,

    output: stdout

});

const headers = {

    "Accept": "application/json",

    "Origin": "https://connect.nulls.gg",

    "Referer": "https://connect.nulls.gg/",

    "Accept-Language": "ru",

    "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148"

};

// Step 1: Get email and PIN

const email = await rl.question("Email: ");

let url = `https://connect.nulls.gg/api/auth/login.v2?email=${encodeURIComponent(email)}&game=laser&locale=ru`;

let res = await fetch(url, { headers });

let data = await res.json();

if (!data.pin_required) {

    console.log("Email not accepted.");

    process.exit(0);

}

const pin = await rl.question("PIN: ");

url = `https://connect.nulls.gg/api/auth/login.v2?email=${encodeURIComponent(email)}&game=laser&locale=ru&pin=${pin}`;

res = await fetch(url, { headers });

data = await res.json();

if (!data.token) {

    console.log("Invalid PIN.");

    process.exit(0);

}

const authToken = data.token;

console.log("\nAuth token acquired.\n");

// Step 2: Fetch linked accounts

res = await fetch(

    "https://connect.nulls.gg/api/games/links?game=laser",

    {

        headers: {

            ...headers,

            Authorization: `Bearer ${authToken}`

        }

    }

);

data = await res.json();

if (!data.links) {

    console.log("Couldn't fetch linked accounts.");

    process.exit(0);

}

console.log("Accounts:\n");

data.links.forEach((x, i) => {

    console.log(`${i + 1}. ${x.player_info.name} (${x.player_info.tag})`);

});

const index = Number(await rl.question("\nChoose account number: ")) - 1;

const playerId = data.links[index].player_id;

// Step 3: Get account token

res = await fetch(

    `https://connect.nulls.gg/api/games/token?player_id=${playerId}&game=laser`,

    {

        headers: {

            ...headers,

            Authorization: `Bearer ${authToken}`

        }

    }

);

data = await res.json();

const accountToken = data.token;

console.log("\n==============================");

console.log("ACCOUNT TOKEN (Saved in memory)");

console.log("==============================");

console.log(accountToken);

console.log("==============================");

// =======================

// SNIPER LOGIC

// =======================

const imageRef = "c190f4f6-b0a6-498e-b275-3c7ea5799a7b"; // Default image

const handle = await rl.question("\nEnter target username to snipe: ");

const sniperUrl = `https://profiles.dnull.xyz/update?handle=${encodeURIComponent(handle)}&image_ref=${imageRef}`;

// Reuse one HTTPS connection

const agent = new https.Agent({

    keepAlive: true,

    maxSockets: 1,

});

const client = axios.create({

    httpsAgent: agent,

    timeout: 5000,

    validateStatus: () => true,

    headers: {

        Authorization: `Bearer ${accountToken}`,

        "User-Agent": "nullsid-sniper-node",

        Connection: "keep-alive"

    }

});

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const dots = [".", "..", "...", "...."];

let state = 0;

async function attempt() {

    try {

        const res = await client.post(sniperUrl, "");

        return res.status;

    } catch (err) {

        return -1;

    }

}

console.log(`\nSniping... (${handle})`);

while (true) {

    const status = await attempt();

    if (status === 200) {

        console.log(`\n✅ Successfully sniped ${handle}`);

        break;

    }

    if (status === 418) {

        process.stdout.write(

            `\rSniping${dots[state]} (${handle})`

        );

        state = (state + 1) % dots.length;

        await sleep(100);

        continue;

    }

    console.log(`\nUnexpected status: ${status}`);

    break;

}

rl.close();

