const candidates = [
  // Cameras
  "photo-1510127034890-ba27508e9f1c",
  "photo-1500051638674-ff996a0ec2cd",
  "photo-1495707902641-75cac588d2e9",
  "photo-1564466809058-bf4114d55352",
  "photo-1513829096970-cf04865f8244",
  "photo-1526170375885-4d8ecf77b99f",
  // Lenses
  "photo-1607604276583-eef5d076aa5f",
  "photo-1500648767791-00dcc994a43e",
  "photo-1502920514313-52581002a659",
  // Gimbals/Tripods/Drones/Support
  "photo-1598501479109-1ad8b29ff5e9",
  "photo-1603481588273-2f908a9a7a1b",
  "photo-1533174072545-7a4b6ad7a6c3",
  "photo-1542751371-adc38448a05e",
  "photo-1581091226825-a6a2a5aee158",
  "photo-1618005182384-a83a8bd57fbe",
  "photo-1473968512647-3e447244af8f",
  "photo-1508614589041-895b88991e3e",
  "photo-1527977966376-1c8408f9f108",
  "photo-1504222490345-c075b6008014",
  "photo-1516035069371-29a1b244cc32", // Control (200)
  "photo-1607462109225-6b64ae2dd3cb"  // Control (200)
];

async function checkUrl(id) {
  const url = `https://images.unsplash.com/${id}?q=80&w=800&auto=format&fit=crop`;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.status;
  } catch (e) {
    return `Error: ${e.message}`;
  }
}

async function run() {
  console.log("--- Checking Candidates ---");
  for (const id of candidates) {
    const status = await checkUrl(id);
    console.log(`${id} -> ${status}`);
  }
}

run();
