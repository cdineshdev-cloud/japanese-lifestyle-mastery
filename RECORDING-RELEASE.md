# Reviewed Tamil recordings

The release manifest and the separate listening-review allowlist are empty. There are no approved recordings in this candidate build. All lesson scripts remain readable and the existing Tamil browser voice is available only when the device provides an appropriate voice.

For a later, authorized recording release:

1. Hash UTF-8 bytes of `JSON.stringify([1, lessonId, mode, lines])`, where `lines` is the exact ordered list of current lesson script lines (no NFC conversion, joining or rewording). Record the matching version and script hash.
2. Generate the recording separately, then record its SHA-256, exact byte length and measured duration. A listener independent from its producer must review the complete speech, correct language/pace, fidelity to each line, and audible completeness. A decode check alone is not a listening review. Keep the actual receipt and explicit release approval before adding its review ID to the independent allowlist. Renderer metadata is not an approval.
3. Copy the approved MP3 under `public/narration/<lessonId>-<mode>-<audioSha256>.mp3`. Add the manifest record keyed by `<lessonId>/<mode>` and its separate receipt. Do not copy pending candidates, provider credentials, or private input files to the release.
4. Verify the actual production build in a supported mobile browser: load the recording, play/pause/seek, verify navigation releases playback, verify ordinary browser-voice/transcript mode and test changed scripts or corrupted media fail closed. The player does not start synthesis or download by itself, and does not promise offline MP3 playback.

The two repository-controlled tables are an editorial trust boundary, not biometric speaker verification. Any changed script or changed recording requires a new review.
