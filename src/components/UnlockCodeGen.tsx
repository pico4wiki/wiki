import { createSignal, createMemo } from "solid-js";
import { generateUnlock } from "../scripts/unlockCode";

export function UnlockCodeGen() {
	const [serialNoRaw, setSerialNoRaw] = createSignal("");

	const parsedSerialNo = createMemo(() => {
		const flt = parseFloat(serialNoRaw());
		const hex = parseInt(serialNoRaw(), 16);

		if (!isNaN(flt) && flt.toString().length === 10) return flt;
		if (!isNaN(hex) && hex.toString().length === 10) return hex;
	});

	const unlockCode = createMemo(() =>
		parsedSerialNo() ? generateUnlock(parsedSerialNo()!) : undefined,
	);

	return (
		<div
			class="p4w-custom card"
			style="margin-bottom: .5rem; margin-top: 0.5rem"
		>
			<p>
				Get your headset's chip serial number using <code>qdl chipinfo</code> or{" "}
				<code>adb shell cat /sys/devices/soc0/serial_number</code>, and enter it
				below
			</p>
			<input
				placeholder="ABCDE123 (qdl) or 1234567890 (adb)"
				value={serialNoRaw()}
				oninput={(e) => setSerialNoRaw(e.target.value)}
			/>
			{unlockCode() && (
				<p>
					Your unlock code is <strong>{unlockCode()}</strong>
				</p>
			)}
			{serialNoRaw() && !unlockCode() && (
				<p>Please enter a valid serial number to generate your unlock code.</p>
			)}
		</div>
	);
}
