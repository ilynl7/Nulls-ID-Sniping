# Nulls ID Sniper

A simple interactive Node.js CLI that:

- Logs into your Nulls Connect account using email + PIN
- Lists your linked accounts
- Retrieves an account token automatically
- Attempts to claim (snipe) a desired Nulls ID

Everything happens from a single interactive terminal.

---

## Features

- Interactive CLI
- Automatic authentication
- Automatic account selection
- Automatic token retrieval
- Persistent HTTPS connection
- Fast retry loop
- Cross-platform
- Works on Windows, Linux, macOS
- Can be used locally or on Replit

---

## Requirements

- Node.js 20 or newer
- A Nulls Connect account
- Your login email
- PIN sent by Nulls Connect

---

## Installation

Clone the repository

```bash
git clone https://github.com/ilynl7/Nulls-ID-Sniping.git
```

Enter the project

```bash
cd Nulls-ID-Sniping
```

Install dependencies

```bash
npm install
```

Run

```bash
npm start
```

or

```bash
node index.mjs
```

---

## Replit

Create a new Node.js Repl.

Import this GitHub repository.

Run

```bash
npm install
npm start
```

---

## Usage

When started you'll be prompted for:

```
Email:
```

Enter the email linked to your Nulls account.

Then

```
PIN:
```

Enter the PIN you receive.

Next you'll see your linked accounts.

Example:

```
1. Vexy (#ABC123)
2. Main (#XYZ987)
```

Choose the account number.

Finally you'll be asked

```
Enter target username to snipe:
```

The program will keep trying until:

- Username becomes available
- Successfully claimed
- Unexpected server response

---

## Status Codes

| Status | Meaning |
|---------|---------|
| 200 | Successfully claimed |
| 418 | Username still unavailable |
| Other | Unexpected server response |

---

## Dependencies

- axios
- Node.js HTTPS
- readline/promises

---

## Project Structure

```
.
├── index.mjs
├── package.json
├── package-lock.json
├── README.md
└── LICENSE
```

---

## Notes

- Uses Keep-Alive for reduced latency.
- Automatically retrieves your account token.
- No manual token extraction required.

---

## Disclaimer

This project is provided for educational purposes.

Use responsibly and respect the rules of the services you interact with.

The author is not responsible for misuse.

---

## Author

Vexy

GitHub:
https://github.com/ilynl7

---
## Acknowledgements

This project builds upon ideas and implementations from the following open-source projects:

- **RandomName132333 / nulls-connect-client**
  - https://github.com/RandomName132333/nulls-connect-client
  - Used as a reference for the Nulls Connect authentication flow and account token retrieval.

- **DenysDt / nullsid-sniper**
  - https://github.com/DenysDt/nullsid-sniper
  - Used as a reference for the username sniping logic and request flow.

Both projects served as references while developing this interactive CLI. The codebase has been adapted and combined into a single workflow with an interactive interface, automatic account selection, and token retrieval.

## License

MIT License
