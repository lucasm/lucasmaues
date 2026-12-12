# Crypto Encoder & Decoder

This is the client-side implementation for the `crypto-encoder-decoder` tool.
It is rendered by the tools route and keeps the selected mode in the `mode`
query parameter so a user can share a link to a specific tool.

## Modes

| ID (`mode`)     | Component                        | Behavior                                                                                                                         |
| --------------- | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `url`           | `UrlEncoderDecoder.tsx`          | Encodes and decodes URI components.                                                                                              |
| `base64`        | `Base64EncoderDecoder.tsx`       | Encodes and decodes UTF-8 text with Base64.                                                                                      |
| `jwt`           | `JwtTokenDecoder.tsx`            | Displays JWT header, payload, and encoded signature. It does not verify signatures.                                              |
| `html-entities` | `HtmlEntitiesEncoderDecoder.tsx` | Encodes common HTML-special characters and decodes common named and numeric entities. Unknown named entities are kept unchanged. |
| `sha-256`       | `Sha256Hasher.tsx`               | Calculates a SHA-256 digest and displays lowercase hexadecimal.                                                                  |
| `hmac`          | `HmacSha256.tsx`                 | Calculates an HMAC-SHA-256 using a UTF-8 secret key.                                                                             |
| `aes-gcm`       | `AesGcm.tsx`                     | Encrypts or decrypts text with AES-GCM and a passphrase.                                                                         |

The canonical mode IDs and query parameter name live in `constants.ts`. For
example, `/tools/crypto-encoder-decoder?mode=aes-gcm` opens the AES-GCM tool.
`ModeSelector.tsx` validates radio values against those IDs, and `index.tsx`
uses an exhaustive `switch` to render each mode.

## Shared UI

`TextPanel.tsx` provides the input and output panels:

- Editable input panels have **Paste** and **Clear** actions.
- Read-only output panels have a **Copy** action.
- Clipboard permission failures are shown in the UI; they are not silently
  ignored.
- Modes with extra input (HMAC and AES-GCM) render it inside the input panel.
  Their Clear action also clears the secret and computed result.

The selector uses `flex-wrap`, so the mode pills wrap on narrow screens. Keep
the tool panels in the shared two-column grid; the grid switches to one column
on small screens.

## Cryptographic formats

All cryptographic operations run locally through `window.crypto.subtle`.
Strings are converted to bytes with `TextEncoder` (UTF-8); digests and HMACs
are shown as lowercase hexadecimal.

AES-GCM uses a 256-bit key derived from the passphrase with PBKDF2-HMAC-SHA-256
and 250,000 iterations. Each encryption generates a fresh 16-byte salt and
12-byte IV with `crypto.getRandomValues`; AES-GCM uses a 128-bit authentication
tag. The self-contained output format is:

```text
aes-gcm:v1:<salt-base64url>:<iv-base64url>:<ciphertext-and-tag-base64url>
```

The salt and IV are not secret and are included so this tool can decrypt its
own output. The passphrase is required to decrypt it. A wrong passphrase or
modified ciphertext fails authentication.

## Security and privacy

- Never put plaintext, JWTs, secret keys, passphrases, or decrypted values in
  the URL, logs, analytics, local storage, or session storage.
- Do not send tool input to a backend or third-party service. These tools are
  intended to operate entirely in the browser.
- Do not treat decoded JWT claims as trusted, and do not describe JWT decoding
  as signature verification.
- Do not replace Web Crypto with `Math.random`, custom cryptographic
  primitives, or reused AES-GCM IVs. Any change to the AES envelope or key
  derivation must preserve decryption compatibility or introduce a new version.
- Clipboard access is user-triggered and may require HTTPS or localhost. Keep
  a clear error state when browser permissions deny access.
- The AES passphrase is a secret input, not a cryptographic key supplied by the
  user. PBKDF2 derives the AES key from it; keep the algorithm, salt, IV, tag,
  and encoding details explicit in the UI and documentation.

## Guidance for future AI-assisted changes

When adding or changing a mode:

1. Add one stable ID to `CRYPTO_MODE_IDS`; use it for the radio, URL parameter,
   validation, and `switch` case instead of repeating string literals.
2. Implement the mode in its own component and reuse `TextPanel` for input,
   output, and clipboard actions.
3. Keep all transformation logic client-side. For cryptography, use the Web
   Crypto API and established algorithms; do not invent primitives.
4. Clear stale output and errors when input, secret, or operation changes.
   Surface invalid input and clipboard failures accessibly with `role="alert"`
   or `role="status"`.
5. Keep secrets out of URLs and persisted state. Do not add analytics or
   network requests for tool data.
6. Validate behavior with known vectors and edge cases, including Unicode,
   empty input where valid, malformed encodings, wrong AES passphrases, and
   AES encrypt/decrypt round trips.
7. Run `npm run lint:ts`, Prettier checks, and `npm run build` in the
   `lucasmaues` repository after changes.

Useful known vectors include SHA-256 of the empty string
(`e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`) and
HMAC-SHA-256 with key `key` and message
`The quick brown fox jumps over the lazy dog`
(`f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8`).
