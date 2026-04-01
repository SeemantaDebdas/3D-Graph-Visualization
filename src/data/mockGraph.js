const N = 100;
const groups = [1, 2, 3, 4, 5];
const relTypes = ['CONNECTS_TO', 'DEPENDS_ON', 'BELONGS_TO', 'SUPPORTS', 'GENERATES'];

const nodes = [...Array(N).keys()].map(i => ({
  id: `Node_${i}`,
  label: `Node ${i}`,
  group: groups[Math.floor(Math.random() * groups.length)],
}));

const links = [];
let linkId = 0;
for (let i = 0; i < N; i++) {
  // connect to 1-2 random nodes to keep it sparse
  const numLinks = Math.floor(Math.random() * 2) + 1;
  for (let j = 0; j < numLinks; j++) {
    const targetIdx = Math.floor(Math.random() * N);
    if (i !== targetIdx) {
      links.push({
        id: `Link_${linkId++}`,
        source: `Node_${i}`,
        target: `Node_${targetIdx}`,
        type: relTypes[Math.floor(Math.random() * relTypes.length)]
      });
    }
  }
}

export const mockGraph = {
  nodes,
  links
};
