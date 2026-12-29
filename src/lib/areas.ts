/**
 * GitHub topics that place a repository in each area. The first area with a match wins.
 * Repositories without any of these topics are not listed.
 */
const topics = {
  "Confidential computing": [
    "confidential-computing",
    "intel-sgx",
    "intel-tdx",
    "openenclave",
    "remote-attestation",
    "sgx",
  ],
  Security: [
    "cryptography",
    "fuzzing",
    "network-attacks",
    "network-security",
    "security",
    "software-security",
    "tls",
    "zero-trust",
    "zerotrust",
  ],
  Systems: [
    "apache-storm",
    "bytecode",
    "bytecode-parser",
    "distributed-systems",
    "hpc",
    "model-checking",
    "mpi",
    "multithreading",
    "p2p-network",
    "stream-processing",
    "virtual-networking",
  ],
  Applications: ["ethereum", "graphql", "nextjs", "react", "react-native-app", "reactjs", "search-engine", "web-app"],
};

export type Area = keyof typeof topics;
export const areas = Object.keys(topics) as [Area, ...Area[]];

export function areaFromTopics(repoTopics: string[]): Area | undefined {
  return areas.find((area) => topics[area].some((topic) => repoTopics.includes(topic)));
}
