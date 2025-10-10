export function randomIP() {
  return Array.from({ length: 4 }, () => Math.floor(Math.random() * 256)).join(
    "."
  );
}

export function randomPublicIPv4() {
  while (true) {
    const parts = Array.from({ length: 4 }, () =>
      Math.floor(Math.random() * 256)
    );
    const [a, b] = parts;
    //remove loopback, private và broadcast, multicast
    if (a === 0) continue;
    if (a === 127) continue;
    if (a === 10) continue;
    if (a === 169 && b === 254) continue;
    if (a === 192 && b === 168) continue;
    if (a === 172 && b >= 16 && b <= 31) continue;
    if (a >= 224) continue; //multicast & reserved
    return parts.join(".");
  }
}
