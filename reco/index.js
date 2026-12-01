// Tailored feed engine, for Node (tests, evaluation). The userscript gets the
// same files joined in order: features, profile, rank, compose.
module.exports = {
  features: require('./features.js'),
  profile: require('./profile.js'),
  rank: require('./rank.js'),
  compose: require('./compose.js'),
};
